// Shared by LineChart.astro (server render) and its browser script (re-render at
// the real width + hover). Pure string building, no dependencies.

export interface LineChartSpec {
	data: Record<string, number>[];
	x: string;
	y: string[];
	names: string[];
	height: number;
	xLabel?: string;
	yLabel?: string;
	unit?: string;
	zero: boolean;
	/** 'month': x values are timestamps (ms), labelled like "Mar '26". */
	xFormat?: 'number' | 'month';
	/** Shade the area under the first series. */
	area?: boolean;
}

export interface Geometry {
	xs: number[];
	ys: number[][];
	top: number;
	bottom: number;
}

const M = { top: 14, bottom: 34, left: 46 };
const fmt = new Intl.NumberFormat('en', { maximumFractionDigits: 2 });
const compact = new Intl.NumberFormat('en', { notation: 'compact', maximumFractionDigits: 1 });
export const formatValue = (v: number, unit = '') => `${fmt.format(v)}${unit}`;

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const monthLabel = (ts: number) => {
	const d = new Date(ts);
	return `${MONTHS[d.getUTCMonth()]} '${String(d.getUTCFullYear()).slice(2)}`;
};
export const formatX = (v: number, spec: Pick<LineChartSpec, 'xFormat'>) => (spec.xFormat === 'month' ? monthLabel(v) : formatValue(v));

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

function niceTicks(min: number, max: number, count: number) {
	const span = max - min || Math.abs(max) || 1;
	const raw = span / count;
	const mag = 10 ** Math.floor(Math.log10(raw));
	const norm = raw / mag;
	const step = (norm >= 7.5 ? 10 : norm >= 3.5 ? 5 : norm >= 1.5 ? 2 : 1) * mag;
	const ticks: number[] = [];
	for (let v = Math.floor(min / step) * step; v <= Math.ceil(max / step) * step + step / 2; v += step) {
		ticks.push(Number(v.toFixed(10)));
	}
	return ticks;
}

export function renderLineChart(spec: LineChartSpec, width: number): { svg: string; geo: Geometry } {
	const { data, x, y, names, height } = spec;
	const narrow = width < 460;
	const directLabels = !narrow && y.length > 1 && y.length <= 4;
	const right = directLabels ? Math.max(...names.map((n) => n.length)) * 7 + 18 : 14;

	const xVals = data.map((d) => d[x]);
	const all = data.flatMap((d) => y.map((k) => d[k]));
	const xMin = Math.min(...xVals);
	const xMax = Math.max(...xVals);
	let yMin = Math.min(...all);
	const yMax = Math.max(...all);
	if (spec.zero) yMin = Math.min(0, yMin);

	const yTicks = niceTicks(yMin, yMax, narrow ? 4 : 5);
	const y0 = yTicks[0];
	const y1 = yTicks[yTicks.length - 1];
	const xTicks =
		spec.xFormat === 'month'
			? xVals.filter((_, i, all) => i % Math.ceil(all.length / (narrow ? 4 : 6)) === 0)
			: niceTicks(xMin, xMax, narrow ? 4 : 7).filter((t) => t >= xMin && t <= xMax);
	const yTickLabel = (t: number) => (y1 >= 10000 ? compact.format(t) : formatValue(t));

	const plotW = width - M.left - right;
	const plotH = height - M.top - M.bottom;
	const sx = (v: number) => M.left + ((v - xMin) / (xMax - xMin || 1)) * plotW;
	const sy = (v: number) => M.top + (1 - (v - y0) / (y1 - y0 || 1)) * plotH;

	const xs = xVals.map(sx);
	const ys = y.map((k) => data.map((d) => sy(d[k])));

	const grid = yTicks
		.map(
			(t) =>
				`<line class="grid" x1="${M.left}" x2="${width - right}" y1="${sy(t)}" y2="${sy(t)}"/>` +
				`<text class="tick" x="${M.left - 8}" y="${sy(t)}" text-anchor="end" dominant-baseline="middle">${yTickLabel(t)}</text>`,
		)
		.join('');
	const xAxis =
		`<line class="axis" x1="${M.left}" x2="${width - right}" y1="${M.top + plotH}" y2="${M.top + plotH}"/>` +
		xTicks.map((t) => `<text class="tick" x="${sx(t)}" y="${M.top + plotH + 18}" text-anchor="middle">${formatX(t, spec)}</text>`).join('');

	const base = M.top + plotH;
	const area = spec.area
		? `<path class="area" d="M${xs[0]},${base}L${ys[0].map((v, j) => `${xs[j]},${v}`).join('L')}L${xs[xs.length - 1]},${base}Z"/>`
		: '';

	const lines = ys
		.map((row, i) => `<path class="line" style="stroke:var(--data-${i + 1})" d="M${row.map((v, j) => `${xs[j]},${v}`).join('L')}"/>`)
		.join('');

	// Direct labels at the end of each line, nudged apart so they never overlap.
	let labels = '';
	if (directLabels) {
		const ends = ys.map((row, i) => ({ i, y: row[row.length - 1] })).sort((a, b) => a.y - b.y);
		for (let k = 1; k < ends.length; k++) ends[k].y = Math.max(ends[k].y, ends[k - 1].y + 15);
		labels = ends
			.map(({ i, y: ly }) => `<text class="direct" x="${width - right + 8}" y="${ly}" dominant-baseline="middle">${esc(names[i])}</text>`)
			.join('');
	}

	const axisTitles =
		(spec.yLabel ? `<text class="axis-title" x="${M.left}" y="${M.top - 2}" dy="-2">${esc(spec.yLabel)}</text>` : '') +
		(spec.xLabel ? `<text class="axis-title" x="${width - right}" y="${height - 2}" text-anchor="end">${esc(spec.xLabel)}</text>` : '');

	const hover =
		`<line class="xhair" x1="0" x2="0" y1="${M.top}" y2="${M.top + plotH}"/>` +
		y.map((_, i) => `<circle class="dot" r="4.5" style="fill:var(--data-${i + 1})"/>`).join('');

	const svg = `<svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" aria-hidden="true">${grid}${xAxis}${axisTitles}${area}${lines}${labels}${hover}</svg>`;
	return { svg, geo: { xs, ys, top: M.top, bottom: M.top + plotH } };
}
