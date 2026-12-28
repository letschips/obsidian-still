import {spawnSync} from 'node:child_process';
import {readFileSync, writeFileSync} from 'node:fs';
import {resolve} from 'node:path';

const [vault, reportPath, themePath] = process.argv.slice(2);
if (!vault || !reportPath) throw Error('Pass a vault name and report path');

async function probe(candidate, screenshot) {
 const remote = require('electron').remote;
 const previous = app.workspace.activeLeaf;
 const ids = new Set(remote.BrowserWindow.getAllWindows().map(window => window.id));
 const leaf = app.workspace.openPopoutLeaf({width: 800, height: 440});
 const pause = ms => new Promise(resolve => setTimeout(resolve, ms));
 const results = [];
 let popup, debuggerHandle, attached = false;
 try {
  for (let attempt = 0; attempt < 50 && leaf.view.containerEl.ownerDocument === document; attempt++) await pause(50);
  const doc = leaf.view.containerEl.ownerDocument;
  if (doc === document) throw Error('Status bar popout unavailable');
  popup = remote.BrowserWindow.getAllWindows().find(window => !ids.has(window.id));
  debuggerHandle = popup.webContents.debugger;
  if (!debuggerHandle.isAttached()) {
   debuggerHandle.attach('1.3');
   attached = true;
  }
  for (const sheet of doc.styleSheets) {
   if (!sheet.href && (candidate || !sheet.ownerNode.textContent.includes('Still —'))) sheet.disabled = true;
  }
  if (candidate) {
   const style = doc.createElement('style');
   style.textContent = candidate;
   doc.head.append(style);
  }
  doc.body.className = 'theme-dark mod-macos still-quiet-status still-status-always';
  const bar = doc.createElement('div');
  bar.className = 'status-bar';
  bar.id = 'status-layout-probe';
  for (const [label, width] of [['Sync status', 82], ['Tasks due', 90], ['Note', 35], ['Current editing mode', 146], ['Tags', 55], ['Word count', 82]]) {
   const item = doc.createElement('div');
   item.className = 'status-bar-item mod-clickable';
   item.setAttribute('role', 'button');
   item.style.minWidth = width + 'px';
   item.textContent = label;
   bar.append(item);
  }
  doc.body.append(bar);
  const bounds = element => element.getBoundingClientRect();
  const measure = () => [...bar.children].map(item => {
   const box = bounds(item);
   const hit = doc.elementFromPoint(box.x + box.width / 2, box.y + box.height / 2);
   return {
    left: box.left, right: box.right, top: box.top, bottom: box.bottom,
    hit: item === hit || item.contains(hit)
   };
  });
  await debuggerHandle.sendCommand('Emulation.setEmulatedMedia', {features: [{name: 'prefers-reduced-motion', value: 'reduce'}]});
  await debuggerHandle.sendCommand('DOM.enable');
  await debuggerHandle.sendCommand('CSS.enable');
  const {root} = await debuggerHandle.sendCommand('DOM.getDocument');
  const {nodeId} = await debuggerHandle.sendCommand('DOM.querySelector', {nodeId: root.nodeId, selector: '#status-layout-probe'});
  for (const width of [800, 390, 300]) {
   await debuggerHandle.sendCommand('Emulation.setDeviceMetricsOverride', {width, height: 440, deviceScaleFactor: 1, mobile: false});
   await pause(50);
   for (const pinned of [true, false]) {
    doc.body.classList.toggle('still-status-always', pinned);
    await debuggerHandle.sendCommand('CSS.forcePseudoState', {nodeId, forcedPseudoClasses: pinned ? [] : ['hover']});
    // The pill has no box for its first 50ms after the option class appears.
    await pause(150);
    const items = measure(), frame = bounds(bar);
    const rows = new Set(items.map(item => item.top)).size;
    const pass = Math.abs(frame.x + frame.width / 2 - width / 2) <= 1
     && (width === 800 ? rows === 1 : rows > 1)
     && items.every(item => item.left >= 0 && item.right <= width && item.hit);
    results.push({name: width + (pinned ? ' pinned' : ' revealed'), pass, rows, items});
    if (width === 390 && pinned) {
     const image = await Promise.race([
      debuggerHandle.sendCommand('Page.captureScreenshot', {
       format: 'png', clip: {x: 0, y: frame.top - 8, width, height: 440 - frame.top + 8, scale: 1}
      }),
      pause(2000).then(() => null)
     ]);
     if (image) require('fs').writeFileSync(screenshot, Buffer.from(image.data, 'base64'));
    }
   }
  }
  return {vault: app.vault.getName(), results};
 } finally {
  if (popup && !popup.isDestroyed() && debuggerHandle?.isAttached()) {
   if (attached) debuggerHandle.detach();
  }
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
for (const result of failures) console.log('FAIL ' + result.name + ': ' + JSON.stringify(result));
process.exitCode = failures.length ? 1 : 0;
