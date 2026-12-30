// Makes the PDF, the token file and the CSS file from brand.mjs, with the banner and the icons of this repository.
// Run it with: node build.mjs (needs Google Chrome)
import { writeFileSync, readFileSync, mkdtempSync, rmSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import * as B from './brand.mjs';
import { contrast, rgb } from './color.mjs';
import { document } from './pages.mjs';

const here = dirname(fileURLToPath(import.meta.url)), out = dirname(here), vendor = 'com.github.electronics-engineering';
const color = hex => ({ colorSpace: 'srgb', components: rgb(hex).map(v => +(v / 255).toFixed(4)), hex: hex.toLowerCase() });
const token = (value, description) => ({ $value: value, ...(description && { $description: description }) });
const px = value => ({ value, unit: 'px' });
const map = (object, make) => Object.fromEntries(Object.entries(object).map(([k, v]) => [k, make(v, k)]));
const theme = i => ({ $type: 'color', ...map(B.colors, v => token(color(v[i]), v[2])), ...map(B.signals, v => token(color(v[i]), v[2])) });
const pairs = (i, grounds, texts) => map(texts, t => map(grounds, g => Math.floor(contrast(B.colors[t][i], B.colors[g]?.[i] ?? B.brand[g][0]) * 10) / 10));
const named = list => Object.fromEntries(list.map(k => [k === 'gray' ? 'logo-gray' : k, k]));

const tokens = {
  $schema: 'https://www.designtokens.org/schemas/2025.10/format.json',
  $description: `Brand guidelines of ${B.name}, version ${B.version}, for programs and AI tools. The same content for people is in brand-guidelines.pdf.`,
  $extensions: { [vendor]: {
    version: B.version, date: B.date,
    howToUse: [
      'Follow every rule in "rules". Level "must" and "must not" have no exceptions, "should" needs a reason to differ, "may" is allowed but not needed.',
      'Take colors from the group "dark". The group "light" has the same names for the light theme.',
      'Web pages and web based apps load brand.css, which has all values as CSS variables.',
      'Orange is only in the logo. Everything else uses the grays and the blue, and charts use the four trace colors.',
    ],
    rules: B.rules, examples: map(B.examples, ([write, avoid]) => ({ write, avoid })),
    shareOfAreaInPercent: B.amounts,
    contrast: { dark: pairs(0, named(['ground', 'surface', 'raised', 'active', 'gray']), named(['strong', 'text', 'quiet', 'blue'])), light: pairs(1, named(['ground', 'surface', 'raised', 'active']), named(['strong', 'text', 'quiet', 'blue'])) },
    logo: { ...B.logo, unit: 'a sixteenth of the tile', colors: { tile: '{brand.gray}', left: '{brand.orange}', right: '{brand.white}' } },
    icons: { grid: 16, project: { ground: '{brand.gray}', drawing: '{brand.white}', onePart: '{dark.blue}' }, group: { shape: '#6B747E', drawing: '{brand.white}' } },
    colorsInVSCode: map(B.colors, v => ({ dark: v[3].replace(/ M$/, ' (Dark Modern)'), light: (v[4] ?? v[3]).replace(/ M$/, ' (Light Modern)') })),
    files: B.files,
  } },
  brand: { $type: 'color', ...map(B.brand, ([hex, use]) => token(color(hex), use)) },
  dark: theme(0),
  light: theme(1),
  code: { $type: 'color', $description: 'Colors of code on dark grounds, from the VS Code theme Dark Modern', ...map(B.code, ([hex, use]) => token(color(hex), use)) },
  font: { $type: 'fontFamily', ...map(B.fonts, f => token(f.stack, f.use)) },
  text: { $type: 'typography', ...map(B.textStyles, ([font, weight, size, line, use]) => token({ fontFamily: `{font.${font}}`, fontSize: px(size), fontWeight: weight, letterSpacing: px(0), lineHeight: +(line / size).toFixed(3) }, use)) },
  space: { $type: 'dimension', ...Object.fromEntries(B.space.map(v => [String(v), token(px(v))])) },
  radius: { $type: 'dimension', ...map(B.radius, ([v, use]) => token(px(v), use)) },
};
writeFileSync(join(out, 'brand-guidelines.tokens.json'), JSON.stringify(tokens, null, 2) + '\n');

const vars = i => Object.entries({ ...B.colors, ...B.signals }).map(([k, v]) => `--${k}: ${v[i]};`);
const block = (selector, lines, pad = '') => `${pad}${selector} {\n${lines.map(l => `${pad}  ${l}\n`).join('')}${pad}}\n`;
const css = `/* Colors, fonts and sizes of ${B.name}, version ${B.version}. Made by source/build.mjs, do not edit by hand.
   Dark is the standard. Light follows the system, or <html data-theme="light"> sets it. */
${block(':root', ['color-scheme: dark;', ...Object.entries(B.brand).map(([k, v]) => `--${k === 'gray' ? 'logo-gray' : k}: ${v[0]};`), ...vars(0), ...Object.entries(B.code).map(([k, v]) => `--code-${k}: ${v[0]};`),
  ...Object.entries(B.fonts).map(([k, f]) => `--font-${k}: ${f.stack.map(s => s.includes(' ') ? `"${s}"` : s).join(', ')};`), ...B.space.map(v => `--space-${v}: ${v}px;`), ...Object.entries(B.radius).map(([k, v]) => `--radius-${k}: ${v[0]}px;`)])}
${block(':root[data-theme="light"]', ['color-scheme: light;', ...vars(1)])}
@media (prefers-color-scheme: light) {
${block(':root:not([data-theme="dark"])', ['color-scheme: light;', ...vars(1)], '  ')}}
`;
writeFileSync(join(out, 'brand.css'), css);

const html = join(here, 'guidelines.html'), profile = mkdtempSync(join(tmpdir(), 'brand-'));
writeFileSync(html, document(p => readFileSync(join(out, '..', p), 'utf8')));
try {
  execFileSync('google-chrome-stable', ['--headless=new', `--user-data-dir=${profile}`, '--no-first-run', '--allow-file-access-from-files', '--no-pdf-header-footer', '--generate-pdf-document-outline', '--virtual-time-budget=8000', `--print-to-pdf=${join(out, 'brand-guidelines.pdf')}`, `file://${html}`], { stdio: 'ignore' });
} finally { rmSync(profile, { recursive: true, force: true }); if (!process.argv.includes('--keep-html')) rmSync(html); }
const pdf = join(out, 'brand-guidelines.pdf'), bytes = readFileSync(pdf, 'latin1');
writeFileSync(pdf, bytes.replace(/\/Creator \(([^)\\]|\\.)*\)/, m => `/Creator (${B.name})`.padEnd(m.length)), 'latin1');
console.log('brand-guidelines.pdf, brand-guidelines.tokens.json and brand.css are ready');
