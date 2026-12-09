// Combination matrix E2E for macOS frameless × auto-hide ribbon × sidebar peek
// × soft peek × quiet tab actions, using Obsidian's real core CSS.
// Opens an ephemeral popout window; does not modify vault notes or settings.
// Usage: node tests/peek-matrix.e2e.mjs <vault> <report.json> [candidate.css]
import {spawnSync} from 'node:child_process';
import {readFileSync, writeFileSync} from 'node:fs';

const [vault, output = 'still-peek-matrix.json', candidate] = process.argv.slice(2);
if (!vault) throw Error('Pass a running test vault with Still selected');
const css = candidate ? readFileSync(candidate, 'utf8') : null;

const code = `(${async function(css) {
  if (app.customCss.theme !== 'Still') throw Error('Select Still before running this regression');
  const results = [], pause = ms => new Promise(r => setTimeout(r, ms));
  const check = (name, pass, evidence) => results.push({name, pass, evidence});
  const electron = require('electron').remote;
  const ids = new Set(electron.BrowserWindow.getAllWindows().map(w => w.id));
  const oldLeaf = app.workspace.activeLeaf;
  const leaf = app.workspace.openPopoutLeaf({width: 900, height: 520});
  let win, attached = false;
  try {
    for (let n = 0; n < 60 && leaf.view.containerEl.ownerDocument === document; n++) await pause(50);
    const doc = leaf.view.containerEl.ownerDocument, view = doc.defaultView;
    if (doc === document) throw Error('Popout unavailable');
    const still = [...doc.styleSheets].find(s => !s.disabled && !s.href && s.ownerNode.textContent.includes('Still —'));
    if (!still) throw Error('Still stylesheet is not loaded');
    const stillNode = still.ownerNode;
    if (css) stillNode.textContent = css;
    for (const sheet of doc.styleSheets) if (!sheet.href && sheet.ownerNode !== stillNode) sheet.disabled = true;
    if (!stillNode.sheet || stillNode.sheet.disabled) throw Error('Still stylesheet was disabled');

    win = electron.BrowserWindow.getAllWindows().find(w => !ids.has(w.id));
    const dbg = win.webContents.debugger;
    if (!dbg.isAttached()) { dbg.attach('1.3'); attached = true; }
    await dbg.sendCommand('DOM.enable');
    await dbg.sendCommand('CSS.enable');

    const host = doc.createElement('div');
    host.id = 'still-peek-matrix';
    host.style.cssText = 'position:fixed;inset:0;z-index:1000;background:var(--background-primary)';
    host.innerHTML =
      '<div class="workspace" style="position:relative;height:100%;overflow:hidden;display:flex">' +
        '<div class="workspace-ribbon side-dock-ribbon mod-primary">' +
          '<div class="side-dock-actions"><div class="side-dock-ribbon-action clickable-icon">A</div></div>' +
        '</div>' +
        '<div class="workspace-split mod-horizontal mod-sidedock mod-left-split">' +
          '<div class="workspace-tabs mod-top mod-top-left-space">' +
            '<div class="workspace-tab-header-container"><div class="workspace-tab-header-container-inner"></div></div>' +
            '<div class="workspace-tab-container">Left</div>' +
          '</div>' +
          '<div class="workspace-sidedock-vault-profile">Vault</div>' +
        '</div>' +
        '<div class="workspace-split mod-vertical mod-root" style="flex:1">' +
          '<div class="workspace-tabs mod-top mod-top-left-space mod-top-right-space">' +
            '<div class="workspace-tab-header-container">' +
              '<div class="sidebar-toggle-button mod-left"><div class="clickable-icon">L</div></div>' +
              '<div class="workspace-tab-header-container-inner"><div class="workspace-tab-header is-active"><div class="workspace-tab-header-inner">Tab</div></div></div>' +
              '<div class="sidebar-toggle-button mod-right"><div class="clickable-icon">R</div></div>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="workspace-split mod-horizontal mod-sidedock mod-right-split">' +
          '<div class="workspace-tabs mod-top">' +
            '<div class="workspace-tab-header-container"><div class="workspace-tab-header-container-inner"></div></div>' +
            '<div class="workspace-tab-container">Right</div>' +
          '</div>' +
        '</div>' +
      '</div>';
    doc.body.append(host);

    const ribbon = host.querySelector('.workspace-ribbon');
    const left = host.querySelector('.mod-left-split');
    const leftHeader = left.querySelector('.workspace-tab-header-container');
    const leftContainer = left.querySelector('.workspace-tab-container');
    const vaultFoot = left.querySelector('.workspace-sidedock-vault-profile');
    const rootSplit = host.querySelector('.mod-root');
    const rootTabs = rootSplit.querySelector('.workspace-tabs');
    const rootHeader = rootTabs.querySelector('.workspace-tab-header-container');
    const toggleLeft = rootHeader.querySelector('.sidebar-toggle-button.mod-left');
    const toggleRight = rootHeader.querySelector('.sidebar-toggle-button.mod-right');
    const right = host.querySelector('.mod-right-split');

    const rootNodeId = (await dbg.sendCommand('DOM.getDocument')).root.nodeId;
    const queryNodeId = async sel => (await dbg.sendCommand('DOM.querySelector', {nodeId: rootNodeId, selector: sel})).nodeId;
    const ribbonNodeId = await queryNodeId('#still-peek-matrix .workspace-ribbon');
    const leftNodeId = await queryNodeId('#still-peek-matrix .mod-left-split');
    const rightNodeId = await queryNodeId('#still-peek-matrix .mod-right-split');
    const clearHover = async () => {
      for (const id of [ribbonNodeId, leftNodeId, rightNodeId]) {
        await dbg.sendCommand('CSS.forcePseudoState', {nodeId: id, forcedPseudoClasses: []});
      }
    };

    const px = v => parseFloat(v) || 0;
    const probeLength = val => {
      const el = doc.createElement('div');
      el.style.cssText = 'position:absolute;visibility:hidden;width:' + val;
      rootTabs.append(el);
      const out = px(view.getComputedStyle(el).width);
      el.remove();
      return out;
    };

    const setCollapsed = (collapsed) => {
      ribbon.classList.toggle('is-collapsed', collapsed);
      left.classList.toggle('is-sidedock-collapsed', collapsed);
      right.classList.toggle('is-sidedock-collapsed', collapsed);
      left.style.cssText = collapsed ? 'display:none;width:0' : 'width:240px';
      right.style.cssText = collapsed ? 'display:none;width:0' : 'width:240px';
    };

    // 1. macOS frameless centered tabs × ribbon mode × popout
    setCollapsed(true);
    doc.body.className = 'mod-macos theme-light is-frameless is-hidden-frameless show-ribbon still-motion-off';
    await pause(50);
    const ribbonW = px(view.getComputedStyle(doc.body).getPropertyValue('--ribbon-width')) || 44;
    const padFixed = px(view.getComputedStyle(doc.body).getPropertyValue('--still-macos-ribbon-pad'));
    const startFixed = probeLength('var(--still-tabs-start)');
    const rootPadFixed = px(view.getComputedStyle(rootHeader).paddingLeft);
    check('1a. fixed ribbon keeps --still-macos-ribbon-pad at 0px', padFixed === 0, {padFixed, startFixed, rootPadFixed});

    doc.body.className = 'mod-macos theme-light is-frameless is-hidden-frameless show-ribbon still-peek-ribbon still-motion-off';
    await pause(50);
    const padAuto = px(view.getComputedStyle(doc.body).getPropertyValue('--still-macos-ribbon-pad'));
    const startAuto = probeLength('var(--still-tabs-start)');
    const rootPadAuto = px(view.getComputedStyle(rootHeader).paddingLeft);
    check(
      '1b. auto-hide ribbon adds --ribbon-width to --still-tabs-start and header padding',
      Math.abs(padAuto - ribbonW) < 0.5 && Math.abs((startAuto - startFixed) - ribbonW) < 0.5 && Math.abs((rootPadAuto - rootPadFixed) - ribbonW) < 0.5,
      {ribbonW, padAuto, startFixed, startAuto, rootPadFixed, rootPadAuto},
    );

    doc.body.className = 'mod-macos theme-light is-frameless is-hidden-frameless is-popout-window show-ribbon still-peek-ribbon still-motion-off';
    await pause(50);
    const padPopout = px(view.getComputedStyle(doc.body).getPropertyValue('--still-macos-ribbon-pad'));
    check('1c. popout window drops --still-macos-ribbon-pad back to 0px', padPopout === 0, {padPopout});

    // 2. Quiet tab actions × peeking sidebars (macOS frameless)
    doc.body.className = 'mod-macos theme-light is-frameless is-hidden-frameless show-ribbon still-quiet-tab-actions still-motion-off';
    await clearHover();
    await pause(300);
    check(
      '2a. quiet tab actions hides both sidebar toggles at rest',
      view.getComputedStyle(toggleLeft).opacity === '0' && view.getComputedStyle(toggleRight).opacity === '0',
      {leftOpacity: view.getComputedStyle(toggleLeft).opacity, rightOpacity: view.getComputedStyle(toggleRight).opacity},
    );

    await dbg.sendCommand('CSS.forcePseudoState', {nodeId: leftNodeId, forcedPseudoClasses: ['hover']});
    await pause(300);
    check(
      '2b. hovering left peek reveals only left toggle',
      view.getComputedStyle(toggleLeft).opacity === '1' && view.getComputedStyle(toggleRight).opacity === '0',
      {leftOpacity: view.getComputedStyle(toggleLeft).opacity, rightOpacity: view.getComputedStyle(toggleRight).opacity},
    );

    await clearHover();
    await dbg.sendCommand('CSS.forcePseudoState', {nodeId: rightNodeId, forcedPseudoClasses: ['hover']});
    await pause(300);
    check(
      '2c. hovering right peek reveals only right toggle',
      view.getComputedStyle(toggleRight).opacity === '1' && view.getComputedStyle(toggleLeft).opacity === '0',
      {leftOpacity: view.getComputedStyle(toggleLeft).opacity, rightOpacity: view.getComputedStyle(toggleRight).opacity},
    );

    await clearHover();
    doc.body.classList.add('still-peek-off');
    await pause(50);
    check('2d. still-peek-off leaves collapsed sidebar display:none', view.getComputedStyle(left).display === 'none', {display: view.getComputedStyle(left).display});

    // 3. Collapsed left peek header padding (macOS frameless)
    doc.body.className = 'mod-macos theme-light is-frameless is-hidden-frameless show-ribbon still-motion-off';
    await pause(50);
    const frameLeft = probeLength('var(--frame-left-space)');
    const leftHdrPadFixed = px(view.getComputedStyle(leftHeader).paddingLeft);
    check(
      '3a. fixed ribbon reserves toggle slot in collapsed left peek header',
      leftHdrPadFixed > frameLeft + 40,
      {frameLeft, leftHdrPadFixed},
    );

    doc.body.className = 'mod-macos theme-light is-frameless is-hidden-frameless show-ribbon still-peek-ribbon still-motion-off';
    await pause(50);
    // The page header's left toggle sits past the parked ribbon, on top of
    // the peek panel (z-index 12), so the panel's first tab must start past
    // it or a click on that tab pins the sidebar instead (reported 12-09).
    // Layout offsets ignore the slide transform: where the panel rests when out.
    const layoutLeft = el => { let x = 0; for (; el && el !== host; el = el.offsetParent) x += el.offsetLeft; return x; };
    const leftOuterPadAuto = px(view.getComputedStyle(left).paddingLeft);
    const leftTabsStartAuto = layoutLeft(leftHeader) + px(view.getComputedStyle(leftHeader).paddingLeft);
    const toggleLeftEndAuto = layoutLeft(toggleLeft) + toggleLeft.offsetWidth;
    check(
      '3b. auto-hide ribbon shifts the peek panel and its tabs start past the page header toggle',
      Math.abs(leftOuterPadAuto - ribbonW) < 0.5 && leftTabsStartAuto >= toggleLeftEndAuto - 0.5,
      {ribbonW, leftOuterPadAuto, leftTabsStartAuto, toggleLeftEndAuto},
    );

    // 4. Soft sidebar peek × still-backdrop-window
    doc.body.className = 'mod-macos theme-light is-frameless is-hidden-frameless show-ribbon still-peek-soft still-motion-off';
    await pause(50);
    const leftBefore = view.getComputedStyle(left, '::before');
    const rightBefore = view.getComputedStyle(right, '::before');
    const fadeDefault = view.getComputedStyle(left).getPropertyValue('--still-peek-fade').trim();
    check(
      '4a. soft peek renders directional gradients without shadow and 144px fade',
      leftBefore.boxShadow === 'none' &&
        rightBefore.boxShadow === 'none' &&
        leftBefore.backgroundImage.includes('linear-gradient(to right') &&
        rightBefore.backgroundImage.includes('linear-gradient(to left') &&
        fadeDefault === '144px',
      {leftShadow: leftBefore.boxShadow, leftBg: leftBefore.backgroundImage, rightBg: rightBefore.backgroundImage, fadeDefault},
    );

    doc.body.classList.add('still-backdrop-window');
    await pause(50);
    const fadeWindow = view.getComputedStyle(left).getPropertyValue('--still-peek-fade').trim();
    check('4b. still-backdrop-window narrows soft peek fade to 48px', fadeWindow === '48px', {fadeWindow});

    // 5. Auto-hide ribbon × open left sidebar × still-hide-vault
    setCollapsed(false);
    doc.body.className = 'mod-macos theme-light is-frameless is-hidden-frameless show-ribbon still-peek-ribbon still-motion-off';
    await dbg.sendCommand('CSS.forcePseudoState', {nodeId: ribbonNodeId, forcedPseudoClasses: ['hover']});
    await pause(700);
    const tx = el => new DOMMatrixReadOnly(view.getComputedStyle(el).transform).m41;
    const expectedShift = ribbonW - 8;
    const contentShift = tx(leftContainer);
    const vaultShift = tx(vaultFoot);
    check(
      '5a. hovered auto-hide ribbon shifts open sidebar content and vault switcher',
      Math.abs(contentShift - expectedShift) < 0.5 && Math.abs(vaultShift - expectedShift) < 0.5,
      {expectedShift, contentShift, vaultShift},
    );

    doc.body.classList.add('still-hide-vault');
    await pause(50);
    const vaultHiddenTransform = view.getComputedStyle(vaultFoot).transform;
    check(
      '5b. still-hide-vault skips shifting vault switcher while keeping content shifted',
      Math.abs(tx(leftContainer) - expectedShift) < 0.5 && vaultHiddenTransform === 'none',
      {contentShift: tx(leftContainer), vaultHiddenTransform},
    );

    await clearHover();
    host.remove();
  } catch (error) {
    check('Harness', false, String(error));
  } finally {
    if (attached) try { win.webContents.debugger.detach(); } catch {}
    leaf.detach();
    if (oldLeaf) app.workspace.setActiveLeaf(oldLeaf, {focus: true});
  }
  return JSON.stringify({
    vault: app.vault.getName(),
    theme: app.customCss.theme,
    candidate: !!css,
    coverage: 'Real Obsidian renderer and core CSS; macOS frameless × auto-hide ribbon × sidebar peek × soft peek × quiet tab actions combination matrix',
    results,
    passed: results.filter(r => r.pass).length,
    total: results.length,
  });
}}) (${JSON.stringify(css)})`;

const run = spawnSync('obsidian', [`vault=${vault}`, 'eval', `code=${code}`], {
  encoding: 'utf8',
  timeout: 60000,
  maxBuffer: 1 << 26,
});
if (run.error) throw run.error;
const marker = run.stdout.lastIndexOf('=> ');
const out = (marker >= 0 ? run.stdout.slice(marker + 3) : run.stdout).trim();
let report;
try {
  report = JSON.parse(out);
} catch {
  throw Error(out || run.stderr);
}
writeFileSync(output, JSON.stringify(report, null, 2) + '\n');
console.log(`${report.passed}/${report.total} passed`);
for (const r of report.results) if (!r.pass) console.log(`FAIL ${r.name}: ${JSON.stringify(r.evidence)}`);
process.exitCode = report.passed === report.total ? 0 : 1;
