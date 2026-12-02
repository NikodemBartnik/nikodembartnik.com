// Renders the default social card (public/og.png) from src/assets/me.jpg. Run with `npm run og`
import sharp from 'sharp';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = fileURLToPath(new URL('../', import.meta.url));

const W = 1200;
const H = 630;
const P = 320; // photo diameter
const PX = 800;
const PY = 155;

let grid = '';
for (let x = 0; x <= W; x += 30) grid += `<line x1="${x}" y1="0" x2="${x}" y2="${H}"/>`;
for (let y = 0; y <= H; y += 30) grid += `<line x1="0" y1="${y}" x2="${W}" y2="${y}"/>`;

const sans = 'Segoe UI, Arial, sans-serif';
const mono = 'Consolas, monospace';
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
	<rect width="${W}" height="${H}" fill="#f6f4ee"/>
	<g stroke="#1b1a17" stroke-opacity="0.06" stroke-width="1">${grid}</g>
	<text x="90" y="138" font-family="${mono}" font-size="24" fill="#736e64" letter-spacing="3">ENGINEER · MAKER · YOUTUBER</text>
	<rect x="90" y="160" width="56" height="5" fill="#2271b3"/>
	<text x="86" y="270" font-family="${sans}" font-weight="600" font-size="88" fill="#1b1a17" letter-spacing="-2.5">Nikodem Bartnik</text>
	<text font-family="${sans}" font-size="36" fill="#4d4941">
		<tspan x="90" y="345">Robots, CNC machines and</tspan>
		<tspan x="90" y="393">open-source hardware, built in</tspan>
		<tspan x="90" y="441">my workshop, shared on YouTube.</tspan>
	</text>
	<text x="90" y="545" font-family="${mono}" font-size="28" fill="#1b5583">nikodembartnik.com</text>
	<circle cx="${PX + P / 2}" cy="${PY + P / 2}" r="${P / 2 + 7}" fill="#fbfaf7" stroke="#dcd7cb" stroke-width="2"/>
</svg>`;

const photo = await sharp(path.join(root, 'src', 'assets', 'me.jpg'))
	.resize(P, P, { fit: 'cover', position: 'attention' })
	.composite([{ input: Buffer.from(`<svg width="${P}" height="${P}"><circle cx="${P / 2}" cy="${P / 2}" r="${P / 2}"/></svg>`), blend: 'dest-in' }])
	.png()
	.toBuffer();

await sharp(Buffer.from(svg))
	.composite([{ input: photo, left: PX, top: PY }])
	.png()
	.toFile(path.join(root, 'public', 'og.png'));
console.log('wrote public/og.png');
