import {spawnSync} from 'node:child_process';
import {readFileSync, writeFileSync} from 'node:fs';
import {resolve} from 'node:path';

const [vault, reportPath, themePath] = process.argv.slice(2);
if (!vault || !reportPath) throw Error('Pass a vault name and report path');

async function probe(candidate, screenshot) {
 const previous = app.workspace.activeLeaf;
 const leaf = app.workspace.openPopoutLeaf({width: 780, height: 650});
 const pause = ms => new Promise(resolve => setTimeout(resolve, ms));
 const results = [];
 let debuggerHandle, attached = false;
 try {
  const view = app.viewRegistry.viewByType.markdown(leaf);
  await leaf.open(view);
  const doc = view.containerEl.doc, window = doc.defaultView;
  if (doc === document) throw Error('Reading contrast popout unavailable');
  let override;
  if (candidate) {
   override = doc.createElement('style');
   override.textContent = candidate;
  }
  function isolateTheme() {
   if (override && [...doc.styleSheets].at(-1)?.ownerNode !== override) doc.body.append(override);
   for (const sheet of doc.styleSheets) {
    if (sheet.href || sheet.ownerNode === override || sheet.ownerNode.textContent.startsWith('.ͼ')) continue;
    if (override || !sheet.ownerNode.textContent.includes('Still —')) sheet.disabled = true;
   }
   if (override) override.sheet.disabled = false;
  }
  const baseClasses = 'mod-macos is-popout-window still-flat-page still-backdrop-off still-graphite still-colored-headings';
  const text = '### Level three heading\n\n#### Level four heading\n\n##### Level five heading\n\nPlain text and [linked words](https://example.invalid) in one line.\n';
  const style = element => window.getComputedStyle(element);
  const canvas = doc.createElement('canvas');
  canvas.width = canvas.height = 1;
  const context = canvas.getContext('2d', {willReadFrequently: true});
  function luminance(color, ground) {
   context.clearRect(0, 0, 1, 1);
   for (const paint of ground ? [ground, color] : [color]) {
    context.fillStyle = paint;
    context.fillRect(0, 0, 1, 1);
   }
   const [red, green, blue] = context.getImageData(0, 0, 1, 1).data;
   const linear = channel => {
    const value = channel / 255;
    return value <= .04045 ? value / 12.92 : ((value + .055) / 1.055) ** 2.4;
   };
   return .2126 * linear(red) + .7152 * linear(green) + .0722 * linear(blue);
  }
  function contrast(ink, ground) {
   const foreground = luminance(ink, ground), background = luminance(ground);
   return (Math.max(foreground, background) + .05) / (Math.min(foreground, background) + .05);
  }
  function background(element) {
   for (let ancestor = element; ancestor; ancestor = ancestor.parentElement) {
    const color = style(ancestor).backgroundColor;
    if (color !== 'rgba(0, 0, 0, 0)' && color !== 'transparent') return color;
   }
   throw Error('No opaque note surface');
  }
  for (const reading of [true, false]) {
   await view.setMode(reading ? view.previewMode : view.editMode);
   view.setViewData(text, true);
   if (reading) view.previewMode.rerender(true);
   else view.editor.setCursor({line: 0, ch: 0});
   await pause(220);
   const root = reading ? view.previewMode.containerEl : view.editMode.editorEl;
   const link = root.querySelector(reading ? 'p a.external-link' : '.cm-link .cm-underline');
   const headings = [...root.querySelectorAll(reading ? 'h3,h4,h5' : '.HyperMD-header :is(.cm-header-3,.cm-header-4,.cm-header-5):not(.cm-formatting)')];
   if (!link || headings.length !== 3) throw Error('Contrast fixture did not render');
   for (const palette of ['light', 'dark']) {
    const grounds = new Set();
    for (const preset of ['off', 'paper', 'mist', 'sand', 'sage', 'graphite', 'night']) {
     const name = (reading ? 'Reading View' : 'Live Preview') + ' ' + palette + ' ' + preset;
     isolateTheme();
     doc.body.className = baseClasses + ' theme-' + palette + ' still-preset-' + preset;
     doc.body.removeAttribute('style');
     const line = style(link);
     const ground = background(link);
     grounds.add(ground);
     const cue = contrast(line.textDecorationColor, ground);
     const textColor = doc.body.appendChild(doc.createElement('span'));
     textColor.style.color = 'var(--text-normal)';
     const sameInk = line.color === style(textColor).color;
     textColor.remove();
     results.push({name: name + ' graphite link cue', pass: sameInk && line.textDecorationLine.includes('underline') && cue >= 3, contrast: cue, ground});
     const ratios = headings.map(heading => contrast(style(heading).color, background(heading)));
     results.push({
      name: name + ' H3–H5 contrast', pass: ratios.every(value => value >= 4.5), contrast: ratios,
      colors: headings.map(heading => style(heading).color)
     });
     if (reading && palette === 'light' && preset === 'sand') {
      const preview = doc.createElement('div');
      preview.style.cssText = 'position:fixed;inset:0;z-index:2147483647;background:var(--background-primary)';
      preview.append((root.querySelector('.markdown-rendered') || root).cloneNode(true));
      doc.body.append(preview);
      debuggerHandle = window.electronWindow.webContents.debugger;
      if (!debuggerHandle.isAttached()) {
       debuggerHandle.attach('1.3');
       attached = true;
      }
      const image = await Promise.race([
       debuggerHandle.sendCommand('Page.captureScreenshot', {format: 'png'}),
       pause(2000).then(() => null)
      ]);
      if (image) require('fs').writeFileSync(screenshot, Buffer.from(image.data, 'base64'));
      preview.remove();
     }
    }
    results.push({name: (reading ? 'Reading View' : 'Live Preview') + ' ' + palette + ' exercises all seven backgrounds', pass: grounds.size === 7, grounds: [...grounds]});
   }
  }
  isolateTheme();
  doc.body.style.setProperty('--still-h4-color', '#750070');
  const custom = view.editMode.editorEl.querySelector('.cm-header-4:not(.cm-formatting)');
  results.push({name: 'Custom heading color wins', pass: style(custom).color === 'rgb(117, 0, 112)'});
  return {vault: app.vault.getName(), results};
 } finally {
  if (attached && debuggerHandle?.isAttached()) debuggerHandle.detach();
  leaf.detach();
  if (previous) app.workspace.setActiveLeaf(previous, {focus: false});
 }
}

const candidate = themePath ? readFileSync(themePath, 'utf8') : null;
const screenshot = resolve(reportPath.replace(/(?:\.json)?$/, '.png'));
const code = `(${probe.toString()})(${JSON.stringify(candidate)},${JSON.stringify(screenshot)}).then(JSON.stringify)`;
const run = spawnSync('obsidian', ['vault=' + vault, 'eval', 'code=' + code], {encoding: 'utf8', timeout: 20000});
if (run.error) throw Error(run.error.message);
const report = JSON.parse(run.stdout.trim().replace(/^=> /, ''));
writeFileSync(reportPath, JSON.stringify(report, null, 2) + '\n');
const failures = report.results.filter(result => !result.pass);
console.log(`${report.results.length - failures.length}/${report.results.length} passed`);
for (const result of failures) console.log('FAIL ' + result.name + ': ' + JSON.stringify(result.contrast));
process.exitCode = failures.length ? 1 : 0;
