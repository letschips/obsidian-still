// Headless check of Still against Obsidian's own app.css (1.15+), no running
// Obsidian needed. Covers rules that meet core DOM introduced in 1.15.
// Usage: node tests/core-compat.probe.mjs <obsidian-x.y.z.asar> <playwright-core dir> <chrome binary> [translucency snippet.css]
import {readFileSync} from 'node:fs';
import {join, dirname} from 'node:path';
import {fileURLToPath, pathToFileURL} from 'node:url';

const [asar, pw, chrome] = process.argv.slice(2);
if (!asar || !pw || !chrome) {
  console.error('Usage: node tests/core-compat.probe.mjs <obsidian.asar> <playwright-core dir> <chrome binary>');
  process.exit(2);
}
const buf = readFileSync(asar);
const size = buf.readUInt32LE(12), base = 8 + buf.readUInt32LE(4);
const entry = JSON.parse(buf.subarray(16, 16 + size).toString()).files['app.css'];
const app = buf.subarray(base + Number(entry.offset), base + Number(entry.offset) + entry.size).toString();
const theme = readFileSync(join(dirname(fileURLToPath(import.meta.url)), '..', 'theme.css'), 'utf8');
const {chromium} = await import(pathToFileURL(join(pw, 'index.mjs')).href);

const W = html => `<div class="app-container"><div class="workspace">${html}</div></div>`;
// [name, body classes, body html, property, expected, target]
const cases = [
  ['Web Viewer address bar stays visible', 'theme-light', W('<div class="view-header"><div class="view-header-title-container webviewer-address-container" id=t></div></div>'), 'opacity', '1'],
  ['Plain header title still hides', 'theme-light', W('<div class="view-header"><div class="view-header-title-container" id=t></div></div>'), 'opacity', '0'],
  ['Bases multi-line cells wrap', 'theme-light', W('<div class="bases-table-container mod-multiline"><div class="bases-td"><div class="metadata-input-longtext" id=t>x</div></div></div>'), 'white-space', 'pre-wrap'],
  ['Note property long text stays one line', 'theme-light', W('<div class="metadata-properties"><div class="metadata-input-longtext" id=t>x</div></div>'), 'white-space', 'pre'],
  ['Dark PDF skips core Adapt to theme', 'theme-dark still-pdf-dark', W('<div class="pdf-container mod-themed"><div class="pdfViewer"><div class="page" id=t></div></div></div>'), 'filter', 'none'],
  ['Phone Bases sheet keeps full height', 'theme-light is-phone is-mobile', '<div class="menu bases-toolbar-menu mod-sheet"><div class="menu-scroll" id=t></div></div>', 'max-height', 'none'],
  ['Phone menu sheet keeps Still padding', 'theme-light is-phone is-mobile', '<div class="menu mod-sheet"><div class="menu-scroll" id=t></div></div>', 'padding-top', '32px'],
  ['Phone grouped menu first item keeps rounded top corners', 'theme-light is-phone is-mobile', '<div class="menu mod-sheet"><div class="menu-scroll"><div class="menu-group"><div class="menu-item" id=t>A</div><div class="menu-item">B</div></div></div></div>', 'border-top-left-radius', '12.5px'],
  ['Push drawers: 1.15 note cover hidden', 'theme-light is-phone is-mobile still-push-drawers', W('<div class="workspace-split mod-root is-sliding-sidebar" style="transform:translateX(300px)"><div class="workspace-drawer-backdrop" id=t style="opacity:1"></div></div>'), 'opacity', '0'],
  ['Push drawers: 1.15 navbar cover hidden', 'theme-light is-phone is-mobile still-push-drawers', W('<div class="mobile-navbar is-sliding-sidebar"><div class="workspace-drawer-navbar-backdrop" id=t style="opacity:1"></div></div>'), 'opacity', '0'],
  ['Canvas toolbars share one dark tone', 'theme-dark', W('<div class="canvas-card-menu" id=t></div><div class="canvas-control-group" id=u></div>'), 'background-color', 'same'],
  ['Active line skips YAML', 'theme-light still-active-line', W('<div class="markdown-source-view mod-cm6"><div class="cm-editor cm-focused"><div class="cm-line cm-active" id=t><span class="cm-hmd-frontmatter">a: b</span></div></div></div>'), 'background-color', 'rgba(0, 0, 0, 0)'],
  ['Wrapped H1 lines sit closer than body text', 'theme-light', W('<div class="markdown-preview-view markdown-rendered" style="font-size:16px"><div class="markdown-preview-sizer markdown-preview-section"><div><h1 id=t>H</h1></div></div></div>'), 'line-height', '32.4px'],
  ['Wrapped H2 lines sit closer than body text', 'theme-light', W('<div class="markdown-preview-view markdown-rendered" style="font-size:16px"><div class="markdown-preview-sizer markdown-preview-section"><div><h2 id=t>H</h2></div></div></div>'), 'line-height', '28px'],
  ['Editor H1 line takes the heading line height', 'theme-light', W('<div class="markdown-source-view cm-s-obsidian mod-cm6" style="font-size:16px"><div class="cm-editor"><div class="cm-content"><div class="cm-line HyperMD-header HyperMD-header-1" id=t>H</div></div></div></div>'), 'line-height', '32.4px'],
  ['H3 keeps the body line height', 'theme-light', W('<div class="markdown-preview-view markdown-rendered" style="font-size:16px"><div class="markdown-preview-sizer markdown-preview-section"><div><h3 id=t>H</h3></div><div><p id=u>p</p></div></div></div>'), 'line-height', 'same'],
  ['H4 keeps the CJK body line height', 'theme-light still-cjk', W('<div class="markdown-preview-view markdown-rendered" style="font-size:16px"><div class="markdown-preview-sizer markdown-preview-section"><div><h4 id=t>H</h4></div><div><p id=u>p</p></div></div></div>'), 'line-height', 'same'],
  // Chromium rounds sub-pixel borders up to 1px, so phone hairlines are
  // checked through the variables; WebKit on iPhone draws them at 0.5px.
  ['Phone code block hairline is half a pixel', 'theme-light is-mobile is-phone', '<div class="cm-s-obsidian"><div class="HyperMD-codeblock HyperMD-codeblock-bg" id=t>x</div></div>', '--code-border-width', '.5px', undefined, {width: 390, height: 844, dpr: 2}],
  ['Phone table frame is half a pixel', 'theme-light is-mobile is-phone', '<div id=t></div>', '--table-border-width', '.5px', undefined, {width: 390, height: 844, dpr: 2}],
  ['Phone rule is half a pixel', 'theme-light is-mobile is-phone', '<div id=t></div>', '--hr-thickness', '.5px', undefined, {width: 390, height: 844, dpr: 2}],
  ['Phone raised pill ring is half a pixel', 'theme-light is-mobile is-phone', '<div id=t></div>', '--raised-shadow', '0 0 0 .5px rgb(0 0 0 / 0.08), 0 2px 8px rgb(0 0 0 / 0.06)', undefined, {width: 390, height: 844, dpr: 2}],
  ['Phone menu shadow ring is half a pixel', 'theme-light is-mobile is-phone', '<div id=t></div>', '--still-float-shadow', '0 0 0 .5px rgb(0 0 0 / 0.05), 0 2px 4px rgb(0 0 0 / 0.05), 0 12px 24px rgb(0 0 0 / 0.08)', undefined, {width: 390, height: 844, dpr: 2}],
  ['Phone menu dividers are half a pixel', 'theme-light is-mobile is-phone', '<div id=t></div>', '--menu-divider-width', '.5px', undefined, {width: 390, height: 844, dpr: 2}],
  ['Phone outline guides are half a pixel', 'theme-light is-mobile is-phone still-outline-guides', W('<div class="workspace-leaf-content" data-type="outline"><div id=t></div></div>'), '--nav-indentation-guide-width', '.5px', undefined, {width: 390, height: 844, dpr: 2}],
  ['Dark phone lit edge is half a pixel', 'theme-dark is-mobile is-phone', '<div id=t></div>', '--still-float-shadow', 'inset 0 .5px 0 rgb(255 255 255 / 0.06), 0 0 0 .5px rgb(255 255 255 / 0.08), 0 10px 32px rgb(0 0 0 / 0.4)', undefined, {width: 390, height: 844, dpr: 2}],
  ['Desktop code block keeps a 1px hairline', 'theme-light', W('<div class="markdown-preview-view markdown-rendered"><div class="markdown-preview-sizer markdown-preview-section"><div><pre id=t><code>x</code></pre></div></div></div>'), 'border-top-width', '1px'],
  ['Status bar rests in faint ink', 'theme-light', W('') + '<div class="status-bar" id=t><div class="status-bar-item">12 words</div></div>', 'color', 'rgb(147, 147, 147)'],
  ['Status bar wakes to muted ink on focus', 'theme-light', W('') + '<div class="status-bar" id=t><div class="status-bar-item mod-clickable" tabindex=0 autofocus>12 words</div></div>', 'color', 'rgb(77, 77, 77)'],
  ['Status bar items read core status ink variable', 'theme-light', W('') + '<div class="status-bar"><div class="status-bar-item" id=t style="color:var(--status-bar-text-color)">12 words</div></div>', 'color', 'rgb(147, 147, 147)'],
  ['Quiet status pill keeps muted ink', 'theme-light still-quiet-status', W('') + '<div class="status-bar" id=t><div class="status-bar-item">12 words</div></div>', 'color', 'rgb(77, 77, 77)'],
  ['Pinned quiet status pill wakes to muted ink on focus', 'theme-light still-quiet-status still-status-always', W('') + '<div class="status-bar" id=t><div class="status-bar-item mod-clickable" tabindex=0 autofocus>12 words</div></div>', 'color', 'rgb(77, 77, 77)'],
  ['Pinned quiet status pill rests in faint ink', 'theme-light still-quiet-status still-status-always', W('') + '<div class="status-bar" id=t><div class="status-bar-item">12 words</div></div>', 'color', 'rgb(147, 147, 147)'],
  ['File extension tag rests in faint ink', 'theme-light', W('<div class="nav-file"><div class="tree-item-self nav-file-title"><div class="nav-file-tag" id=t>PDF</div></div></div>'), 'color', 'rgb(147, 147, 147)'],
  ['Active file extension tag uses muted ink', 'theme-light', W('<div class="nav-file"><div class="tree-item-self nav-file-title is-active"><div class="nav-file-tag" id=t>PDF</div></div></div>'), 'color', 'rgb(77, 77, 77)'],
  ['Editing line fades ** marks', 'theme-light', W('<div class="markdown-source-view cm-s-obsidian mod-cm6 is-live-preview"><div class="cm-editor cm-focused"><div class="cm-content"><div class="cm-line cm-active"><span class="cm-formatting cm-formatting-strong cm-strong" id=t>**</span><span class="cm-strong">b</span></div></div></div></div>'), 'color', 'rgb(147, 147, 147)'],
  ['Editing line fades inline code backticks', 'theme-light', W('<div class="markdown-source-view cm-s-obsidian mod-cm6 is-live-preview"><div class="cm-editor cm-focused"><div class="cm-content"><div class="cm-line cm-active"><span class="cm-formatting cm-formatting-code cm-inline-code" id=t>`</span><span class="cm-inline-code">x</span></div></div></div></div>'), 'color', 'rgb(147, 147, 147)'],
  // == sits on the highlight wash, where faint ink nearly vanishes.
  ['Editing line fades == marks to half text ink', 'theme-light', W('<div class="markdown-source-view cm-s-obsidian mod-cm6 is-live-preview"><div class="cm-editor cm-focused"><div class="cm-content"><div class="cm-line cm-active"><span class="cm-formatting cm-formatting-highlight cm-highlight" id=t>==</span><span class="cm-highlight">h</span></div></div></div></div>').replace('</div></div></div></div>', '</div></div></div></div><span id=u style="color:color-mix(in srgb, var(--text-normal) 50%, transparent)"></span>'), 'color', 'same'],
  ['Dark editing line fades == marks to half text ink', 'theme-dark', W('<div class="markdown-source-view cm-s-obsidian mod-cm6 is-live-preview"><div class="cm-editor cm-focused"><div class="cm-content"><div class="cm-line cm-active"><span class="cm-formatting cm-formatting-highlight cm-highlight" id=t>==</span><span class="cm-highlight">h</span></div></div></div></div>').replace('</div></div></div></div>', '</div></div></div></div><span id=u style="color:color-mix(in srgb, var(--text-normal) 50%, transparent)"></span>'), 'color', 'same'],
  // Core hides == by other means, so a hidden-token == is left to core's ink.
  ['Hidden == marks keep core ink', 'theme-light', W('<div class="markdown-source-view cm-s-obsidian mod-cm6 is-live-preview"><div class="cm-editor cm-focused"><div class="cm-content"><div class="cm-line cm-active"><span class="cm-formatting cm-formatting-highlight cm-highlight" id=t>==</span><span class="cm-highlight">h</span></div></div></div></div>').replace('cm-highlight" id=t', 'cm-highlight hmd-hidden-token" id=t').replace('cm-line cm-active', 'cm-line'), 'color', 'rgb(35, 35, 36)'],
  ['Dark editing line fades ** marks', 'theme-dark', W('<div class="markdown-source-view cm-s-obsidian mod-cm6 is-live-preview"><div class="cm-editor cm-focused"><div class="cm-content"><div class="cm-line cm-active"><span class="cm-formatting cm-formatting-strong cm-strong" id=t>**</span></div></div></div></div>'), 'color', 'rgb(122, 122, 122)'],
  ['Hidden ** marks stay transparent', 'theme-light', W('<div class="markdown-source-view cm-s-obsidian mod-cm6 is-live-preview"><div class="cm-editor cm-focused"><div class="cm-content"><div class="cm-line"><span class="cm-formatting cm-formatting-strong cm-strong hmd-hidden-token" id=t>**</span></div></div></div></div>'), 'color', 'rgba(0, 0, 0, 0)'],
  ['Inactive quote marker stays transparent', 'theme-light', W('<div class="markdown-source-view cm-s-obsidian mod-cm6 is-live-preview"><div class="cm-editor cm-focused"><div class="cm-content"><div class="cm-line HyperMD-quote hmd-inactive-line"><span class="cm-formatting cm-formatting-quote cm-quote" id=t>&gt; </span></div></div></div></div>'), 'color', 'rgba(0, 0, 0, 0)'],
  ['Tablet pinned drawer has its edge', 'theme-light is-mobile is-tablet', W('<div class="workspace-drawer mod-primary is-pinned" id=t></div>'), 'border-inline-end-width', '1px'],
  ['Print drops the window texture', 'theme-light still-backdrop-frame', '<div class="print"></div>', 'content', 'none', 'body::before'],
  ['Canvas tool buttons show the group tone', 'theme-dark', W('<div class="canvas-control-group"><div class="canvas-control-item" id=t></div></div>'), 'background-color', 'rgba(0, 0, 0, 0)'],
  ['Phone Bases sheet keeps core ground', 'theme-dark is-phone is-mobile', '<div class="menu bases-toolbar-menu mod-sheet" id=t><div class="menu-scroll"></div></div><div class="menu mod-sheet" id=u></div>', 'background-color', 'differs'],
  ['Phone Bases sheet grabber stays in flow', 'theme-light is-phone is-mobile', '<div class="menu bases-toolbar-menu mod-sheet"><div class="menu-grabber" id=t></div></div>', 'position', 'relative'],
  ['Push drawers: 1.15 note keeps core layer', 'theme-light is-phone is-mobile still-push-drawers', W('<div class="workspace-split mod-root is-sliding-sidebar" id=t style="transform:translateX(300px)"></div>'), 'z-index', '31'],
  ['Graphite ink: tags carry no accent hue', 'theme-light still-graphite', W('<div class="markdown-rendered"><a class="tag" id=t>#x</a></div>'), 'background-color', 'neutral'],
  ['Graphite ink: Canvas active tool is ink', 'theme-light still-graphite', W('<div class="canvas-control-group"><div class="canvas-control-item is-active" id=t></div></div>'), 'background-color', 'neutral'],
  ['Suggestion icons stay square', 'theme-light', W('<div class="suggestion-item"><div class="suggestion-flair-left"><img id=t></div></div>'), 'border-top-left-radius', '0px'],
  ['Kanban cards use the content radius', 'theme-light', W('<div class="bases-kanban-card" id=t></div>'), 'border-top-left-radius', '10px'],
  ['Folded card callout is even', 'theme-light still-card-callouts', W('<div class="callout is-collapsed"><div class="callout-title" id=t></div></div>'), 'padding-bottom', '12px'],
  ['CJK code blocks keep exact spacing', 'theme-light still-cjk', W('<div class="markdown-rendered"><pre><code id=t>「a」</code></pre></div>'), 'text-spacing-trim', 'space-all'],
  ['Paragraphs avoid a lone last word by default', 'theme-light', W('<div class="markdown-rendered"><p id=t>text</p></div>'), 'text-wrap-style', 'pretty'],
  ['List items avoid a lone last word by default', 'theme-light', W('<div class="markdown-rendered"><ul><li id=t>text</li></ul></div>'), 'text-wrap-style', 'pretty'],
  ['Paragraphs on iOS keep normal wrapping', 'theme-light is-mobile is-ios is-phone', W('<div class="markdown-rendered"><p id=t>text</p></div>'), 'text-wrap-style', 'auto'],
  ['Phones break long inline code in paragraphs', 'theme-light is-mobile is-phone', W('<div class="markdown-rendered"><p><code id=t>a/b</code></p></div>'), 'word-break', 'break-all'],
  ['Phones break long inline code in list items', 'theme-light is-mobile is-phone', W('<div class="markdown-rendered"><ul><li><code id=t>a/b</code></li></ul></div>'), 'word-break', 'break-all'],
  ['Phones keep inline code whole in tables', 'theme-light is-mobile is-phone', W('<div class="markdown-rendered"><table><tbody><tr><td><code id=t>a/b</code></td></tr></tbody></table></div>'), 'word-break', 'normal'],
  ['Phones keep code blocks unbroken in lists', 'theme-light is-mobile is-phone', W('<div class="markdown-rendered"><ul><li><pre><code id=t>a/b</code></pre></li></ul></div>'), 'word-break', 'normal'],
  ['Desktop keeps inline code whole', 'theme-light', W('<div class="markdown-rendered"><p><code id=t>a/b</code></p></div>'), 'word-break', 'normal'],
  ['A no-cjk note keeps normal wrapping', 'theme-light', W('<div class="markdown-rendered no-cjk"><p id=t>text</p></div>'), 'text-wrap-style', 'auto'],
  ['Table cells keep normal wrapping by default', 'theme-light', W('<div class="markdown-rendered"><table><tbody><tr><td id=t>cell</td></tr></tbody></table></div>'), 'text-wrap-style', 'auto'],
  ['Code in a paragraph keeps normal wrapping', 'theme-light', W('<div class="markdown-rendered"><p><code id=t>x</code></p></div>'), 'text-wrap-style', 'auto'],
  ['CJK table cells skip pretty wrapping', 'theme-light still-cjk', W('<div class="markdown-rendered"><table><tbody><tr><td id=t>cell</td></tr></tbody></table></div>'), 'text-wrap-style', 'auto'],
  ['First-line indent skips YAML frontmatter', 'theme-light still-indent', W('<div class="markdown-source-view mod-cm6 is-live-preview"><div class="cm-content"><div class="cm-line" id=t><span class="cm-hmd-frontmatter">---</span></div></div></div>'), 'text-indent', '0px'],
  ['First paragraph after YAML still indents', 'theme-light still-indent', W('<div class="markdown-source-view mod-cm6 is-live-preview" style="font-size:16px"><div class="cm-content"><div class="cm-line"><span class="cm-hmd-frontmatter">---</span></div><div class="cm-line" id=t>Body</div></div></div>'), 'text-indent', '32px'],
  ['Paragraph after a setext heading still indents', 'theme-light still-indent', W('<div class="markdown-source-view mod-cm6 is-live-preview" style="font-size:16px"><div class="cm-content"><div class="cm-line">Title</div><div class="cm-line HyperMD-header-line HyperMD-header-line-2">---</div><div class="cm-line" id=t>Body</div></div></div>'), 'text-indent', '32px'],
  ['Justify skips math blocks', 'theme-light still-justify', W('<div class="markdown-source-view mod-cm6 is-live-preview"><div class="cm-content"><div class="cm-line HyperMD-math" id=t>$$x$$</div></div></div>'), 'text-align', 'start'],
  ['Mobile tree items drop hover transition', 'theme-light is-mobile is-ios is-phone', W('<div class="tree-item-self" id=t>Note</div>'), 'transition-property', 'none'],
  ['Mobile properties skip desktop -8px shift', 'theme-light is-mobile is-phone', W('<div class="mod-root"><div class="markdown-preview-view"><div class="metadata-container"><div class="metadata-content" id=t></div></div></div></div>'), 'margin-left', '0px'],
  ['Mobile quiet properties drops core card fill', 'theme-light is-mobile is-phone still-quiet-properties', W('<div class="mod-root"><div class="markdown-preview-view"><div class="metadata-container"><div class="metadata-content" id=t></div></div></div></div>'), 'background-color', 'rgba(0, 0, 0, 0)'],
  ['Mobile quiet properties resets core card transform', 'theme-light is-mobile is-phone still-quiet-properties', W('<div class="mod-root"><div class="markdown-preview-view"><div class="metadata-container"><div class="metadata-content" id=t></div></div></div></div>'), 'transform', 'none'],
  ['Mobile tables keep desktop content radius', 'theme-light is-mobile is-phone', W('<div class="markdown-rendered"><table id=t><tbody><tr><td>a</td></tr></tbody></table></div>'), 'border-top-left-radius', '10px'],
  ['Mobile tab switcher avoids oversized radius', 'theme-light is-mobile is-phone', '<div class="mobile-tab-switcher"><div class="mobile-tab"><div class="mobile-tab-preview" id=t></div></div></div>', 'border-top-left-radius', '22.5px'],
  ['Phone prompt capsule drops desktop bottom border', 'theme-light is-mobile is-phone', '<div class="prompt"><div class="prompt-input-container" id=t><input type="text" class="prompt-input"></div></div>', 'border-bottom-width', '0px'],
  ['Phone prompt input uses lifted sheet card ground', 'theme-light is-mobile is-phone', '<div class="prompt"><div class="prompt-input-container"><input type="text" class="prompt-input" id=t></div></div>', 'background-color', 'rgb(250, 250, 250)'],
  ['Mobile wide table uses 24px drag-handle gutter', 'theme-light is-mobile is-tablet still-table-auto', W('<div class="markdown-source-view mod-cm6 is-readable-line-width" style="width:600px"><div class="cm-content"><div class="cm-table-widget" id=t><div class="table-wrapper"><table><tr><td>a</td></tr></table></div></div></div></div>'), 'width', '600px'],
  ['Sliding settings sub-page is opaque', 'theme-light is-frameless is-hidden-frameless is-popout-modal', '<div class="modal mod-settings"><div class="setting-page vertical-tab-content is-sliding" id=t></div></div>', 'background-color', 'rgb(230, 226, 223)'],
  ['Sliding settings sub-page covers the titlebar strip', 'theme-light is-frameless is-hidden-frameless is-popout-modal', '<div class="modal mod-settings"><div class="setting-page vertical-tab-content is-sliding" id=t></div></div>', 'box-shadow', 'rgb(230, 226, 223) 0px -40px 0px 0px'],
  ['Sliding settings sub-page has one titlebar offset', 'theme-light is-frameless is-hidden-frameless is-popout-modal', '<div class="modal mod-settings"><div class="setting-page vertical-tab-content is-sliding" id=t style="position:absolute;top:0px"></div></div>', 'margin-top', '0px'],
  ['Settled settings sub-page keeps the shared ground', 'theme-light is-frameless is-hidden-frameless is-popout-modal', '<div class="modal mod-settings"><div class="setting-page vertical-tab-content" id=t></div></div>', 'background-color', 'rgba(0, 0, 0, 0)'],
  ['Settings tones, light: sidebar', 'theme-light is-popout-modal', '<div class="modal mod-settings mod-sidebar-layout"><div class="vertical-tab-header" id=t></div></div>', 'background-color', 'rgb(217, 215, 211)'],
  ['Settings tones, light: page', 'theme-light is-popout-modal', '<div class="modal mod-settings mod-sidebar-layout" id=t></div>', 'background-color', 'rgb(230, 226, 223)'],
  ['Settings tones, light: cards', 'theme-light is-popout-modal', '<div class="modal mod-settings mod-sidebar-layout"><div class="setting-group"><div class="setting-items" id=t></div></div></div>', 'background-color', 'rgb(233, 232, 226)'],
  ['Settings tones, dark: sidebar', 'theme-dark is-popout-modal', '<div class="modal mod-settings mod-sidebar-layout"><div class="vertical-tab-header" id=t></div></div>', 'background-color', 'rgb(38, 37, 35)'],
  ['Settings tones, dark: page', 'theme-dark is-popout-modal', '<div class="modal mod-settings mod-sidebar-layout" id=t></div>', 'background-color', 'rgb(44, 43, 41)'],
  ['Settings tones, dark: cards', 'theme-dark is-popout-modal', '<div class="modal mod-settings mod-sidebar-layout"><div class="setting-group"><div class="setting-items" id=t></div></div></div>', 'background-color', 'rgb(54, 53, 50)'],
  ['Settings tones, light: plugin card on background-secondary', 'theme-light is-popout-modal', '<div class="modal mod-settings mod-sidebar-layout"><div class="vertical-tab-content"><div id=t style="background:var(--background-secondary)"></div></div></div>', 'background-color', 'rgb(233, 232, 226)'],
  ['Settings tones, light: plugin card on background-primary-alt', 'theme-light is-popout-modal', '<div class="modal mod-settings mod-sidebar-layout"><div class="vertical-tab-content"><div id=t style="background:var(--background-primary-alt)"></div></div></div>', 'background-color', 'rgb(233, 232, 226)'],
  ['Settings tones, dark: plugin card on background-secondary', 'theme-dark is-popout-modal', '<div class="modal mod-settings mod-sidebar-layout"><div class="vertical-tab-content"><div id=t style="background:var(--background-secondary)"></div></div></div>', 'background-color', 'rgb(54, 53, 50)'],
  ['Settings tones, dark: plugin card on background-primary-alt', 'theme-dark is-popout-modal', '<div class="modal mod-settings mod-sidebar-layout"><div class="vertical-tab-content"><div id=t style="background:var(--background-primary-alt)"></div></div></div>', 'background-color', 'rgb(54, 53, 50)'],
  ['Settings tones leave presets alone', 'theme-light is-popout-modal still-preset-paper', '<div class="modal mod-settings mod-sidebar-layout"><div class="vertical-tab-header" id=t></div></div>', 'background-color', 'rgba(0, 0, 0, 0)'],
  ['OLED black mobile lifts settings cards', 'theme-dark is-mobile is-phone still-black-mobile', '<div class="modal mod-settings"><div class="setting-group"><div class="setting-items" id=t></div></div></div>', 'background-color', 'rgb(25, 25, 25)'],
  ['OLED black mobile frames tab preview cards', 'theme-dark is-mobile is-phone still-black-mobile', '<div class="mobile-tab-switcher"><div class="mobile-tab"><div class="mobile-tab-preview-empty" id=t></div></div></div>', 'box-shadow', 'rgba(255, 255, 255, 0.11) 0px 0px 0px 1px'],
  ['Full-screen drawers disables push-drawers rounding', 'theme-light is-mobile is-phone still-full-drawers still-push-drawers', W('<div class="workspace-split mod-root is-sliding-sidebar" id=t style="transform:translateX(300px)"></div>'), 'border-top-left-radius', '0px'],
  ['Full-screen phone drawers hold the note in place', 'theme-light is-mobile is-phone still-full-drawers', W('<div class="workspace-split mod-root is-sliding-sidebar" id=t style="transform:translateX(390px)"></div>'), 'transform', 'none'],
  ['Default phone drawers keep core slide', 'theme-light is-mobile is-phone', W('<div class="workspace-split mod-root is-sliding-sidebar" id=t style="transform:translateX(300px)"></div>'), 'transform', 'matrix(1, 0, 0, 1, 300, 0)'],
  ['Full-screen phone drawers blur the note', 'theme-light is-mobile is-phone still-full-drawers', W('<div class="workspace-split mod-root is-sliding-sidebar"><div class="workspace-drawer-backdrop"></div><div class="workspace-tabs" id=t></div></div>'), 'filter', 'blur(24px)'],
  ['Full-screen phone drawers lift the tab bar out', 'theme-light is-mobile is-phone is-floating-nav still-full-drawers', '<div class="mobile-navbar mod-raised is-sliding-sidebar" id=t><div class="mobile-navbar-actions"></div><div class="workspace-drawer-navbar-backdrop"></div></div>', 'opacity', '0'],
  ['Resting tab bar stays visible with full-screen drawers', 'theme-light is-mobile is-phone is-floating-nav still-full-drawers', '<div class="mobile-navbar mod-raised" id=t><div class="mobile-navbar-actions"></div></div>', 'opacity', '1'],
  ['Full-screen phone drawer veil stays sharp', 'theme-light is-mobile is-phone still-full-drawers', W('<div class="workspace-split mod-root is-sliding-sidebar"><div class="workspace-drawer-backdrop" id=t></div></div>'), 'filter', 'none'],
  ['Full-screen phone drawers leave a resting note sharp', 'theme-light is-mobile is-phone still-full-drawers', W('<div class="workspace-split mod-root"><div class="workspace-tabs" id=t></div></div>'), 'filter', 'none'],
  ['Default phone drawers leave the note sharp', 'theme-light is-mobile is-phone', W('<div class="workspace-split mod-root is-sliding-sidebar"><div class="workspace-tabs" id=t></div></div>'), 'filter', 'none'],
  ['Full-screen phone drawer rises above the note', 'theme-light is-mobile is-phone still-full-drawers', W('<div class="workspace-drawer mod-left" id=t></div>'), 'z-index', '32'],
  ['Full-screen phone drawer lets the veil show', 'theme-light is-mobile is-phone still-full-drawers', W('<div class="workspace-drawer mod-left"><div class="workspace-drawer-inner" id=t></div></div>'), 'background-color', 'rgba(0, 0, 0, 0)'],
  ['Full-screen phone drawer toolbar adds no second veil', 'theme-light is-mobile is-phone still-full-drawers', W('<div class="workspace-drawer mod-left"><div class="nav-buttons-container" id=t></div></div>'), 'background-color', 'rgba(0, 0, 0, 0)'],
  ['Full-screen phone drawer list fades without a patch', 'theme-light is-mobile is-phone is-floating-nav still-full-drawers', W('<div class="workspace-drawer mod-left"><div class="workspace-leaf-content"><div class="view-content" id=t></div></div></div>'), 'mask-image', 'linear-gradient(to top, rgba(0, 0, 0, 0), rgb(0, 0, 0) 48px)'],
  // 1.16 with Native interface on: the drawer is its own window, nothing to blur beneath it.
  ['Native sidebar window keeps a solid ground', 'theme-light is-mobile is-phone is-ios has-native-chrome is-popout-window is-sidebar-web-view still-full-drawers', W('<div class="workspace-drawer mod-left"></div>'), 'background-color', 'rgb(234, 234, 235)', 'body'],
  ['Full-screen phone drawer view list stays solid', 'theme-light is-mobile is-phone still-full-drawers', W('<div class="workspace-drawer mod-left"><div class="workspace-drawer-tab-options-list" id=t></div></div><div id=u style="background-color:var(--background-secondary)"></div>'), 'background-color', 'same'],
  ['Full-screen phone drawer content drifts in', 'theme-light is-mobile is-phone still-full-drawers', W('<div class="workspace-drawer mod-primary mod-left"><div class="workspace-drawer-inner" id=t></div></div>').replace('class="workspace"', 'class="workspace is-left-sidedock-open"'), 'animation-name', 'still-drawer-drift'],
  ['Tablet drawer keeps core layer', 'theme-light is-mobile is-tablet still-full-drawers', W('<div class="workspace-drawer mod-left" id=t></div>'), 'z-index', '30'],
  ['Light floating nav uses raised surface', 'theme-light is-mobile is-phone is-floating-nav', '<div class="mobile-navbar mod-raised" id=t></div>', 'background-color', 'rgb(255, 255, 255)'],
  ['Mobile keyboard toolbar follows preset surface', 'theme-light is-mobile is-phone still-preset-paper', '<div class="mobile-toolbar"><div class="mobile-toolbar-options-list" id=t></div></div>', 'background-color', 'rgb(242, 233, 205)'],
  ['Floating-nav drawer keeps normal toolbar unclipped', 'theme-light is-mobile is-phone is-floating-nav', W('<div class="workspace-drawer"><div class="nav-buttons-container" id=t><div class="nav-action-button"></div><div class="nav-action-button"></div><div class="nav-action-button"></div><div class="nav-action-button"></div></div></div>'), 'overflow-x', 'visible'],
  ['Floating-nav drawer scrolls crowded toolbar', 'theme-light is-mobile is-phone is-floating-nav', W('<div class="workspace-drawer"><div class="nav-buttons-container" id=t><div class="nav-action-button"></div><div class="nav-action-button"></div><div class="nav-action-button"></div><div class="nav-action-button"></div><div class="nav-action-button"></div><div class="nav-action-button"></div><div class="nav-action-button"></div></div></div>'), 'overflow-x', 'auto'],
  ['Phone code block tightens horizontal padding', 'theme-light is-mobile is-phone', W('<div class="markdown-rendered" style="font-size:16px"><pre id=t><code>x</code></pre></div>'), 'padding-left', '14.4px'],
  ['Tablet fine-pointer enables quiet view header', 'theme-light is-mobile is-tablet still-quiet-header', W('<div class="workspace-split mod-root"><div class="workspace-tabs"><div class="view-header"><div class="view-actions" id=t></div></div></div></div>'), 'opacity', '0'],
  ['Narrow tablet shrinks horizontal file margins', 'theme-light is-mobile is-tablet', W('<div id=t style="padding-left:var(--file-margins-x)"></div>'), 'padding-left', '16px', null, {width: 600, height: 900}],
  ['Wide tablet keeps 24px horizontal file margins', 'theme-light is-mobile is-tablet', W('<div id=t style="padding-left:var(--file-margins-x)"></div>'), 'padding-left', '24px', null, {width: 820, height: 1180}],
  ['macOS scrollbar thumb keeps the Still hairline', 'theme-light mod-macos', W('<div id=t></div>'), '--scrollbar-thumb-bg', 'rgb(0 0 0 / 0.12)'],
  ['macOS slider thumb keeps its hairline edge', 'theme-light mod-macos', W('<input type=range id=t>'), '--slider-thumb-border-width', '0.5px'],
  ['macOS slider thumb stays opaque while pressed', 'theme-light mod-macos', W('<input type=range id=t>'), '--slider-thumb-opacity-active', '1'],
  ['macOS tree rows keep the desktop radius', 'theme-light mod-macos', W('<div class="tree-item-self" id=t>a</div>'), 'border-top-left-radius', '10px'],
  ['Phone tree rows take the touch radius', 'theme-light is-mobile is-phone', W('<div class="tree-item-self" id=t>a</div>'), 'border-top-left-radius', '17.5px'],
  ['macOS menus share the control corner curve', 'theme-light mod-macos', W('<div class="menu" id=t></div><button id=u>b</button>'), 'corner-shape', 'same'],
  ['macOS search field keeps the control corner curve', 'theme-light mod-macos', W('<div class="search-input-container"><input type="search" id=t></div><button id=u>b</button>'), 'corner-shape', 'same'],
  ['Windows tabs share the control corner curve', 'theme-light mod-windows', W('<div class="workspace-tab-header-container"><div class="workspace-tab-header" id=t></div></div><input type="text" id=u>'), 'corner-shape', 'same'],
  ['Phone note header uses the 44px touch height', 'theme-light is-mobile is-phone', W('<div class="workspace-leaf-content"><div class="view-header"><div class="view-actions" id=t></div></div></div>'), 'height', '44px'],
  ['Tablet note header keeps 52px', 'theme-light is-mobile is-tablet', W('<div class="workspace-leaf-content"><div class="view-header" id=t></div></div>'), 'height', '52px'],
];

// Static perf & typography guards:
// - [class*=...] triggers WholeSubtreeInvalidation on every class mutation.
// - rem units drift in popout windows (15px root) and iOS Dynamic Type.
const uncommented = theme.replace(/\/\*[\s\S]*?\*\//g, '');
const hasClassSubstring = /\[class\*=/.test(uncommented);
const hasRemUnit = /\drem\b/.test(uncommented);
let fail = 0;
if (hasClassSubstring) {
  fail++;
  console.log('FAIL No [class*=] attribute substring selectors in theme.css');
} else {
  console.log('ok   No [class*=] attribute substring selectors in theme.css');
}
if (hasRemUnit) {
  fail++;
  console.log('FAIL No rem units in theme.css');
} else {
  console.log('ok   No rem units in theme.css');
}

const browser = await chromium.launch({executablePath: chrome});
const page = await browser.newPage();
// Core thins phone hairlines only on 2x screens (min-resolution: 2dppx).
const retina = await browser.newPage({deviceScaleFactor: 2});
for (const [name, cls, html, prop, want, target, viewport] of cases) {
  const pg = viewport?.dpr ? retina : page;
  await pg.setViewportSize(viewport ? {width: viewport.width, height: viewport.height} : {width: 1280, height: 720});
  await pg.emulateMedia({media: name.startsWith('Print') ? 'print' : 'screen'});
  await pg.setContent(`<!doctype html><html><head><style>${app}</style><style>${theme}</style></head><body class="${cls}">${html}</body></html>`);
  const got = await pg.evaluate(([prop, target, want]) => {
    // A case marks the element to focus; settle any transition it starts.
    const af = document.querySelector('[autofocus]');
    if (af) { af.focus(); document.getAnimations().forEach(a => a.finish()); }
    if (target === 'body') return getComputedStyle(document.body).getPropertyValue(prop);
    if (target === 'body::before') return getComputedStyle(document.body, '::before').getPropertyValue(prop);
    const a = getComputedStyle(document.getElementById('t')).getPropertyValue(prop);
    const u = document.getElementById('u');
    if (want === 'neutral') {
      // Graphite: any accent hue left over shows as unequal channels.
      const ok = a.match(/^oklch\(\S+ (\S+)/);
      if (ok) return parseFloat(ok[1]) < 0.02 ? 'neutral' : a;
      const c = document.createElement('canvas').getContext('2d');
      c.fillStyle = a; c.fillRect(0, 0, 1, 1);
      const [r, g, b, al] = c.getImageData(0, 0, 1, 1).data;
      return al === 0 || Math.max(r, g, b) - Math.min(r, g, b) <= 6 ? 'neutral' : a;
    }
    if (want === 'differs') return u && a !== getComputedStyle(u).getPropertyValue(prop) ? 'differs' : a;
    return u ? (a === getComputedStyle(u).getPropertyValue(prop) ? 'same' : a + ' vs ' + getComputedStyle(u).getPropertyValue(prop)) : a;
  }, [prop, target, want]);
  const ok = got === want;
  if (!ok) fail++;
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${name}${ok ? '' : `: want ${want}, got ${got}`}`);
}
// Peeking sidebars on macOS frameless windows: the collapsed sidebar's
// toggle stays in the page header under the panel. Resting on it keeps the
// panel open, the toggle stays on top and clickable, and the left panel's
// tabs start past it. Reduced motion drops the transitions so states settle.
const peekSide = side => `<div class="workspace-split mod-horizontal mod-sidedock mod-${side}-split is-sidedock-collapsed" id=${side}p style="width: 0px; display: none;"><div class="workspace-leaf-resize-handle"></div><div class="workspace-tabs mod-top mod-top-${side}-space"><div class="workspace-tab-header-container"><div class="workspace-tab-header-container-inner" id=${side}tabs><div class="workspace-tab-header">a</div><div class="workspace-tab-header">b</div></div></div><div class="workspace-tab-container"></div></div></div>`;
const peekHtml = `<div class="app-container" style="height: 100vh"><div class="workspace">${peekSide('left')}<div class="workspace-split mod-vertical mod-root"><div class="workspace-tabs mod-top mod-top-left-space mod-top-right-space"><div class="workspace-tab-header-container"><div class="sidebar-toggle-button mod-left mod-primary" id=lt><div class="clickable-icon" id=li>L</div></div><div class="workspace-tab-header-container-inner"></div><div class="sidebar-toggle-button mod-right mod-secondary" id=rt><div class="clickable-icon">R</div></div></div><div class="workspace-tab-container"></div></div></div>${peekSide('right')}</div></div>`;
const peekChecks = [];
await page.setViewportSize({width: 1280, height: 720});
await page.emulateMedia({media: 'screen', reducedMotion: 'reduce'});
await page.setContent(`<!doctype html><html><head><style>${app}</style><style>${theme}</style></head><body class="theme-light mod-macos is-hidden-frameless is-focused">${peekHtml}</body></html>`);
for (const side of ['left', 'right']) {
  const box = await page.locator(side === 'left' ? '#li' : '#rt .clickable-icon').boundingBox();
  const [x, y] = [box.x + box.width / 2, box.y + box.height / 2];
  // Open from the edge strip first: the toggle must win over the open panel.
  await page.mouse.move(side === 'left' ? 2 : 1278, 400);
  await page.waitForTimeout(350);
  const onTop = await page.evaluate(([id, x, y]) => !!document.elementFromPoint(x, y)?.closest(id), [side === 'left' ? '#lt' : '#rt', x, y]);
  const fromEdge = await page.evaluate(side => getComputedStyle(document.getElementById(side + 'p')).opacity, side);
  await page.mouse.move(x, y);
  await page.waitForTimeout(350);
  const onToggle = await page.evaluate(side => getComputedStyle(document.getElementById(side + 'p')).opacity, side);
  peekChecks.push([`macOS ${side} peek opens from the edge`, fromEdge === '1', fromEdge]);
  peekChecks.push([`macOS ${side} toggle sits above the open peek panel`, onTop, onTop]);
  peekChecks.push([`macOS ${side} toggle hover closes the panel instead of holding it`, onToggle === '0', onToggle]);
  await page.mouse.move(640, 600);
}
// The header toggle alone does not open a collapsed sidebar; it sits beside
// the window buttons, so passing them must not spill a panel over the page.
for (const side of ['left', 'right']) {
  const box = await page.locator(side === 'left' ? '#li' : '#rt .clickable-icon').boundingBox();
  await page.mouse.move(640, 600);
  await page.waitForTimeout(50);
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await page.waitForTimeout(500);
  const open = await page.evaluate(id => getComputedStyle(document.getElementById(id)).opacity, side + 'p');
  peekChecks.push([`macOS ${side} toggle hover alone keeps its sidebar closed`, open === '0', open]);
  await page.mouse.move(640, 600);
}
// Quiet tab bar buttons: a peeking panel shows the toggle that pins it.
await page.setContent(`<!doctype html><html><head><style>${app}</style><style>${theme}</style></head><body class="theme-light mod-macos is-hidden-frameless is-focused still-quiet-tab-actions">${peekHtml}</body></html>`);
for (const side of ['left', 'right']) {
  await page.mouse.move(640, 600);
  await page.waitForTimeout(50);
  const rest = await page.evaluate(id => getComputedStyle(document.getElementById(id)).opacity, side === 'left' ? 'lt' : 'rt');
  await page.mouse.move(side === 'left' ? 2 : 1278, 400);
  await page.waitForTimeout(350);
  const peek = await page.evaluate(id => getComputedStyle(document.getElementById(id)).opacity, side === 'left' ? 'lt' : 'rt');
  peekChecks.push([`Quiet ${side} toggle shows while its sidebar peeks`, rest === '0' && peek === '1', JSON.stringify({rest, peek})]);
}
// Auto-hide ribbon beside an open left sidebar: the tab content slides by
// transform, so the sidebar keeps its padding and width, the page does not
// move and the header row stays put.
await page.mouse.move(640, 600);
await page.setContent(`<!doctype html><html><head><style>${app}</style><style>${theme}</style></head><body class="theme-light mod-macos is-hidden-frameless is-focused show-ribbon still-peek-ribbon"><div class="app-container" style="height: 100vh"><div class="workspace"><div class="workspace-ribbon side-dock-ribbon mod-primary"><div class="side-dock-actions"><div class="clickable-icon side-dock-ribbon-action">A</div></div></div><div class="workspace-split mod-horizontal mod-sidedock mod-left-split" id=ls style="width: 300px;"><div class="workspace-leaf-resize-handle"></div><div class="workspace-sidedock-vault-profile"><div class="workspace-drawer-vault-switcher" id=vn>Vault</div></div><div class="workspace-tabs mod-top mod-top-left-space"><div class="workspace-tab-header-container"><div class="workspace-tab-header-container-inner" id=lh><div class="workspace-tab-header">a</div></div></div><div class="workspace-tab-container" id=lc><div class="workspace-leaf"></div></div></div></div><div class="workspace-split mod-vertical mod-root" id=rs><div class="workspace-tabs mod-top mod-top-right-space"><div class="workspace-tab-header-container"></div><div class="workspace-tab-container"></div></div></div></div></div></body></html>`);
const ribbonGeo = () => page.evaluate(() => ({pad: getComputedStyle(document.getElementById('ls')).paddingLeft, root: Math.round(document.getElementById('rs').getBoundingClientRect().left), header: Math.round(document.getElementById('lh').getBoundingClientRect().left), content: Math.round(document.getElementById('lc').getBoundingClientRect().left), vault: Math.round(document.getElementById('vn').getBoundingClientRect().left)}));
// Past the 50ms the ribbon has no box after its option class appears.
await page.waitForTimeout(150);
const atRest = await ribbonGeo();
await page.mouse.move(2, 400);
await page.waitForTimeout(50);
const revealed = await ribbonGeo();
peekChecks.push(['Auto-hide ribbon slides the open sidebar content', revealed.content - atRest.content >= 30, JSON.stringify({atRest, revealed})]);
peekChecks.push(['Auto-hide ribbon keeps the sidebar padding, page and header still', revealed.pad === '0px' && revealed.root === atRest.root && revealed.header === atRest.header, JSON.stringify({atRest, revealed})]);
peekChecks.push(['Auto-hide ribbon slides the vault name with the content', revealed.vault - atRest.vault === revealed.content - atRest.content, JSON.stringify({atRest, revealed})]);
// A single note tab centers on the page in every macOS sidebar state:
// window-control gap, left toggle and auto-hide ribbon on one side, new tab,
// tab list and the floating right toggle's slot on the other.
const tabIcon = '<div class="clickable-icon"><svg class="svg-icon"></svg></div>';
const tabHeader = (cls, leftToggle, rightToggle) => `<div class="workspace-tabs mod-top mod-active ${cls}"><div class="workspace-tab-header-container">${leftToggle ? `<div class="sidebar-toggle-button mod-primary mod-left">${tabIcon}</div>` : ''}<div class="workspace-tab-header-container-inner"><div class="workspace-tab-header tappable mod-active is-active" id=tab><div class="workspace-tab-header-inner"><div class="workspace-tab-header-inner-title">Note</div></div></div></div><div class="workspace-tab-header-new-tab"><span class="clickable-icon"><svg class="svg-icon"></svg></span></div><div class="workspace-tab-header-spacer"></div><div class="workspace-tab-header-tab-list"><span class="clickable-icon"><svg class="svg-icon"></svg></span></div>${rightToggle ? `<div class="sidebar-toggle-button mod-right mod-secondary">${tabIcon}</div>` : ''}</div><div class="workspace-tab-container"></div></div>`;
const tabSide = (which, collapsed) => `<div class="workspace-split mod-horizontal mod-sidedock mod-${which}-split${collapsed ? ' is-sidedock-collapsed' : ''}" style="${collapsed ? 'width: 0px; display: none;' : 'width: 260px;'}">${tabHeader(collapsed ? '' : `mod-top-${which}-space`, false, false).replace(' id=tab', '')}</div>`;
const offsets = {};
for (const ribbon of ['static', 'peek']) for (const lc of [false, true]) for (const rc of [false, true]) {
  const cls = `theme-light mod-macos is-frameless is-hidden-frameless is-focused show-ribbon${ribbon === 'peek' ? ' still-peek-ribbon' : ''}`;
  const ws = `<div class="workspace-ribbon side-dock-ribbon mod-primary${lc ? ' is-collapsed' : ''}"></div>${tabSide('left', lc)}<div class="workspace-split mod-vertical mod-root" id=rs>${tabHeader([lc ? 'mod-top-left-space' : '', rc ? 'mod-top-right-space' : ''].join(' '), lc, rc)}</div>${tabSide('right', rc)}`;
  await page.setContent(`<!doctype html><html><head><style>${app}</style><style>${theme}</style></head><body class="${cls}"><div class="app-container" style="height: 100vh"><div class="workspace">${ws}</div></div></body></html>`);
  offsets[`${ribbon} L:${lc ? 'closed' : 'open'} R:${rc ? 'closed' : 'open'}`] = await page.evaluate(() => { const t = document.getElementById('tab').getBoundingClientRect(), r = document.getElementById('rs').getBoundingClientRect(); return Math.round((t.left + t.right) / 2 - (r.left + r.right) / 2); });
}
peekChecks.push(['macOS single tab centers on the page in every sidebar state', Object.values(offsets).every(v => Math.abs(v) <= 1), JSON.stringify(offsets)]);
// Sidebar toggles while core animates a sidebar (user report on 0.23.9): the
// header padding must not ease behind core's 140ms slide (the tabs and the
// left toggle sprang back), the page header's right toggle must not show as
// a cut-off second icon while core shrinks it, the left one hides while the
// sidebar collapses, and resting on the left toggle never reveals the
// auto-hide ribbon.
await page.mouse.move(640, 600);
await page.emulateMedia({media: 'screen', reducedMotion: 'no-preference'});
const motionPage = (wsCls, leftCls, leftStyle) => page.setContent(`<!doctype html><html><head><style>${app}</style><style>${theme}</style></head><body class="theme-light mod-macos is-frameless is-hidden-frameless is-focused show-ribbon still-peek-ribbon"><div class="app-container" style="height: 100vh"><div class="workspace${wsCls}"><div class="workspace-ribbon side-dock-ribbon mod-primary is-collapsed" id=rb><div class="side-dock-actions"><div class="clickable-icon side-dock-ribbon-action">A</div></div></div><div class="workspace-split mod-horizontal mod-sidedock mod-left-split ${leftCls}" style="${leftStyle}"></div><div class="workspace-split mod-vertical mod-root">${tabHeader('mod-top-left-space mod-top-right-space', true, true)}</div></div></div></body></html>`);
const toggleStyle = side => page.evaluate(side => { const b = document.querySelector(`.mod-root .sidebar-toggle-button.mod-${side}`), c = getComputedStyle(b); return {opacity: c.opacity, visibility: c.visibility, headerTransition: (h => h.transitionProperty.split(', ').filter((prop, i) => parseFloat(h.transitionDuration.split(', ')[i % h.transitionDuration.split(', ').length]) > 0).join(', '))(getComputedStyle(b.parentElement))}; }, side);
await motionPage('', 'is-sidedock-collapsed', 'width: 0px; display: none;');
const parked = await toggleStyle('left');
const leftBox = await page.locator('.mod-root .sidebar-toggle-button.mod-left .clickable-icon').boundingBox();
await page.mouse.move(leftBox.x + leftBox.width / 2, leftBox.y + leftBox.height / 2);
await page.waitForTimeout(800);
const ribbonOnToggle = await page.evaluate(() => getComputedStyle(document.getElementById('rb')).opacity);
await page.mouse.move(640, 600);
peekChecks.push(['Header padding does not animate when a sidebar opens or closes', !/padding|^all$/.test(parked.headerTransition), parked.headerTransition]);
peekChecks.push(['Left toggle hover alone keeps the auto-hide ribbon parked', ribbonOnToggle === '0', ribbonOnToggle]);
await motionPage('', 'is-sidedock-collapsed', 'width: 120px; overflow: hidden;');
const collapsing = await toggleStyle('left');
await motionPage(' is-right-sidedock-open', 'is-sidedock-collapsed', 'width: 0px; display: none;');
const rightOpening = await toggleStyle('right');
peekChecks.push(['Left header toggle hides while its sidebar collapses, shows once parked', collapsing.opacity === '0' && parked.opacity === '1', JSON.stringify({collapsing: collapsing.opacity, parked: parked.opacity})]);
peekChecks.push(['Right header toggle hides once its sidebar opens', rightOpening.visibility === 'hidden' && parked.visibility === 'visible', JSON.stringify({opening: rightOpening.visibility, parked: parked.visibility})]);
// The auto-hide ribbon must be easy to hit when the window does not touch the
// screen edge, must not open for a pointer that only passes, must survive a
// short slip off the drawer, and must not launch an icon that is still parked.
// Pass a translucency snippet as the 4th argument to check it as well.
const easeSnippets = [['', '']];
if (process.argv[5]) easeSnippets.push(['snippet: ', readFileSync(process.argv[5], 'utf8')]);
// One page each, side by side: they only wait on hover delays.
await Promise.all(easeSnippets.map(async ([label, snippet]) => {
  const page = await (await browser.newContext({viewport: {width: 1280, height: 720}, reducedMotion: 'no-preference'})).newPage();
  const easePage = async collapsed => {
    await page.mouse.move(900, 600);
    await page.setContent(`<!doctype html><html><head><style>${app}</style><style>${theme}</style><style>${snippet}</style></head><body class="theme-light mod-macos is-frameless is-hidden-frameless is-focused show-ribbon still-peek-ribbon${snippet ? ' is-translucent' : ''}"><div class="app-container" style="height: 100vh"><div class="workspace"><div class="workspace-ribbon side-dock-ribbon mod-primary${collapsed ? ' is-collapsed' : ''}" id=rb><div class="side-dock-actions">${'<div class="clickable-icon side-dock-ribbon-action">A</div>'.repeat(12)}</div></div><div class="workspace-split mod-horizontal mod-sidedock mod-left-split${collapsed ? ' is-sidedock-collapsed' : ''}" id=sd style="${collapsed ? 'width: 0px; display: none;' : 'width: 300px;'}"><div class="workspace-tabs mod-top"><div class="workspace-tab-header-container"></div><div class="workspace-tab-container" id=tc></div></div></div><div class="workspace-split mod-vertical mod-root">${tabHeader('mod-top-left-space mod-top-right-space', collapsed, true)}</div></div></div></body></html>`);
    await page.waitForTimeout(150);
  };
  const out = () => page.evaluate(() => +getComputedStyle(document.getElementById('rb')).opacity > 0.9);
  const at = async (x, y, ms) => { await page.mouse.move(x, y); await page.waitForTimeout(ms); return out(); };
  const add = (name, ok, got) => peekChecks.push([`${label}Auto-hide ribbon ${name}`, ok, JSON.stringify(got)]);
  for (const collapsed of [true, false]) {
    const state = collapsed ? 'beside a collapsed sidebar' : 'beside an open sidebar', x = collapsed ? 14 : 10, away = 900;
    await easePage(collapsed);
    const passing = await at(x, 400, 40) || await at(away, 400, 500);
    add(`ignores a passing pointer ${state}`, !passing, passing);
    await easePage(collapsed);
    const opened = await at(x, 400, 500);
    add(`opens ${x}px from the edge ${state}`, opened, opened);
    // Two steps, so the hover change is seen before the pointer returns.
    const held = await at(away, 400, 120), back = await at(30, 400, 600);
    add(`survives a short slip ${state}`, held && back, {held, back});
    const icon = await page.evaluate(() => !!document.elementFromPoint(20, 200)?.closest('.side-dock-ribbon-action'));
    add(`takes clicks on its icons once out ${state}`, icon, icon);
    const closed = !await at(away, 400, 800);
    const content = await page.evaluate(() => getComputedStyle(document.getElementById('tc')).transform);
    add(`closes after the pause ${state}`, closed && /none|1, 0, 0, 1, 0, 0/.test(content), {closed, content});
    await easePage(collapsed);
    await page.mouse.move(3, 200);
    const early = await page.evaluate(() => !!document.elementFromPoint(3, 200)?.closest('.side-dock-ribbon-action'));
    add(`keeps parked icons inert ${state}`, !early, early);
  }
  // Clear of the view header: its back button starts about 10px in.
  await easePage(true);
  const header = await at(12, 60, 500);
  add('stays parked over the view header buttons', !header, header);
  // Collapsing with the pointer resting on the sidebar must not reopen it.
  await easePage(false);
  await page.mouse.move(150, 400);
  await page.waitForTimeout(50);
  await page.evaluate(() => { const s = document.getElementById('sd'); s.classList.add('is-sidedock-collapsed'); document.getElementById('rb').classList.add('is-collapsed'); s.style.width = '200px'; });
  await page.waitForTimeout(60);
  await page.evaluate(() => { document.getElementById('sd').style.cssText = 'width: 0px; display: none;'; });
  await page.mouse.move(151, 401);
  const reopened = await at(150, 400, 600);
  add('collapsing under the pointer does not reopen the sidebar', !reopened, reopened);
  // Both sidebars without the auto-hide ribbon. The view header's buttons
  // start about 9px in; Windows and Linux keep the right scrollbar free.
  for (const [side, extra] of [['left', ''], ['right', ''], ['right', ' styled-scrollbars']]) {
    const X = d => side === 'left' ? d : 1280 - d, thin = !!extra;
    const sidePage = async () => {
      await page.mouse.move(640, 600);
      await page.setContent(`<!doctype html><html><head><style>${app}</style><style>${theme}</style><style>${snippet}</style></head><body class="theme-light mod-macos is-frameless is-hidden-frameless is-focused${extra}${snippet ? ' is-translucent' : ''}">${peekHtml}</body></html>`);
      await page.waitForTimeout(50);
    };
    const go = async (d, y, ms) => { await page.mouse.move(X(d), y); await page.waitForTimeout(ms); return page.evaluate(id => +getComputedStyle(document.getElementById(id)).opacity > 0.9, side + 'p'); };
    const put = (name, ok, got) => peekChecks.push([`${label}${side} sidebar peek${extra}: ${name}`, ok, JSON.stringify(got)]);
    await sidePage();
    const passed = await go(5, 400, 40) || await go(600, 400, 400);
    put('ignores a passing pointer', !passed, passed);
    const wide = await go(14, 400, 500);
    put(thin ? 'leaves the scrollbar free' : 'opens 14px from the edge', wide === !thin, wide);
    await sidePage();
    const button = await go(12, 60, 400), edge = await go(3, 60, 500);
    put('header row opens at the edge only', !button && edge, {button, edge});
    const slip = await go(600, 400, 120), again = await go(100, 400, 500), gone = !await go(600, 400, 700);
    put('survives a short slip, then closes', slip && again && gone, {slip, again, gone});
  }
}));
// Headings sit nearer the text they introduce than the text above. Margins
// collapse, so both the heading and the first block after it must give way.
for (const [label, wrap] of [['sections', (tag, html) => `<div class="el-${tag}">${html}</div>`], ['plain siblings', (tag, html) => html]]) {
  const body = [['p', '<p id=a>a</p>'], ['h2', '<h2 id=h dir=auto>Heading</h2>'], ['p', '<p id=b>b</p>'], ['p', '<p id=c>c</p>'], ['h3', '<h3 id=h3>H</h3>'], ['ul', '<ul id=l><li>x</li></ul>'], ['h3', '<h3 id=h4>H</h3>'], ['pre', '<pre id=k><code>x</code></pre>'], ['h2', '<h2 id=m>A</h2>'], ['h3', '<h3 id=n>B</h3>']].map(([t, h]) => wrap(t, h)).join('');
  await page.setContent(`<!doctype html><html><head><style>${app}</style><style>${theme}</style></head><body class="theme-light" style="--font-text-size: 16px"><div class="markdown-preview-view markdown-rendered">${body}</div></body></html>`);
  const g = await page.evaluate(() => {
    const r = id => document.getElementById(id).getBoundingClientRect(), gap = (x, y) => Math.round((r(y).top - r(x).bottom) * 10) / 10;
    return {above: gap('a', 'h'), below: gap('h', 'b'), between: gap('b', 'c'), list: gap('h3', 'l'), code: gap('h4', 'k'), headings: gap('m', 'n'), wrap: getComputedStyle(document.getElementById('h')).textWrapStyle};
  });
  peekChecks.push([`Heading spacing (${label}): 40 above, 12 below, other gaps unchanged`, g.above === 40 && g.below === 12 && g.list === 12 && g.between === 20 && g.code >= 20 && g.headings === 20, JSON.stringify(g)]);
  peekChecks.push([`Headings balance without the CJK option (${label})`, g.wrap === 'balance', g.wrap]);
}
// Note properties: names stay readable in every palette, and two columns only
// open when the text size leaves room for a whole date.
{
  const rows = [['负责人', 'x'], ['最后一次审核日期', '2026-12-28'], ['source', 'y'], ['status', 'z']].map(([k, v]) =>
    `<div class="metadata-property"><div class="metadata-property-key"><input class="metadata-property-key-input" value="${k}"></div><div class="metadata-property-value"><div class="metadata-input-longtext">${v}</div></div></div>`).join('');
  await page.setContent(`<!doctype html><html><head><style>${app}</style><style>${theme}</style></head><body><div class="mod-root" id=w><div class="markdown-preview-view markdown-rendered show-properties" style="padding:0"><div class="metadata-container"><div class="metadata-content"><div class="metadata-properties">${rows}</div></div></div></div></div></body></html>`);
  const presets = [...new Set([...theme.matchAll(/still-preset-(\w+)/g)].map(m => m[1]))].filter(p => !['off', 'accent', 'texture'].includes(p));
  const low = await page.evaluate(presets => {
    const ctx = Object.assign(document.createElement('canvas'), {width: 1, height: 1}).getContext('2d', {willReadFrequently: true});
    const lum = c => { ctx.fillStyle = c; ctx.fillRect(0, 0, 1, 1); const [r, g, b] = [...ctx.getImageData(0, 0, 1, 1).data].map(v => (v /= 255) <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
    const out = [];
    for (const mode of ['light', 'dark']) for (const p of ['', ...presets]) {
      document.body.className = `theme-${mode} still-quiet-properties ${p && 'still-preset-' + p}`;
      const ink = lum(getComputedStyle(document.querySelector('.metadata-property-key-input')).color);
      const probe = document.body.appendChild(document.createElement('i'));
      probe.style.color = 'var(--background-primary)';
      const page = lum(getComputedStyle(probe).color);
      probe.remove();
      const ratio = (Math.max(ink, page) + 0.05) / (Math.min(ink, page) + 0.05);
      if (!(ratio >= 4.5)) out.push(`${mode} ${p || 'default'} ${ratio.toFixed(2)}`);
    }
    return out;
  }, presets);
  peekChecks.push([`Quiet property names reach 4.5:1 (default + ${presets.length} presets)`, presets.length >= 9 && !low.length, low.join(', ')]);
  for (const [size, width, cols] of [[13, 500, 1], [13, 542, 2], [16, 519, 1], [16, 542, 2], [17, 700, 2], [20, 700, 2], [24, 542, 1], [24, 700, 1], [24, 800, 2]]) {
    const got = await page.evaluate(([size, width]) => {
      document.body.className = 'theme-light still-quiet-properties still-properties-columns';
      document.body.style.setProperty('--font-text-size', size + 'px');
      document.getElementById('w').style.width = width + 'px';
      const box = document.querySelector('.metadata-properties'), v = document.querySelectorAll('.metadata-input-longtext')[1];
      const cs = getComputedStyle(box);
      return {cols: cs.display === 'grid' ? cs.gridTemplateColumns.split(' ').length : 1, cut: v.scrollWidth > v.clientWidth};
    }, [size, width]);
    peekChecks.push([`Properties at ${size}px text, ${width}px wide: ${cols} column(s), date whole`, got.cols === cols && !got.cut, JSON.stringify(got)]);
  }
}
// Sticky table headers: stick to the note in both views, keep sideways
// scrolling, move nothing at rest, and step back while the table is edited.
{
  const table = `<table style="width:1400px"><thead><tr><th>A</th><th>B</th></tr></thead><tbody>${'<tr><td>1</td><td tabindex=0>2</td></tr>'.repeat(60)}</tbody></table>`;
  const tail = '<p id=after>x</p><div style="height:900px"></div>';
  const views = pane => ({
    reading: `<div class="workspace-leaf-content" data-type="markdown"><div class="view-content" style="height:${pane}px;flex:none"><div class="markdown-reading-view"><div class="markdown-preview-view markdown-rendered" id=s style="height:400px"><div class="markdown-preview-sizer markdown-preview-section"><div class="el-table" id=x>${table}</div>${tail}</div></div></div></div></div>`,
    editor: `<div class="workspace-leaf-content" data-type="markdown"><div class="view-content" style="height:${pane}px;flex:none"><div class="markdown-source-view cm-s-obsidian mod-cm6 is-live-preview"><div class="cm-editor"><div class="cm-scroller" id=s style="height:400px;overflow:auto"><div class="cm-sizer"><div class="cm-contentContainer"><div class="cm-content"><div class="cm-embed-block cm-table-widget markdown-rendered" id=x><div class="table-wrapper">${table}</div></div>${tail}</div></div></div></div></div></div></div></div>`,
  });
  for (const pane of [500, 322]) for (const [view, html] of Object.entries(views(pane))) for (const [cls, on] of pane < 400 ? [['', false]] : [['', true], ['still-table-plain', true], ['still-table-auto still-table-full', true], ['is-mobile is-phone', false]]) {
    await page.setContent(`<!doctype html><html><head><style>${app}</style><style>${theme}</style></head><body class="theme-light ${cls}">${html}</body></html>`);
    const g = await page.evaluate(async () => {
      const s = document.getElementById('s'), x = document.getElementById('x'), head = s.querySelector('thead'), th = head.querySelector('th');
      const top = () => Math.round(head.getBoundingClientRect().top - s.getBoundingClientRect().top), settle = () => new Promise(r => setTimeout(r, 120));
      const layout = () => [top(), document.getElementById('after').offsetTop, getComputedStyle(th).backgroundColor].join();
      const before = layout();
      document.body.classList.add('still-table-sticky');
      const still = before === layout();
      s.scrollTop = 600; x.scrollLeft = 80; await settle();
      const cs = getComputedStyle(th), out = {still, stuck: top() === 0, left: x.scrollLeft, solid: cs.backgroundColor === 'rgb(250, 250, 250)' && cs.borderTopLeftRadius === '0px'};
      s.querySelectorAll('td')[41].focus({preventScroll: true}); await settle();
      return {...out, editing: top() === 0};
    });
    const ok = g.still && g.left === 80 && g.stuck === on && (!on || g.solid && g.editing === (view === 'reading'));
    peekChecks.push([`Sticky table header, ${view} ${cls || 'default'}${on ? '' : pane < 400 ? ' (off in a short pane)' : ' (off on phones)'}`, ok, JSON.stringify(g)]);
  }
}
// Quiet toolbar and vault foot: a click before the control can be seen only
// wakes it; once shown, it works.
for (const [, extra] of easeSnippets) {
  await page.mouse.move(900, 300);
  await page.setContent(`<!doctype html><html><head><style>${app}</style><style>${theme}</style><style>${extra}</style></head><body class="theme-light still-quiet-nav still-hide-vault still-hide-vault-settings${extra ? ' is-translucent' : ''}">${W(`<div class="workspace-split mod-sidedock mod-left-split" style="width:300px;height:500px;position:relative"><div class="workspace-leaf-content"><div class="nav-header"><div class="nav-buttons-container">${'<div class="clickable-icon nav-action-button"><svg class="svg-icon" width="16" height="16"></svg></div>'.repeat(5)}</div></div></div><div class="workspace-sidedock-vault-profile"><div class="workspace-drawer-vault-switcher">Vault</div><div class="workspace-drawer-vault-actions"><div class="clickable-icon"></div><div class="clickable-icon">S</div></div></div></div>`)}</body></html>`);
  await page.evaluate(() => { window.hits = 0; document.querySelectorAll('.nav-action-button, .workspace-drawer-vault-switcher, .workspace-drawer-vault-actions .clickable-icon').forEach(e => e.addEventListener('click', () => window.hits++)); });
  for (const [name, sel] of [['toolbar dot', '.nav-action-button:nth-child(3)'], ['vault name', '.workspace-drawer-vault-switcher'], ['hidden Settings', '.workspace-drawer-vault-actions .clickable-icon:last-child']]) {
    await page.mouse.move(900, 300); await page.waitForTimeout(900);
    const p = await page.evaluate(sel => { window.hits = 0; const r = document.querySelector(sel).getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; }, sel);
    await page.mouse.click(...p); const early = await page.evaluate(() => window.hits);
    await page.waitForTimeout(500); await page.mouse.click(...p); const late = await page.evaluate(() => window.hits);
    peekChecks.push([`Quick click on the ${name} only wakes it${extra ? ', translucent' : ''}`, early === 0 && late === 1, JSON.stringify({early, late, p})]);
  }
}
// Style Settings removes and re-adds every option class when styles change.
// What the options hide must not flash back, and must still open on hover.
for (const [, extra] of easeSnippets) for (const open of [false, true]) {
  await page.mouse.move(900, 300);
  const opts = 'still-peek-ribbon still-hide-vault still-hide-vault-settings still-quiet-status';
  await page.setContent(`<!doctype html><html><head><style>${app}</style><style>${theme}</style><style>${extra}</style></head><body class="theme-light mod-macos is-frameless is-hidden-frameless is-focused show-ribbon ${opts}${extra ? ' is-translucent' : ''}"><div class="app-container" style="height: 100vh"><div class="workspace"><div class="workspace-ribbon side-dock-ribbon mod-primary${open ? '' : ' is-collapsed'}" id=rb><div class="side-dock-actions"><div class="clickable-icon side-dock-ribbon-action">A</div></div></div><div class="workspace-split mod-horizontal mod-sidedock mod-left-split${open ? '' : ' is-sidedock-collapsed'}" style="${open ? 'width: 300px;' : 'width: 0px; display: none;'}"><div class="workspace-tabs mod-top"><div class="workspace-tab-header-container"></div><div class="workspace-tab-container"></div></div><div class="workspace-sidedock-vault-profile"><div class="workspace-drawer-vault-switcher">Vault</div><div class="workspace-drawer-vault-actions"><div class="clickable-icon">?</div><div class="clickable-icon" id=set>S</div></div></div></div><div class="workspace-split mod-vertical mod-root"></div></div><div class="status-bar"><div class="status-bar-item">1 word</div></div></div></body></html>`);
  await page.waitForTimeout(700);
  const peak = await page.evaluate(async opts => {
    const parts = ['#rb', '.workspace-drawer-vault-switcher', '#set', '.status-bar'].map(q => document.querySelector(q));
    const seen = () => parts.map(e => { const cs = getComputedStyle(e); return e.checkVisibility({visibilityProperty: true}) ? +cs.opacity : 0; });
    const rest = seen(), max = [...rest];
    document.body.classList.remove(...opts.split(' ')); seen(); document.body.classList.add(...opts.split(' '));
    for (const t0 = performance.now(); performance.now() - t0 < 600;) { await new Promise(requestAnimationFrame); seen().forEach((v, i) => { max[i] = Math.max(max[i], v); }); }
    return {rest, max};
  }, opts);
  const same = peak.max.every((v, i) => v <= peak.rest[i] + 0.01);
  await page.mouse.move(3, 300); await page.waitForTimeout(700);
  const out = await page.evaluate(() => +getComputedStyle(document.getElementById('rb')).opacity);
  await page.mouse.move(900, 300); await page.waitForTimeout(100);
  const linger = await page.evaluate(() => +getComputedStyle(document.getElementById('rb')).opacity);
  await page.waitForTimeout(700);
  const gone = await page.evaluate(() => +getComputedStyle(document.getElementById('rb')).opacity);
  peekChecks.push([`Restyling keeps hidden parts hidden, sidebar ${open ? 'open' : 'collapsed'}${extra ? ', translucent' : ''}`, same && out === 1 && linger > 0.9 && gone === 0, JSON.stringify({...peak, out, linger, gone})]);
}
// Stacked tabs: the selected spine keeps its tint under the pointer, its bar
// sits beside the file icon whatever status icons come first, and a pane that
// slides over the spine (core keeps panes at least 300px wide) leaves the bar visible.
for (const rtl of [false, true]) for (const [, extra] of easeSnippets) for (const status of ['', 'linked', 'pinned']) {
  await page.mouse.move(900, 300);
  const pin = status === 'pinned', icon = '<svg class="svg-icon" viewBox="0 0 24 24"></svg>';
  await page.setContent(`<!doctype html><html><head><style>${app}</style><style>${theme}</style><style>${extra}</style></head><body class="theme-light mod-macos${rtl ? ' mod-rtl' : ''}${extra ? ' is-translucent' : ''}">${W(`<div class="workspace-split mod-vertical mod-root" style="flex:none;width:332px;height:500px"><div class="workspace-tabs mod-top mod-stacked"><div class="workspace-tab-header-container"></div><div class="workspace-tab-container" id=c><div class="workspace-tab-header tappable is-active mod-active" id=h style="left:0;right:0"><div class="workspace-tab-header-inner"><div class="workspace-tab-header-inner-icon" id=i>${icon}</div><div class="workspace-tab-header-inner-title">Note</div><div class="workspace-tab-header-status-container">${status ? `<div class="workspace-tab-header-status-icon mod-${status}">${icon}</div>` : ''}</div><div class="workspace-tab-header-inner-close-button"${pin ? ' style="display:none"' : ''}>${icon}</div></div></div><div class="workspace-leaf mod-active" style="left:40px;min-width:300px;max-width:300px"></div></div></div></div>`)}</body></html>`);
  const read = () => page.evaluate(() => {
    const h = document.getElementById('h'), box = e => e.getBoundingClientRect();
    const [host, cs] = [h.firstElementChild, document.getElementById('i')].map(e => [e, getComputedStyle(e, '::before')]).find(([, cs]) => cs.content !== 'none') ?? [];
    if (!host) return {bar: null};
    const c = document.getElementById('c'), r = box(host), i = box(document.getElementById('i'));
    c.scrollLeft = 1e4 * (getComputedStyle(c).direction === 'rtl' ? -1 : 1);
    const x = r.left + parseFloat(cs.left) + 1.5, y = r.top + parseFloat(cs.top) + parseFloat(cs.height) / 2;
    return {tint: getComputedStyle(h.firstElementChild).backgroundColor, off: Math.round(Math.abs(y - (i.top + i.bottom) / 2)), scrolled: Math.abs(c.scrollLeft), shown: h.contains(document.elementFromPoint(x, y))};
  });
  const rest = await read();
  await page.hover('#h .workspace-tab-header-inner-title'); await page.waitForTimeout(250);
  const over = await read();
  peekChecks.push([`Selected stacked spine${status ? `, ${status}` : ''}${rtl ? ', RTL' : ''}${extra ? ', translucent' : ''}`, rest.off <= 1 && rest.shown && (rtl || rest.scrolled === 8) && rest.tint !== 'rgba(0, 0, 0, 0)' && over.tint === rest.tint, JSON.stringify({rest, over})]);
}
// Split view: a stacked group turns gray only while another main group is in use.
for (const palette of ['theme-light', 'theme-dark']) for (const [, extra] of easeSnippets) {
  const group = id => `<div class="workspace-tabs mod-top mod-stacked" id=${id}><div class="workspace-tab-container"><div class="workspace-tab-header tappable is-active"><div class="workspace-tab-header-inner"><div class="workspace-tab-header-inner-icon"></div><div class="workspace-tab-header-inner-title">Note</div></div></div></div></div>`;
  await page.setContent(`<!doctype html><html><head><style>${app}</style><style>${theme}</style><style>${extra}</style></head><body class="${palette} mod-macos${extra ? ' is-translucent' : ''}">${W(`<div class="workspace-split mod-sidedock mod-left-split"><div class="workspace-tabs" id=side></div></div><div class="workspace-split mod-vertical mod-root">${group('a')}<div class="workspace-split mod-horizontal">${group('b')}</div></div>`)}</body></html>`);
  const got = await page.evaluate(() => {
    const look = id => { const q = s => document.querySelector(`#${id} ${s}`), icon = q('.workspace-tab-header-inner-icon'); return [getComputedStyle(q('.workspace-tab-header-inner')).backgroundColor, getComputedStyle(icon).color, getComputedStyle(icon, '::before').backgroundColor, getComputedStyle(q('.workspace-tab-header-inner-title')).fontWeight].join(' | '); };
    const out = {};
    for (const id of ['a', 'b', 'side']) { document.getElementById(id).classList.add('mod-active'); out[id] = [look('a'), look('b')]; document.getElementById(id).classList.remove('mod-active'); }
    return out;
  });
  const [on, off] = got.a, differ = on.split(' | ').map((v, i) => v !== off.split(' | ')[i]).join();
  peekChecks.push([`Split stacked groups, ${palette}${extra ? ', translucent' : ''}`, differ === 'true,true,true,false' && got.b.join() === [off, on].join() && got.side.join() === [on, on].join(), JSON.stringify(got)]);
}
// Stacked spines stay readable in every palette: 4.5 for titles at rest, 3 for
// the current note's icon and bar.
for (const palette of ['theme-light', 'theme-dark']) for (const [, extra] of easeSnippets) {
  const tab = c => `<div class="workspace-tab-header tappable ${c}"><div class="workspace-tab-header-inner"><div class="workspace-tab-header-inner-icon"></div><div class="workspace-tab-header-inner-title">Note</div></div></div>`;
  await page.setContent(`<!doctype html><html><head><style>${app}</style><style>${theme}</style><style>${extra}</style><style>*, *::before { transition: none !important }</style></head><body>${W(`<div class="workspace-split mod-vertical mod-root"><div class="workspace-tabs mod-top mod-stacked"><div class="workspace-tab-container">${tab('')}${tab('is-active')}</div></div></div>`)}</body></html>`);
  const presets = ['off', ...new Set([...theme.matchAll(/\.still-preset-([a-z]+)/g)].map(m => m[1]).filter(n => n !== 'off' && n !== 'accent'))];
  const low = await page.evaluate(([presets, base]) => {
    const ctx = document.createElement('canvas').getContext('2d', {willReadFrequently: true});
    const paint = (...layers) => { ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, 1, 1); for (const c of layers) { ctx.fillStyle = c; ctx.fillRect(0, 0, 1, 1); } return [...ctx.getImageData(0, 0, 1, 1).data].slice(0, 3); };
    const lum = c => { const [r, g, b] = c.map(v => (v /= 255) <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
    const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)]; return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
    const [rest, cur] = document.querySelectorAll('.workspace-tab-header'), q = (e, s, pseudo) => getComputedStyle(e.querySelector(s), pseudo), out = [];
    for (const preset of presets) for (const accent of ['', ' still-preset-accent']) {
      document.body.className = `${base} still-preset-${preset}${accent}`;
      const ground = getComputedStyle(rest).backgroundColor, on = [getComputedStyle(cur).backgroundColor, q(cur, '.workspace-tab-header-inner').backgroundColor], icon = '.workspace-tab-header-inner-icon';
      const got = {title: ratio(paint(ground, q(rest, '.workspace-tab-header-inner-title').color), paint(ground)), icon: ratio(paint(...on, q(cur, icon).color), paint(...on)), bar: ratio(paint(...on, q(cur, icon, '::before').backgroundColor), paint(...on))};
      for (const [part, value] of Object.entries(got)) if (value < (part === 'title' ? 4.5 : 3)) out.push(`${preset}${accent} ${part} ${value.toFixed(2)}`);
    }
    return out;
  }, [presets, `${palette} mod-macos still-backdrop-window${extra ? ' is-translucent' : ''}`]);
  peekChecks.push([`Stacked spine contrast, ${palette}${extra ? ', translucent' : ''}`, presets.length > 5 && low.length === 0, low.join('; ')]);
}
for (const [name, ok, got] of peekChecks) {
  if (!ok) fail++;
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${name}${ok ? '' : `: got ${got}`}`);
}
await browser.close();
const total = cases.length + 2 + peekChecks.length;
console.log(`${total - fail}/${total} passed`);
process.exit(fail ? 1 : 0);
