// The pages of the PDF. All texts and values come from brand.mjs.
import * as B from './brand.mjs';
import { contrast, rgb } from './color.mjs';

const O = B.brand.orange[0], G = B.brand.gray[0], W = B.brand.white[0], L = B.logo;
const rule = id => B.rules.find(r => r.id === id) ?? (() => { throw new Error(`no rule ${id}`); })();
const vars = i => Object.entries({ ...B.colors, ...B.signals }).map(([k, v]) => `--${k}:${v[i]}`).join(';');
const ink = hex => contrast(W, hex) >= contrast('#121314', hex) ? W : '#121314';

const say = (id, extra = '') => { const r = rule(id); return `<div class="rule"${extra}><h2>${r.title}</h2><p>${r.text}</p></div>`; };
const mark = (left = O, right = W, attr = '') => `<path fill="${left}" d="${L.left}"${attr}/><path fill="${right}" d="${L.right}"${attr}/>`;
const seam = (left = O, right = W) => `<path fill="${left}" d="M8.25 2H2V4H5V7H2V9H5V12H2V14H8.25Z"/><path fill="${right}" d="${L.right}"/>`;
const svg = (size, inner, box = '0 0 16 16', attr = '') => `<svg viewBox="${box}" width="${size}" height="${size}" aria-hidden="true"${attr}>${inner}</svg>`;
const tile = (size, radius = 0) => svg(size, `<rect width="16" height="16" rx="${radius}" fill="${G}"/>${seam()}`);
const good = size => svg(size, '<circle cx="8" cy="8" r="7.5" fill="var(--good)"/><path d="M4.6 8.4 7 10.8 11.6 5.6" fill="none" stroke="var(--ground)" stroke-width="1.8"/>');
const bad = size => svg(size, '<circle cx="8" cy="8" r="7.5" fill="var(--bad)"/><path d="M5.2 5.2 10.8 10.8M10.8 5.2 5.2 10.8" fill="none" stroke="var(--ground)" stroke-width="1.8"/>');
const warn = size => svg(size, '<path d="M8 .8 15.8 14.8H.2Z" fill="var(--warning)"/><path d="M8 5.6V10" stroke="var(--ground)" stroke-width="1.8"/><rect x="7.1" y="11.2" width="1.8" height="1.8" fill="var(--ground)"/>');

const sections = [['Start', ['short']], ['Logo', ['logo', 'versions', 'mistakes']], ['Color', ['color', 'dark', 'light', 'orange', 'charts', 'contrast']], ['Design', ['type', 'icons', 'pictures', 'apps']], ['More', ['words', 'files']]];
const pages = {};
const page = (id, title, lead, body, { light = false, nav = title } = {}) => { pages[id] = { title, lead, body, light, nav }; };

// ---------- pages
const art = (load, f) => load(`profile/icons/${f}.svg`).trim().replace(/^<svg[^>]*>|<\/svg>$/g, '');
const amount = B.amounts, share = (k, text) => `<span><i style="background:${k}"></i>${text}</span>`;
page('short', 'The brand on one page', 'Dark grays and blue like in VS Code, and orange only in the logo.', load => `
<div style="display:flex;gap:14px"><div class="strip" style="flex:1"><i style="flex:34;background:var(--ground)"></i><i style="flex:21;background:var(--surface)"></i><i style="flex:12;background:var(--active)"></i><i style="flex:18;background:${G}"></i><i style="flex:8;background:var(--text)"></i><i style="flex:2;background:${W}"></i><i style="flex:3;background:var(--blue-strong)"></i><i style="flex:2;background:var(--blue)"></i></div>${tile(66)}</div>
<div class="legend">${share(G, `${amount.gray}% gray`)}${share('var(--text)', `${amount.text}% text and lines`)}${share('var(--blue-strong)', `${amount.blue}% blue`)}${share(O, 'orange: only in the logo')}</div>
<div class="bento">
<div class="card"><div class="show">${['ground', 'surface', 'active', 'border'].map((k, i) => `<i class="chip" style="background:var(--${k});border:1px solid #4a4b4c;margin-left:${i ? -14 : 0}px"></i>`).join('')}</div>${say('gray-first')}</div>
<div class="card"><div class="show"><b class="button">Save</b><span class="link">Download</span></div>${say('blue-works')}</div>
<div class="card"><div class="show">${tile(52)}</div>${say('orange-logo')}</div>
<div class="card"><div class="show" style="gap:12px">${['ion-screen-capture', 'rigol-wifi', 'image-indexer', 'xcan'].map(f => svg(44, art(load, f))).join('')}</div>${say('icon-project')}</div>
<div class="card"><div class="show" style="align-items:baseline;gap:18px"><span style="font:700 46px/50px Barlow" class="strong">Aa</span><span style="font:500 40px/50px Inter" class="strong">Aa</span><span style="font:500 36px/50px 'JetBrains Mono'" class="strong">Aa</span></div>${say('type-three')}</div>
<div class="card"><div class="show"><span class="strong" style="font-size:15px;line-height:22px">“${B.examples['words-short'][0]}”</span></div>${say('words-short')}</div>
</div>`, { nav: 'In short' });

const u = 24, off = 60; // pixels per unit and the margin for the measures
const X = v => off + v * u, dim = 'stroke="var(--blue)" stroke-width="1" fill="none"';
const across = (a, b, y, t) => `<path d="M${X(a)} ${y - 4}V${y + 4}M${X(b)} ${y - 4}V${y + 4}M${X(a)} ${y}H${X(b)}" ${dim}/><text x="${(X(a) + X(b)) / 2}" y="${y + 16}" text-anchor="middle">${t}</text>`;
const down = (a, b, x, t) => `<path d="M${x - 4} ${X(a)}H${x + 4}M${x - 4} ${X(b)}H${x + 4}M${x} ${X(a)}V${X(b)}" ${dim}/><text x="${x - 9}" y="${(X(a) + X(b)) / 2 + 4}" text-anchor="end">${t}</text>`;
const lines = Array.from({ length: 17 }, (_, i) => `M${X(i)} ${X(0)}V${X(16)}M${X(0)} ${X(i)}H${X(16)}`).join('');
page('logo', 'Logo', 'Two letters E, back to back. Together they look like a chip with three pins on each side.', `
<div class="split" style="grid-template-columns:504px 1fr;gap:36px">
<svg width="504" height="504" viewBox="0 0 504 504" class="measure" role="img" aria-label="The logo on its grid of 16 units"><rect x="${X(0)}" y="${X(0)}" width="${16 * u}" height="${16 * u}" fill="${G}"/><g transform="translate(${off} ${off}) scale(${u})">${seam()}</g><path d="${lines}" stroke="#7F8890" stroke-opacity=".38" stroke-width="1"/>
<rect x="${X(-2)}" y="${X(-2)}" width="${20 * u}" height="${20 * u}" fill="none" stroke="var(--quiet)" stroke-width="1" stroke-dasharray="4 4"/>
${[[0, 2, 2], [2, 4, 2], [4, 7, 3], [7, 9, 2], [9, 12, 3], [12, 14, 2], [14, 16, 2]].map(([a, b, t]) => down(a, b, X(0) - 14, t)).join('')}${[[0, 2, 2], [2, 5, 3], [5, 8, 3], [8, 11, 3], [11, 14, 3], [14, 16, 2]].map(([a, b, t]) => across(a, b, X(16) + 12, t)).join('')}
<text x="${X(8)}" y="${X(-1) + 4}" text-anchor="middle" style="fill:var(--quiet)">2 units free on every side</text></svg>
<div class="stack" style="gap:26px"><div class="rule"><h2>The grid</h2><p>The tile has 16 by 16 units. So every edge lands on a whole pixel at 16, 32, 48 and 64 pixels.</p></div>${say('logo-space')}${say('logo-size')}
<div class="sizes">${[64, 48, 32, 16].map(s => `<div>${tile(s)}<small>${s}</small></div>`).join('')}</div>${say('name')}</div>
</div>`, { nav: 'Construction' });

const version = (ground, art, title, file) => `<figure><div class="stage" style="background:${ground}">${art}</div><figcaption><b>${title}</b>${file.endsWith('g') && file.includes('.') ? `<code>${file}</code>` : `<small>${file}</small>`}</figcaption></figure>`;
const bare = (size, l, r) => svg(size, seam(l, r), '2 2 12 12'), one = (size, c) => svg(size, `<path fill="${c}" d="${L.oneColor}"/>`, '2 2 12 12');
page('versions', 'Versions', 'The tile is the standard. The other versions are for special places.', `
<div class="versions">
${version('var(--surface)', tile(116), 'Standard', 'logo.svg, logo.png')}${version('#FFFFFF', tile(116), 'Standard on light', 'logo.svg, logo.png')}${version(G, bare(87), 'Without the tile', 'only on dark backgrounds')}
${version('var(--ground)', one(87, W), 'In white', 'logo-white.svg')}${version('#FFFFFF', one(87, '#000000'), 'In black', 'logo-black.svg')}${version(G, `<div style="display:flex;align-items:center;gap:16px">${bare(66)}<div style="font:700 25px/27px Barlow;color:#fff;letter-spacing:-.02em">Electronics<br>Engineering</div></div>`, 'With the name', 'Barlow Bold')}
</div>
<div class="three" style="margin-top:28px">${say('logo-standard')}${say('logo-no-tile')}${say('logo-one-color')}</div>`);

const wrong = (ground, art, text) => `<figure><div class="stage" style="background:${ground};height:172px">${art}<span class="corner">${bad(18)}</span></div><figcaption>${text}</figcaption></figure>`;
const odd = (size, tileColor, l, r, attr = '') => svg(size, `<rect width="16" height="16" fill="${tileColor}"/>${seam(l, r)}`, '0 0 16 16', attr);
page('mistakes', 'What to avoid', rule('logo-unchanged').text, `
<div class="four">
${wrong('var(--surface)', odd(88, '#0B4A94', '#F6C445', W), 'Other colors')}${wrong('var(--surface)', odd(88, G, W, O), 'Swapped halves')}${wrong('var(--surface)', svg(88, `<rect width="16" height="16" fill="${G}"/>${seam()}`, '0 0 16 16', ' preserveAspectRatio="none" style="width:132px;height:74px"'), 'Stretched')}${wrong('var(--surface)', odd(80, G, O, W, ' style="transform:rotate(14deg)"'), 'Turned')}
${wrong('var(--surface)', svg(88, `<rect width="16" height="16" fill="${G}"/><g stroke="#4DAAFC" stroke-width=".5">${mark()}</g>`), 'Outlined')}${wrong('#FFFFFF', bare(72), 'White letters on a light background')}${wrong('var(--surface)', `<div style="display:flex;align-items:center;gap:2px">${tile(52)}<span style="font:600 21px/52px Inter;color:#fff">Lab Tools</span></div>`, 'Too little space')}${wrong(G, `<div style="display:flex;align-items:center;gap:12px">${bare(48)}<div style="font:500 15px/19px 'JetBrains Mono';color:#fff">Electronics<br>Engineering</div></div>`, 'Another typeface for the name')}
</div>`, { nav: 'What to avoid' });

const swatch = (hex, title, style = '', h = 92) => `<div class="swatch" style="background:${hex};color:${ink(hex)};height:${h}px;${style}"><b>${title}</b><span>${hex}</span><span>${rgb(hex).join(' ')}</span></div>`;
page('color', 'Color', 'Mostly gray, some blue, and orange only in the logo.', `
<div class="row" style="margin-top:4px">${swatch(G, 'logo gray', 'flex:5', 124)}${swatch(W, 'white', 'flex:2.4', 124)}${swatch(O, 'orange', 'flex:1.15', 124)}</div>
<h2 class="gap">Grays of VS Code</h2><div class="row">${['ground', 'surface', 'raised', 'active', 'line', 'border'].map(k => swatch(B.colors[k][0], k, 'flex:1;border:1px solid #3a3b3c')).join('')}</div>
<div class="split" style="grid-template-columns:4fr 3fr;gap:24px"><div><h2 class="gap">Text</h2><div class="row">${['strong', 'text', 'quiet', 'off'].map(k => swatch(B.colors[k][0], k, 'flex:1')).join('')}</div></div>
<div><h2 class="gap">Blue of VS Code</h2><div class="row">${['blue', 'blue-strong', 'blue-hover'].map(k => swatch(B.colors[k][0], k, 'flex:1')).join('')}</div></div></div>
<p class="note">The grays come from Dark 2026, the standard theme of VS Code. The blue comes from its theme Dark Modern. The numbers are hex and RGB in the color space sRGB. For print, have the printer convert them and check a proof.</p>`, { nav: 'Overview' });

const key = (v, i) => { const k = (i ? v[4] : null) ?? v[3], modern = k.endsWith(' M'); return `${k.replace(/ M$/, '')}${modern ? `<em>${i ? 'Light' : 'Dark'} Modern</em>` : ''}`; };
const table = i => `<table><thead><tr><th style="width:52px"></th><th style="width:118px">Name</th><th style="width:88px">Color</th><th>For</th><th style="width:272px">Name in VS Code</th></tr></thead><tbody>${Object.entries(B.colors).map(([k, v]) => `<tr><td><i class="sample" style="background:${v[i]}"></i></td><td><code class="strong">${k}</code></td><td><code>${v[i]}</code></td><td>${v[2]}</td><td><code class="quiet">${key(v, i)}</code></td></tr>`).join('')}</tbody></table>`;
page('dark', 'Dark colors', `${rule('dark-first').text}`, table(0), { nav: 'Dark' });
page('light', 'Light colors', 'The same names with values from the light themes of VS Code. This page uses them.', table(1), { light: true, nav: 'Light' });

const wave = 'M0 46C10 46 14 12 26 12S42 46 54 46 70 14 82 14 98 48 110 48 126 10 138 10 154 44 166 44 182 16 194 16 210 47 222 47 236 24 246 22';
const mini = no => { const c = no ? O : 'var(--trace-1)'; return `<div class="win"><div class="bar"><i${no ? ` style="background:${O}"` : ''}></i><i></i><i></i><span>Voltage</span></div><div class="body"><div class="side"><p class="on"${no ? ` style="background:${O};color:#121314;box-shadow:none"` : ''}>Live</p><p>Records</p><p>Settings</p></div><div class="pane"><div${no ? ` style="color:${O}"` : ' class="quiet"'}>Input 1</div><div class="value"${no ? ` style="color:${O}"` : ''}>3.300 V</div><svg viewBox="0 0 246 56" width="264" height="60" aria-hidden="true"><path d="M0 14H246M0 28H246M0 42H246" stroke="var(--line)"/><path d="${wave}" fill="none" stroke="${c}" stroke-width="2"/></svg><b class="button" style="margin-top:14px;${no ? `background:${O};color:#121314` : ''}">Save record</b></div></div><div class="status"><span${no ? ` style="color:${O}"` : ''}><i class="dot"${no ? ` style="background:${O}"` : ''}></i>Recording</span><span${no ? ` style="color:${O}"` : ''}>00:12:48</span></div></div>`; };
page('orange', rule('orange-logo').title, rule('orange-logo').text, `
<div class="split" style="grid-template-columns:1fr 1fr;gap:24px;margin-top:4px">
<div><p class="verdict">${good(18)}Gray and blue do everything</p>${mini(false)}</div><div><p class="verdict">${bad(18)}Orange everywhere, so the logo is nothing special</p>${mini(true)}</div>
</div>
<div class="three" style="margin-top:30px">${['orange-never', 'blue-works', 'live'].map(id => say(id)).join('')}</div>`, { nav: 'Orange' });

const W2 = 387, H2 = 214, pts = f => Array.from({ length: 121 }, (_, i) => `${i ? 'L' : 'M'}${(12 + i * 2.45).toFixed(1)} ${f(i / 120).toFixed(1)}`).join('');
const curves = [['Input', t => 42 - 24 * Math.sin(t * 15.2)], ['Output', t => 92 - 20 * Math.tanh(4 * Math.sin(t * 15.2 - .7))], ['Supply', t => 142 - 12 * Math.exp(-4 * ((t * 2.97) % 1)) + 4], ['Noise', t => 186 - 5 * Math.sin(t * 61) - 4 * Math.sin(t * 97 + 1)]];
const chart = i => `<svg viewBox="0 0 ${W2} ${H2}" width="${W2}" height="${H2}" role="img" aria-label="Four lines in the four chart colors" style="${vars(i)};background:var(--ground);border:1px solid var(--line);border-radius:12px"><path d="${[1, 2, 3, 4, 5].map(k => `M${12 + k * 49} 10V${H2 - 10}`).join('')}${[1, 2, 3].map(k => `M12 ${k * 50 + 17}H306`).join('')}" stroke="var(--line)"/>${curves.map(([n, f], k) => `<path d="${pts(f)}" fill="none" stroke="var(--trace-${k + 1})" stroke-width="2" stroke-linejoin="round"/><text x="314" y="${f(1) + 4}" style="font:500 12px Inter;fill:var(--text)">${n}</text>`).join('')}</svg>`;
const pair = k => `<tr><td><i class="sample" style="background:${B.signals[k][0]}"></i></td><td><code class="strong">${k}</code></td><td><code>${B.signals[k][0]}</code></td><td><i class="sample" style="background:${B.signals[k][1]}"></i></td><td><code>${B.signals[k][1]}</code></td><td>${B.signals[k][2]}</td></tr>`;
const state = i => `<div class="states" style="${vars(i)}"><span>${good(16)}Saved</span><span>${warn(16)}Weak signal</span><span>${bad(16)}Over the limit</span></div>`;
page('charts', 'Charts and signals', 'Four colors for lines, three for good, warning and bad. The four lines also differ for people who are color-blind.', `
<div class="split" style="grid-template-columns:387px 387px;gap:24px"><div>${chart(0)}${state(0)}</div><div>${chart(1)}${state(1)}</div></div>
<div class="split" style="grid-template-columns:1fr 250px;gap:36px;margin-top:22px"><table class="tight"><thead><tr><th colspan="2" style="width:140px">Name</th><th style="width:84px">Dark</th><th style="width:44px"></th><th style="width:84px">Light</th><th>For</th></tr></thead><tbody>${Object.keys(B.signals).map(pair).join('')}</tbody></table>
<div class="stack" style="gap:14px">${say('chart-order')}${say('status-words')}${say('chart-instrument')}</div></div>`);

const cell = (g, t) => { const c = Math.floor(contrast(g, t) * 10) / 10, k = c >= 4.5 ? '' : c >= 3 ? ' class="large"' : ' class="no"'; return `<td style="background:${g};color:${t}"><b>${c.toFixed(1)}</b><small${k}>${c >= 4.5 ? 'all text' : c >= 3 ? 'large only' : 'not for text'}</small></td>`; };
const matrix = (i, grounds, texts) => `<table class="matrix"><thead><tr><th></th>${grounds.map(g => `<th>${g === 'gray' ? 'logo gray' : g}</th>`).join('')}</tr></thead><tbody>${texts.map(t => `<tr><th>${t}</th>${grounds.map(g => cell(g === 'gray' ? G : B.colors[g][i], B.colors[t][i])).join('')}</tr>`).join('')}</tbody></table>`;
page('contrast', 'Easy to read', rule('contrast').text, `
<div class="split" style="grid-template-columns:462px 1fr;gap:32px"><div><h2 class="gap" style="margin-top:8px">Dark</h2>${matrix(0, ['ground', 'surface', 'raised', 'active', 'gray'], ['strong', 'text', 'quiet', 'blue'])}</div>
<div><h2 class="gap" style="margin-top:8px">Light</h2>${matrix(1, ['ground', 'surface', 'active'], ['strong', 'text', 'quiet', 'blue'])}</div></div>
<div class="three" style="margin-top:30px"><div class="rule"><h2>All text</h2><p>4.5 and more. Good for text in every size.</p></div><div class="rule"><h2>Large only</h2><p>3 to 4.5. Only for symbols, lines and headings of 24 pixels and more.</p></div><div class="rule"><h2>White on blue</h2><p>White on blue-strong has ${(Math.floor(contrast(W, B.colors['blue-strong'][0]) * 10) / 10).toFixed(1)}. That is enough for buttons.</p></div></div>`, { nav: 'Contrast' });

const face = (f, sample, css) => `<div><div class="face strong" style="${css}">${sample}</div><h2>${f.family}</h2><p>${f.use}.</p></div>`;
const styleOf = ([font, weight, size, line]) => `font:${weight} ${size}px/${line}px '${B.fonts[font].family}'`;
const samples = { title: 'Image Indexer', section: 'Test equipment', small: 'Rigol Wi-Fi', value: '3.300 V', body: 'Saves instrument screens over the network.', app: 'Settings are saved automatically.', label: 'Sample rate', code: 'uint16_t value = adc_read(3);' };
const weightName = { 400: 'Regular', 500: 'Medium', 600: 'SemiBold', 700: 'Bold' };
page('type', 'Type', rule('type-three').text, `
<div class="three" style="margin-top:2px">${face(B.fonts.heading, 'Aa 0123', "font:700 58px/64px Barlow")}${face(B.fonts.text, 'Aa 0123', "font:500 50px/64px Inter;letter-spacing:-.02em")}${face(B.fonts.mono, 'Aa 0123', "font:500 44px/64px 'JetBrains Mono';letter-spacing:-.04em")}</div>
<table class="styles"><thead><tr><th>Sample</th><th style="width:84px">Name</th><th style="width:208px">Style</th><th style="width:144px">For</th></tr></thead><tbody>${Object.entries(samples).map(([k, s]) => { const t = B.textStyles[k]; return `<tr><td class="strong" style="${styleOf(t)}">${s}</td><td><code>${k}</code></td><td>${B.fonts[t[0]].family} ${weightName[t[1]]} ${t[2]}/${t[3]}</td><td>${t[4]}</td></tr>`; }).join('')}</tbody></table>
<p class="note">Sizes are pixels: letter size and line height. ${rule('type-size').text} All three typefaces are free, under the SIL Open Font License.</p>`);

const icons = load => { const k = 19, big = `<svg width="${k * 16}" height="${k * 16}" viewBox="0 0 16 16" role="img" aria-label="The icon of Image Indexer on the grid">${art(load, 'image-indexer')}<path d="${Array.from({ length: 17 }, (_, i) => `M${i} 0V16M0 ${i}H16`).join('')}" stroke="#fff" stroke-opacity=".14" stroke-width=".05"/><rect x="2" y="2" width="12" height="12" fill="none" stroke="var(--text)" stroke-width=".06" stroke-dasharray=".28 .22"/></svg>`;
  const item = (f, n, s) => `<div>${svg(s, art(load, f))}<small>${n}</small></div>`;
  return `<div class="split" style="grid-template-columns:304px 1fr;gap:44px;margin-top:4px"><div>${big}</div><div class="stack" style="gap:26px"><div>${say('icon-project')}<div class="set" style="margin-top:14px">${item('ion-screen-capture', 'ION Screen Capture', 72)}${item('rigol-wifi', 'Rigol Wi-Fi', 72)}${item('image-indexer', 'Image Indexer', 72)}${item('xcan', 'XCAN', 72)}</div></div>
<div>${say('icon-group')}<div class="set" style="margin-top:14px">${item('test-equipment', 'Test equipment', 48)}${item('displays', 'Displays', 48)}${item('interfaces', 'Interfaces', 48)}</div></div></div></div>
<div class="split" style="grid-template-columns:304px 1fr;gap:44px;margin-top:34px">${say('icon-grid')}${say('icon-lines', ' style="max-width:330px"')}</div>`; };
page('icons', 'Icons', 'Made like the logo: the same grid and the same gray, but with one blue part.', icons);

const detail = (id, x, y, w, title) => { const r = title ?? rule(id); return `<div class="rule"><svg width="181" height="112" viewBox="${x} ${y} ${w} ${(w * 112 / 181).toFixed(1)}" style="border-radius:8px;margin-bottom:12px" aria-hidden="true"><use href="#art"/></svg><h2>${r.title}</h2><p>${r.text}</p></div>`; };
const banner = (load, w, id = '') => load('design/banner.svg').replace(/<!--[\s\S]*?-->\n?/, '').replace(/^<svg[^>]*>/, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1800 600" width="${w}" height="${w / 3}" role="img" aria-label="The banner: a schematic, a spectrum, a board layout, code and a timing diagram next to instruments and tools"><g${id}>`).replace(/<\/svg>\s*$/, '</g></svg>').replaceAll('scope-screen', `screen-${w}`);
page('pictures', 'Pictures', 'The banner is the model for all pictures. The only orange thing in it is the logo.', load => `
<div class="banner">${banner(load, 798, ' id="art"')}</div>
<div class="four" style="margin-top:28px">${detail('picture-true', 1130, 186, 206)}${detail('picture-flat', 1126, 40, 236)}${detail('picture-order', 800, 30, 850)}${detail('', 968, 312, 292, { title: 'Colors of VS Code', text: 'Code and windows look like in the editor. The inputs of the oscilloscope show the four chart colors.' })}</div>`);

const pin = (n, x, y) => `<b class="pin" style="left:${x}px;top:${y}px">${n}</b>`;
const legend = [['surface', 'Title bar, side bar, status bar'], ['active', 'The selected row'], ['ground', 'The main area'], ['strong', 'The measured value'], ['trace-1', 'The first line in the chart'], ['blue-strong', 'The one filled button'], ['border', 'Quiet buttons and inputs'], ['blue', 'The dot: something is live']];
page('apps', 'Apps and pages', 'They look like they belong next to the editor: calm, dark, with one clear button.', `
<div class="split" style="grid-template-columns:520px 1fr;gap:36px;margin-top:4px;align-items:start"><div class="win big"><div class="bar"><i></i><i></i><i></i><span>Voltage</span></div><div class="body"><div class="side"><p class="on">Live</p><p>Records</p><p>Instruments</p><p>Settings</p></div>
<div class="pane"><div class="quiet">Input 1</div><div class="value">3.300 V</div><svg viewBox="0 0 356 116" width="356" height="116" aria-hidden="true"><path d="M0 29H356M0 58H356M0 87H356M89 0V116M178 0V116M267 0V116" stroke="var(--line)"/><path d="${Array.from({ length: 90 }, (_, i) => `${i ? 'L' : 'M'}${i * 4} ${(58 - 34 * Math.sin(i / 7.1) - 5 * Math.sin(i / 1.9)).toFixed(1)}`).join('')}" fill="none" stroke="var(--trace-1)" stroke-width="2" stroke-linejoin="round"/></svg><div class="buttons"><b class="button">Save record</b><b class="button quietly">Export</b><span class="input">Name of the record</span></div></div></div>
<div class="status"><span><i class="dot"></i>Recording</span><span>${good(12)}Connected</span></div>${pin(1, 428, 9)}${pin(2, 94, 44)}${pin(3, 482, 52)}${pin(4, 306, 78)}${pin(5, 484, 144)}${pin(6, 238, 249)}${pin(7, 316, 249)}${pin(8, 92, 336)}</div>
<ol class="legendlist">${legend.map(([k, t], i) => `<li><b class="pin">${i + 1}</b><span><code class="strong">${k}</code>${t}</span></li>`).join('')}</ol></div>
<div class="four" style="margin-top:34px">${['ui-button', 'ui-lines', 'ui-space', 'by-name'].map(id => say(id)).join('')}</div>`);

page('words', 'Words', 'Short, exact and friendly. Write for somebody who has the instrument in front of them.', `
<table class="words"><thead><tr><th style="width:236px"></th><th>${good(14)}Write</th><th>${bad(14)}Not</th></tr></thead><tbody>${Object.entries(B.examples).map(([id, [yes, no]]) => `<tr><td><h2>${rule(id).title}</h2><p>${rule(id).text}</p></td><td class="strong">${yes}</td><td class="quiet">${no}</td></tr>`).join('')}</tbody></table>
<div class="three" style="margin-top:26px">${say('words-version')}${say('name')}<div class="rule"><h2>Spelling</h2><p>American English: color, gray, meter. Units have a space before them: 3.3&nbsp;V, 1&nbsp;Mbit/s.</p></div></div>`);

page('files', 'Files', 'Everything is in the repository Electronics-Engineering/.github on GitHub.', `
<table class="tight"><thead><tr><th style="width:304px">File</th><th>What it is</th></tr></thead><tbody>${Object.entries(B.files).map(([f, t]) => `<tr><td><code class="strong">${f}</code></td><td>${t}</td></tr>`).join('')}</tbody></table>
<div class="split" style="grid-template-columns:1fr 1fr;gap:32px;margin-top:28px"><div><h2 style="margin-bottom:10px">In a web page or app</h2><pre><span class="c">/* load brand.css, then use the names */</span>
<span class="t">.button</span> {
  <span class="v">background</span>: <span class="f">var</span>(--blue-strong);
  <span class="v">border-radius</span>: <span class="f">var</span>(--radius-control);
  <span class="v">font-family</span>: <span class="f">var</span>(--font-text);
}</pre></div><div><h2 style="margin-bottom:10px">For an AI tool</h2><pre><span class="c"># a line for CLAUDE.md or AGENTS.md</span>
Follow the brand rules and colors in
brand-guidelines.tokens.json. Read its
list “rules” before you design anything.</pre></div></div>
<p class="note">The token file follows the format of the Design Tokens Community Group, version 2025.10. Visual Studio Code is a trademark of Microsoft. Its themes are open source under the MIT License.</p>`);

// ---------- the document
const style = `
@font-face{font-family:Barlow;font-weight:600;src:url(fonts/barlow-600.woff2)}@font-face{font-family:Barlow;font-weight:700;src:url(fonts/barlow-700.woff2)}
@font-face{font-family:Inter;font-weight:400;src:url(fonts/inter-400.woff2)}@font-face{font-family:Inter;font-weight:500;src:url(fonts/inter-500.woff2)}@font-face{font-family:Inter;font-weight:600;src:url(fonts/inter-600.woff2)}
@font-face{font-family:'JetBrains Mono';font-weight:400;src:url(fonts/jetbrains-mono-400.woff2)}@font-face{font-family:'JetBrains Mono';font-weight:500;src:url(fonts/jetbrains-mono-500.woff2)}
@page{size:297mm 210mm;margin:0}
*{box-sizing:border-box;-webkit-print-color-adjust:exact;print-color-adjust:exact}
html,body{margin:0;background:${B.colors.ground[0]}}
h1,h2,p,figure,table,pre,ol{margin:0;padding:0}svg{display:block;flex:none}
.page{${vars(0)};position:relative;width:1123px;height:210mm;overflow:hidden;break-after:page;background:var(--ground);color:var(--text);font:400 13.5px/21px Inter;display:grid;grid-template:minmax(0,1fr) 28px/212px minmax(0,1fr)}
.page.lit{${vars(1)}}.page:last-child{break-after:auto}
nav{background:var(--surface);border-right:1px solid var(--line);padding:26px 0 0;font-size:13px;line-height:18px}
nav a{display:block;color:var(--quiet);text-decoration:none;padding:4.5px 12px 4.5px 34px;border-left:2px solid transparent}nav a.on{background:var(--active);color:var(--strong);border-color:var(--blue-strong)}
nav .home{display:flex;align-items:center;gap:10px;padding:0 0 18px 20px;color:var(--strong);font:600 15px/18px Barlow}
nav b{display:block;margin:11px 0 3px;padding-left:20px;font:600 11.5px/16px Inter;color:var(--text)}
main{padding:44px 56px 0}h1{font:700 40px/44px Barlow;letter-spacing:-.01em;color:var(--strong)}.lead{font-size:16px;line-height:25px;max-width:700px;margin:8px 0 26px}
h2{font:600 17px/22px Barlow;color:var(--strong)}h2.gap{margin:20px 0 9px}
footer{grid-column:1/-1;background:var(--surface);border-top:1px solid var(--line);display:flex;align-items:center;justify-content:space-between;padding:0 20px;font:400 11px/16px 'JetBrains Mono';color:var(--quiet)}
code{font:400 12px/18px 'JetBrains Mono'}small{font:400 11.5px/16px Inter;color:var(--quiet)}.strong{color:var(--strong)}.quiet{color:var(--quiet)}.note{margin-top:20px;font-size:12px;line-height:18px;color:var(--quiet);max-width:760px}
.rule h2{margin-bottom:3px}.rule p{font-size:13px;line-height:20px}.stack{display:flex;flex-direction:column}.split,.three,.four{display:grid}.three{grid-template-columns:repeat(3,1fr);gap:24px}.four{grid-template-columns:repeat(4,1fr);gap:22px 24px}
.strip{display:flex;height:66px;border-radius:6px;overflow:hidden;border:1px solid var(--border)}.legend{display:flex;gap:26px;margin:10px 0 22px;font-size:12.5px}.legend span{display:flex;align-items:center;gap:8px}.legend i{width:12px;height:12px;border-radius:3px}
.bento{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}.card{background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:16px 18px 14px;height:218px;display:flex;flex-direction:column;justify-content:space-between}.show{height:62px;display:flex;align-items:center;gap:16px}.chip{width:52px;height:52px;border-radius:50%}
.button{display:inline-block;background:var(--blue-strong);color:#fff;border-radius:6px;padding:6px 14px;font:500 13px/18px Inter}.button.quietly{background:none;border:1px solid var(--border);color:var(--text);padding:5px 13px}.link{color:var(--blue);font-weight:500;text-decoration:underline;text-underline-offset:3px}.dot{display:inline-block;width:9px;height:9px;border-radius:50%;background:var(--blue)}
.measure text{font:400 12px 'JetBrains Mono';fill:var(--blue)}.sizes{display:flex;align-items:flex-end;gap:20px}.sizes div{display:flex;flex-direction:column;align-items:center;gap:6px}
.versions{display:grid;grid-template-columns:repeat(3,1fr);gap:18px 24px}.stage{position:relative;height:172px;border-radius:12px;border:1px solid var(--line);display:flex;align-items:center;justify-content:center}figcaption{display:flex;justify-content:space-between;align-items:baseline;gap:8px;margin-top:8px}figcaption b{font-weight:500;color:var(--strong)}figcaption code{color:var(--quiet);font-size:11.5px}.corner{position:absolute;right:10px;top:10px}
.row{display:flex;gap:8px}.swatch{border-radius:8px;padding:10px 12px;display:flex;flex-direction:column;justify-content:flex-end;font:400 11.5px/16px 'JetBrains Mono';min-width:0;white-space:nowrap}.swatch b{font:500 13px/18px Inter;margin-bottom:auto}
table{width:100%;border-collapse:collapse;text-align:left;font-size:13px;line-height:18px}th{font-weight:500;color:var(--quiet);font-size:12px;padding:0 10px 7px 0}td{padding:7.5px 10px 7.5px 0;border-top:1px solid var(--line);vertical-align:middle}.sample{display:block;width:34px;height:22px;border-radius:4px;border:1px solid var(--border)}em{font:400 11.5px Inter;margin-left:8px;color:var(--quiet)}
.tight td{padding:5px 10px 5px 0}.tight .sample{height:18px;width:28px}
.matrix{table-layout:fixed;border-collapse:separate;border-spacing:4px}.matrix th{padding:0 4px 4px;font-size:11.5px}.matrix tbody th{width:52px;padding:0 4px 0 0;color:var(--text)}.matrix td{border:1px solid #80808038;border-radius:6px;padding:14px 4px;text-align:center}.matrix td b{display:block;font:500 17px/20px 'JetBrains Mono'}.matrix td small{color:inherit;font-size:11px;line-height:14px}
.face{height:64px;white-space:nowrap;margin-bottom:8px}.styles{margin-top:22px}.styles td{padding:6px 10px 6px 0}
.set{display:grid;grid-template-columns:repeat(4,112px)}.set>div{display:flex;flex-direction:column;gap:8px}.set small{max-width:88px}
.banner svg{border-radius:12px}.words td{padding:10px 18px 10px 0;vertical-align:top;font-size:14px;line-height:21px}.words td p{font-size:12.5px;line-height:18px;color:var(--quiet)}.words th svg{display:inline-block;vertical-align:-2px;margin-right:7px}
pre{background:var(--active);border-radius:8px;padding:14px 16px;font:400 12px/19px 'JetBrains Mono';color:#D4D4D4}pre .c{color:${B.code.comment[0]}}pre .t{color:#D7BA7D}pre .v{color:${B.code.variable[0]}}pre .f{color:${B.code.function[0]}}
.verdict{display:flex;align-items:center;gap:8px;margin-bottom:10px;color:var(--strong);font-weight:500}
.win{position:relative;width:387px;background:var(--ground);border:1px solid var(--border);border-radius:12px;font-size:12px;line-height:18px}.win .bar{height:30px;background:var(--surface);border-bottom:1px solid var(--line);border-radius:11px 11px 0 0;display:flex;align-items:center;gap:6px;padding:0 12px}.win .bar i{width:8px;height:8px;border-radius:50%;background:var(--off)}.win .bar span{margin-left:8px;color:var(--quiet)}
.win .body{display:grid;grid-template-columns:88px 1fr;height:218px}.win .side{background:var(--surface);border-right:1px solid var(--line);padding:8px 0}.win .side p{padding:4px 0 4px 12px;color:var(--quiet)}.win .side .on{background:var(--active);color:var(--strong);box-shadow:inset 2px 0 var(--blue-strong)}.win .pane{padding:14px 16px}.win .value{font:500 26px/32px 'JetBrains Mono';color:var(--strong);margin-bottom:6px}
.win .status{height:26px;background:var(--surface);border-top:1px solid var(--line);border-radius:0 0 11px 11px;display:flex;align-items:center;justify-content:space-between;padding:0 12px;font-size:11.5px}.win .status span{display:flex;align-items:center;gap:7px}.win .dot{width:8px;height:8px}
.win.big{width:520px;font-size:13px}.win.big .body{grid-template-columns:124px 1fr;height:302px}.win.big .side p{padding:6px 0 6px 16px}.win.big .pane{padding:18px 20px}.win.big .value{font-size:36px;line-height:44px;margin-bottom:12px}.buttons{display:flex;gap:10px;margin-top:20px;align-items:center}.input{flex:1;border:1px solid var(--border);background:var(--surface);border-radius:6px;padding:5px 10px;color:var(--quiet)}
.pin{position:absolute;width:18px;height:18px;border-radius:50%;background:#fff;color:#121314;font:600 11px/18px Inter;text-align:center}.legendlist{list-style:none;display:flex;flex-direction:column;gap:13px}.legendlist li{display:flex;gap:12px}.legendlist .pin{position:static;flex:none;margin-top:1px}.legendlist span{display:flex;flex-direction:column}
.states{display:flex;gap:18px;margin-top:10px;background:var(--ground);border:1px solid var(--line);border-radius:8px;padding:8px 14px;color:var(--text);font-size:12.5px}.states span{display:flex;align-items:center;gap:7px}
.cover{display:block}code,pre{font-variant-ligatures:none}
`;

const order = sections.flatMap(([, ids]) => ids), total = order.length + 1;
const cover = load => `<section class="page cover" id="cover"><h1 style="position:absolute;left:52px;top:182px;font-size:112px;line-height:112px;letter-spacing:-.025em">Brand guidelines</h1><p style="position:absolute;left:60px;top:318px;font:400 15px/22px 'JetBrains Mono';color:var(--quiet)">Version ${B.version}, ${B.dateText}</p><div style="position:absolute;left:0;bottom:0">${banner(load, 1125)}</div></section>`;

export const document = load => {
  const nav = id => `<nav><a class="home" style="border:0;padding-left:20px" href="#cover">${tile(24)}Brand guidelines</a>${sections.map(([t, ids]) => `<b>${t}</b>${ids.map(i => `<a href="#${i}"${i === id ? ' class="on"' : ''}>${pages[i].nav}</a>`).join('')}`).join('')}</nav>`;
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${B.name}: Brand guidelines ${B.version}</title><style>${style}</style></head><body>${cover(load)}${order.map((id, n) => { const p = pages[id]; return `<section class="page${p.light ? ' lit' : ''}" id="${id}">${nav(id)}<main><h1>${p.title}</h1><p class="lead">${p.lead}</p>${typeof p.body === 'function' ? p.body(load) : p.body}</main><footer><span>${B.name}</span><span>Version ${B.version} &nbsp; ${n + 2}/${total}</span></footer></section>`; }).join('')}</body></html>`;
};
