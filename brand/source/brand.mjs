// The content of the brand guidelines. build.mjs makes the PDF, the token file and the CSS file from it.

export const name = 'Electronics Engineering';
export const version = '1.0';
export const date = '2026-12-31';
export const dateText = 'December 2026';

export const brand = {
  gray: ['#3B4148', 'Background of the logo, the icons and the banner'],
  orange: ['#D97757', 'Left half of the logo, and nothing else'],
  white: ['#FFFFFF', 'Right half of the logo, and the name on dark backgrounds'],
};

// name: [dark, light, what it is for, name in VS Code]. The grays come from the themes Dark 2026 and Light 2026.
// "M" marks what comes from the themes Dark Modern and Light Modern.
export const colors = {
  ground: ['#121314', '#FFFFFF', 'The main area', 'editor.background'],
  surface: ['#191A1B', '#FAFAFD', 'Side bars, title bar, status bar, inputs', 'sideBar.background'],
  raised: ['#202122', '#FAFAFD', 'Menus, dialogs and cards', 'menu.background'],
  active: ['#242526', '#EAEAEA', 'Selected rows and code blocks', 'menubar.selectionBackground'],
  line: ['#2A2B2C', '#E4E5E6', 'Lines between areas, 1 pixel', 'menu.border'],
  border: ['#333536', '#D8D8D8', 'Edges of inputs and quiet buttons', 'dropdown.border'],
  strong: ['#FFFFFF', '#202020', 'Headings and measured values', 'button.foreground', 'foreground'],
  text: ['#BFBFBF', '#3B3B3B', 'Normal text', 'foreground', 'foreground M'],
  quiet: ['#8C8C8C', '#606060', 'Labels, units and hints', 'descriptionForeground'],
  off: ['#555555', '#BBBBBB', 'What cannot be used right now', 'disabledForeground'],
  blue: ['#4DAAFC', '#0069CC', 'Links, active symbols, focus', 'textLink.foreground M', 'textLink.foreground'],
  'blue-strong': ['#0078D4', '#0069CC', 'Filled buttons, always with white text', 'button.background M', 'button.background'],
  'blue-hover': ['#026EC1', '#0063C1', 'A filled button under the pointer', 'button.hoverBackground M', 'button.hoverBackground'],
};

export const signals = {
  'trace-1': ['#3794FF', '#0069CC', 'First line in a chart'],
  'trace-2': ['#0BBA78', '#107C10', 'Second line'],
  'trace-3': ['#BC3FBC', '#BC05BC', 'Third line'],
  'trace-4': ['#BD9900', '#949800', 'Fourth line'],
  good: ['#73C991', '#587C0C', 'Passed or connected'],
  warning: ['#CCA700', '#895503', 'Works, but look at it'],
  bad: ['#F14C4C', '#AD0707', 'Failed, over the limit'],
};

export const code = {
  keyword: ['#569CD6', 'Keywords such as int'], control: ['#C586C0', 'Control words such as while'], function: ['#DCDCAA', 'Functions'], type: ['#4EC9B0', 'Types'],
  variable: ['#9CDCFE', 'Variables'], number: ['#B5CEA8', 'Numbers'], string: ['#CE9178', 'Text in quotes'], comment: ['#6A9955', 'Comments'],
};

// share of the area on a normal screen or page, in percent. Orange has no share: it is only in the logo.
export const amounts = { gray: 85, text: 10, blue: 5 };

export const fonts = {
  heading: { family: 'Barlow', stack: ['Barlow', 'system-ui', 'sans-serif'], weights: [600, 700], use: 'The name and all headings' },
  text: { family: 'Inter', stack: ['Inter', 'system-ui', 'sans-serif'], weights: [400, 500, 600], use: 'All other text, in apps and on pages' },
  mono: { family: 'JetBrains Mono', stack: ['JetBrains Mono', 'Consolas', 'ui-monospace', 'monospace'], weights: [400, 500], use: 'Code, measured values and file names' },
};

// font, weight, size and line height in pixels, use
export const textStyles = {
  title: ['heading', 700, 40, 44, 'Title of a page'],
  section: ['heading', 700, 28, 34, 'Heading of a section'],
  small: ['heading', 600, 20, 26, 'Small heading'],
  body: ['text', 400, 16, 26, 'Text on pages'],
  app: ['text', 400, 13, 18, 'Text in apps'],
  label: ['text', 500, 12, 16, 'The smallest text'],
  value: ['mono', 500, 32, 36, 'Measured values'],
  code: ['mono', 400, 13, 20, 'Code'],
};

export const space = [4, 8, 12, 16, 24, 32, 48];
export const radius = { small: [4, 'Checkboxes and tags'], control: [6, 'Buttons, inputs and rows in menus'], window: [12, 'Windows, dialogs and cards'] };

export const logo = {
  grid: 16, margin: 2, pinThickness: 2, pinLength: 3, gap: 3, clearSpace: 2, smallestPixels: 16, smallestMillimeters: 5,
  left: 'M8 2H2V4H5V7H2V9H5V12H2V14H8Z', right: 'M8 2H14V4H11V7H14V9H11V12H14V14H8Z',
  oneColor: 'M7.5 2H2V4H5V7H2V9H5V12H2V14H7.5ZM8.5 2H14V4H11V7H14V9H11V12H14V14H8.5Z',
};

export const files = {
  'design/logo.svg': 'The logo, for everything that can show SVG',
  'design/logo.png': 'The logo with 512 × 512 pixels, for profile pictures',
  'design/logo-white.svg': 'One color, for dark backgrounds',
  'design/logo-black.svg': 'One color, for light backgrounds',
  'design/banner.svg': 'The banner, original',
  'profile/banner.png': 'The banner with 1800 × 600 pixels',
  'profile/icons/': 'Icons of the projects and groups, SVG',
  'brand/brand-guidelines.pdf': 'These guidelines for people',
  'brand/brand-guidelines.tokens.json': 'The same rules and values for programs and AI tools',
  'brand/brand.css': 'The colors, fonts and sizes as CSS variables',
};

// level: must, must not, should, may
export const rules = [
  ['gray-first', 'color', 'must', 'Gray first', 'The grays of VS Code carry apps, pages and documents. They cover about 85% of the area.'],
  ['blue-works', 'color', 'must', 'Blue does the work', 'Buttons, links, the selected item and the first line in a chart are blue.'],
  ['orange-logo', 'color', 'must', 'Orange belongs to the logo', 'Only the logo is orange. Everything else uses the other colors of this guide, mostly gray and blue.'],
  ['orange-never', 'color', 'must not', 'What is never orange', 'Buttons, links, text, icons, warnings, chart lines, backgrounds and borders are never orange.'],
  ['live', 'color', 'should', 'What is live', 'A blue dot marks what is running right now, beside a word such as Recording, Measuring or Sending.'],
  ['dark-first', 'color', 'should', 'Dark is the standard', 'Dark comes first. Apps and pages also offer light, and follow the setting of the system.'],
  ['contrast', 'color', 'must', 'Easy to read', 'Text has a contrast of at least 4.5 to 1 against its background. Symbols and chart lines have at least 3 to 1.'],
  ['by-name', 'color', 'must', 'Colors have names', 'Apps and pages take colors by their name from the CSS or the token file, never as a number typed by hand.'],
  ['status-words', 'signals', 'must', 'Never by color alone', 'Good, warning and bad always come with a symbol and a word. The word keeps the normal text color.'],
  ['chart-order', 'signals', 'must', 'A fixed order', 'Chart lines take the four colors in their order. Every line has its name at its end.'],
  ['chart-instrument', 'signals', 'should', 'Like on the instrument', 'If a tool shows the channels of an instrument, each channel keeps the color it has there.'],
  ['chart-four', 'signals', 'should', 'Four at most', 'More than four lines go into a second chart.'],
  ['code-colors', 'signals', 'should', 'Code looks like in VS Code', 'Code blocks use the colors of the theme Dark Modern. Its orange strings are the only exception from the orange rule.'],
  ['logo-standard', 'logo', 'must', 'The standard', 'The standard logo is two letters E, orange and white, on a gray tile. Use it whenever you can.'],
  ['logo-space', 'logo', 'must', 'Space around it', 'Keep 2 units free on every side of the logo. That is an eighth of the tile.'],
  ['logo-size', 'logo', 'must', 'Smallest size', 'The tile is at least 16 pixels wide on screens and 5 millimeters in print.'],
  ['logo-no-tile', 'logo', 'may', 'Without the tile', 'On the logo gray and on darker backgrounds, the two letters may stand alone.'],
  ['logo-one-color', 'logo', 'may', 'In one color', 'The white and the black version are only for places where a second color is impossible: stamps, engraving, symbols in a menu bar.'],
  ['logo-unchanged', 'logo', 'must not', 'The logo stays as it is', 'The logo is never recolored, turned, stretched, outlined or shaded, and its halves are never swapped.'],
  ['name', 'logo', 'must', 'The name', 'The name is written in full: Electronics Engineering. Beside the logo it is set in Barlow Bold.'],
  ['type-three', 'type', 'must', 'Three typefaces', 'Barlow for headings, Inter for text, JetBrains Mono for code and measured values.'],
  ['type-size', 'type', 'must', 'Not too small', 'Text has at least 12 pixels in apps, 14 pixels on web pages and 8 points in print.'],
  ['icon-grid', 'icons', 'must', 'One grid', 'Icons are drawn on a grid of 16 units. Project icons keep 2 units free at the edge.'],
  ['icon-project', 'icons', 'must', 'Project icons', 'A project icon is a white drawing on the gray tile, with one blue part that covers less than a fifth of the icon.'],
  ['icon-group', 'icons', 'must', 'Group icons', 'A group icon is a gray shape with a white drawing, without a tile and without blue.'],
  ['icon-lines', 'icons', 'should', 'Strong lines', 'Lines are at least 1.4 units thick, so that they stay visible at 32 pixels.'],
  ['picture-flat', 'pictures', 'must', 'Flat', 'Pictures have no gradients, no shadows, no glow and no photos.'],
  ['picture-true', 'pictures', 'must', 'Technically right', 'The circuit works, the cable ends in the right socket, and the traces look like real ones.'],
  ['picture-order', 'pictures', 'should', 'In order', 'Objects stand on the logo gray, in rows of the same height and with the same gaps.'],
  ['ui-button', 'apps', 'should', 'One blue button', 'Each view has at most one filled blue button. All others are quiet.'],
  ['ui-lines', 'apps', 'must', 'Lines, not shadows', 'Areas are separated by lines of 1 pixel. Only what floats has a shadow: menus and dialogs.'],
  ['ui-space', 'apps', 'should', 'Steps of 4', 'Distances are multiples of 4 pixels. Corners have 4, 6 or 12 pixels.'],
  ['words-short', 'words', 'must', 'Say what it does', 'One short sentence, in plain words.'],
  ['words-with', 'words', 'must', 'Name what it works with', 'Makers and models, not promises.'],
  ['words-numbers', 'words', 'must', 'Give numbers with units', 'Put both numbers side by side.'],
  ['words-links', 'words', 'must', 'Links say what happens', 'One word is often enough.'],
  ['words-errors', 'words', 'must', 'Errors help', 'Say what is wrong and what to do.'],
  ['words-version', 'words', 'should', 'No version numbers', 'Front pages show none. Download always leads to the newest release.'],
].map(([id, topic, level, title, text]) => ({ id, topic, level, title, text }));

export const examples = {
  'words-short': ['Saves instrument screens over the network.', 'A powerful next-generation solution for screen capture.'],
  'words-with': ['For Rigol, Keysight, Siglent, Tektronix', 'Supports all major vendors'],
  'words-numbers': ['Starts in 4 s, before it took 12 s.', 'Starts three times faster.'],
  'words-links': ['Download', 'Click here to learn more'],
  'words-errors': ['No instrument found. Is it on the same network?', 'Error 0x80072EE2'],
};
