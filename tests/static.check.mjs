// Static CSS architecture and principle checks for Still's theme.css; no Obsidian needed.
// Enforces the invariants stated in theme.css header and CONTRIBUTING.md.
// Usage: node tests/static.check.mjs [theme.css]
import {readFileSync} from 'node:fs';

const path = process.argv[2] ?? new URL('../theme.css', import.meta.url);
const css = readFileSync(path, 'utf8');
const failures = [];
let checksRun = 0;
const check = (name, ok, detail) => {
  checksRun++;
  if (!ok) failures.push(detail ? `${name}: ${detail}` : name);
};

// 1. Scan comments and strings accurately so strings inside data URIs don't trip comment/brace checks.
let uncommented = '';
let stringFree = '';
const comments = [];
let commentBalanceOk = true;
{
  let i = 0;
  let line = 1;
  let inComment = false;
  let commentStartLine = 1;
  let commentBuf = '';
  let quote = '';

  while (i < css.length) {
    const ch = css[i];
    const next = css[i + 1];

    if (inComment) {
      commentBuf += ch;
      if (ch === '*' && next === '/') {
        commentBuf += '/';
        comments.push({startLine: commentStartLine, text: commentBuf});
        inComment = false;
        commentBuf = '';
        uncommented += '  ';
        stringFree += '  ';
        i += 2;
        continue;
      }
      if (ch === '\n') {
        line++;
        uncommented += '\n';
        stringFree += '\n';
      } else {
        uncommented += ' ';
        stringFree += ' ';
      }
      i++;
      continue;
    }

    if (quote) {
      uncommented += ch;
      if (ch === '\n') {
        line++;
        stringFree += '\n';
      } else {
        stringFree += ' ';
      }
      if (ch === '\\' && i + 1 < css.length) {
        const esc = css[i + 1];
        uncommented += esc;
        if (esc === '\n') {
          line++;
          stringFree += '\n';
        } else {
          stringFree += ' ';
        }
        i += 2;
        continue;
      }
      if (ch === quote) quote = '';
      i++;
      continue;
    }

    if (ch === '"' || ch === "'") {
      quote = ch;
      uncommented += ch;
      stringFree += ' ';
      i++;
      continue;
    }

    if (ch === '/' && next === '*') {
      inComment = true;
      commentStartLine = line;
      commentBuf = '/*';
      uncommented += '  ';
      stringFree += '  ';
      i += 2;
      continue;
    }

    if (ch === '*' && next === '/') {
      commentBalanceOk = false;
      failures.push(`comment balance: stray */ at line ${line}`);
      uncommented += '  ';
      stringFree += '  ';
      i += 2;
      continue;
    }

    if (ch === '\n') line++;
    uncommented += ch;
    stringFree += ch;
    i++;
  }

  if (inComment) {
    commentBalanceOk = false;
    failures.push(`comment balance: unclosed /* starting at line ${commentStartLine}`);
  }
}
check('comment balance', commentBalanceOk);

// 2. Brace balance & rule tree parsing (ignoring quoted strings via stringFree offsets).
const leafRules = [];
let braceBalanceOk = true;
{
  let depth = 0;
  let line = 1;
  let tokenStart = 0;
  let tokenStartLine = 1;
  const stack = []; // {isAtRule, header, atStack, line, bodyStart}

  for (let i = 0; i < stringFree.length; i++) {
    const ch = stringFree[i];
    if (ch === '\n') {
      line++;
      continue;
    }
    if (ch === '{') {
      const header = uncommented.slice(tokenStart, i).trim();
      const isAtRule = header.startsWith('@');
      const atStack = stack.filter(s => s.isAtRule).map(s => s.header);
      stack.push({isAtRule, header, atStack, line: tokenStartLine, bodyStart: i + 1});
      depth++;
      tokenStart = i + 1;
      tokenStartLine = line;
    } else if (ch === '}') {
      depth--;
      if (depth < 0) {
        braceBalanceOk = false;
        failures.push(`brace balance: unexpected } at line ${line}`);
        depth = 0;
      } else {
        const frame = stack.pop();
        if (frame && !frame.isAtRule && !frame.atStack.some(a => /^@(?:-\w+-)?keyframes\b/i.test(a))) {
          leafRules.push({
            selector: frame.header,
            atStack: frame.atStack,
            line: frame.line,
            rawBody: uncommented.slice(frame.bodyStart, i),
            cleanBody: stringFree.slice(frame.bodyStart, i),
          });
        }
      }
      tokenStart = i + 1;
      tokenStartLine = line;
    } else if (ch === ';' && stack.every(s => s.isAtRule)) {
      // Top-level or @-level statement (e.g. @import, @charset)
      tokenStart = i + 1;
      tokenStartLine = line;
    }
  }
  if (depth !== 0) {
    braceBalanceOk = false;
    const unclosed = stack[stack.length - 1];
    failures.push(`brace balance: ${depth} unclosed { (last opened at line ${unclosed?.line ?? '?'})`);
  }
}
check('brace balance', braceBalanceOk);

// 3. Unique numbered section headers (guards against slice-edit duplication).
{
  const seen = new Map();
  const dups = [];
  for (const c of comments) {
    const m = c.text.match(/^\/\*\s*(\d+\.\s+[\s\S]*?)\s*\*\/$/);
    if (!m) continue;
    const title = m[1].replace(/\s+/g, ' ').trim();
    if (seen.has(title)) {
      dups.push(`"${title}" (lines ${seen.get(title)} and ${c.startLine})`);
    } else {
      seen.set(title, c.startLine);
    }
  }
  check('unique numbered section headers', dups.length === 0, dups.join('; '));
}

// 4. No [class*=] attribute substring selectors.
{
  const m = stringFree.match(/\[class\*=[^\]]*\]/g);
  check('no [class*=] selectors', !m, m?.slice(0, 3).join(', '));
}

// 5. No rem units in CSS (popout root font-size and iOS Dynamic Type diverge).
{
  const m = stringFree.match(/\b\d+(?:\.\d+)?rem\b|\.\d+rem\b/g);
  check('no rem units', !m, m?.slice(0, 5).join(', '));
}

// 6. No embedded data fonts.
{
  const hasDataFont = /data:font/i.test(uncommented);
  check('no embedded data fonts', !hasDataFont, 'found data:font URI');
}

// Parse declarations for each leaf rule using stringFree (so quotes/parens don't split on : or ;).
const parseDeclarations = (rawBody, cleanBody) => {
  const decls = [];
  let start = 0;
  let parenDepth = 0;
  for (let i = 0; i <= cleanBody.length; i++) {
    const ch = cleanBody[i];
    if (ch === '(') parenDepth++;
    else if (ch === ')' && parenDepth > 0) parenDepth--;
    else if ((ch === ';' && parenDepth === 0) || i === cleanBody.length) {
      const cleanSeg = cleanBody.slice(start, i);
      const rawSeg = rawBody.slice(start, i);
      start = i + 1;
      if (!cleanSeg.trim()) continue;
      // Split on first ':' outside parens
      let pDepth = 0;
      let colonIdx = -1;
      for (let j = 0; j < cleanSeg.length; j++) {
        if (cleanSeg[j] === '(') pDepth++;
        else if (cleanSeg[j] === ')' && pDepth > 0) pDepth--;
        else if (cleanSeg[j] === ':' && pDepth === 0) {
          colonIdx = j;
          break;
        }
      }
      if (colonIdx === -1) continue;
      const prop = rawSeg.slice(0, colonIdx).trim();
      const rawVal = rawSeg.slice(colonIdx + 1).trim();
      const cleanVal = cleanSeg.slice(colonIdx + 1).trim();
      const important = /!important\s*$/i.test(cleanVal);
      const val = rawVal.replace(/!important\s*$/i, '').trim();
      decls.push({prop, propLower: prop.toLowerCase(), val, important});
    }
  }
  return decls;
};

const transitionAllViolations = [];
const bodyHasViolations = [];
const backdropViolations = [];
const willChangeViolations = [];
const filterViolations = [];
const importantViolations = [];
const dupPropViolations = [];
const definedStillVars = new Set();

const splitSelectors = sel => {
  // Split selector list by ',' outside (...) and [...]
  const out = [];
  let p = 0;
  let b = 0;
  let start = 0;
  let quote = '';
  for (let i = 0; i <= sel.length; i++) {
    const ch = sel[i];
    if (quote) {
      if (ch === '\\') { i++; continue; }
      if (ch === quote) quote = '';
      continue;
    }
    if (ch === '"' || ch === "'") { quote = ch; continue; }
    if (ch === '(') p++;
    else if (ch === ')' && p > 0) p--;
    else if (ch === '[') b++;
    else if (ch === ']' && b > 0) b--;
    else if ((ch === ',' && p === 0 && b === 0) || i === sel.length) {
      const s = sel.slice(start, i).trim();
      if (s) out.push(s);
      start = i + 1;
    }
  }
  return out;
};

const isAllowedImportant = (rule, decl) => {
  const {selector, atStack} = rule;
  const {propLower: prop, val} = decl;
  const valLower = val.toLowerCase();
  if (selector.includes('.is-sidedock-collapsed') && (prop === 'display' || prop === 'width')) return true;
  if (
    selector.includes('.is-translucent') &&
    (((prop === 'backdrop-filter' || prop === '-webkit-backdrop-filter') && valLower === 'none') ||
      (prop === 'will-change' && valLower === 'auto'))
  ) {
    return true;
  }
  if (selector.includes('.still-push-drawers') && (prop === 'transform' || prop === 'opacity')) return true;
  if (selector.includes('.still-full-drawers') && selector.includes('.is-sliding-sidebar') && prop === 'transform' && valLower === 'none') return true;
  if (atStack.some(a => a.includes('prefers-reduced-motion')) && (prop === 'animation' || prop === 'transition') && valLower === 'none') return true;
  if (atStack.some(a => /@media\b[\s\S]*\bprint\b/.test(a)) && (prop === 'background' || prop === 'content') && valLower === 'none') return true;
  return false;
};

for (const rule of leafRules) {
  const selectors = splitSelectors(rule.selector);
  for (const s of selectors) {
    if (/\bbody[^\s,{>+~]*:has\(/.test(s)) {
      bodyHasViolations.push(`line ${rule.line}: ${s}`);
    }
  }

  const decls = parseDeclarations(rule.rawBody, rule.cleanBody);
  const seenProps = new Set();

  for (const d of decls) {
    const {prop, propLower, val, important} = d;
    const valLower = val.toLowerCase();

    if (prop.startsWith('--still-')) {
      definedStillVars.add(prop);
    }

    if (seenProps.has(propLower)) {
      dupPropViolations.push(`line ${rule.line}: "${propLower}" in ${rule.selector.replace(/\s+/g, ' ').slice(0, 60)}`);
    } else {
      seenProps.add(propLower);
    }

    if ((propLower === 'transition' || propLower === 'transition-property') && /\ball\b/i.test(val)) {
      transitionAllViolations.push(`line ${rule.line}: ${prop}: ${val}`);
    }

    if (propLower === 'backdrop-filter' || propLower === '-webkit-backdrop-filter' || /^--.*-backdrop-filter$/.test(propLower)) {
      if (valLower !== 'none') {
        backdropViolations.push(`line ${rule.line}: ${prop}: ${val}`);
      }
    }

    if (propLower === 'will-change' && valLower !== 'auto') {
      willChangeViolations.push(`line ${rule.line}: will-change: ${val}`);
    }

    // One exception besides PDF dark mode: the note blurs under full-screen phone sidebars.
    const phoneBlur = rule.selector.includes('body.is-phone.still-full-drawers') && rule.selector.includes('.is-sliding-sidebar') && /^blur\(/.test(valLower);
    if (propLower === 'filter' && !rule.selector.includes('.still-pdf-dark') && !phoneBlur) {
      filterViolations.push(`line ${rule.line}: ${rule.selector.replace(/\s+/g, ' ').slice(0, 60)}`);
    }

    if (important && !isAllowedImportant(rule, d)) {
      importantViolations.push(`line ${rule.line}: ${prop}: ${val} !important (${rule.selector.replace(/\s+/g, ' ').slice(0, 50)})`);
    }
  }
}

// 7-12 & 14 checks
check('no transition: all', transitionAllViolations.length === 0, transitionAllViolations.slice(0, 3).join('; '));
check('no body-level :has()', bodyHasViolations.length === 0, bodyHasViolations.slice(0, 3).join('; '));
check('backdrop-filter only none', backdropViolations.length === 0, backdropViolations.slice(0, 3).join('; '));
check('will-change only auto', willChangeViolations.length === 0, willChangeViolations.slice(0, 3).join('; '));
check('filter restricted to .still-pdf-dark', filterViolations.length === 0, filterViolations.slice(0, 3).join('; '));
check('!important allowlist', importantViolations.length === 0, importantViolations.slice(0, 5).join('; '));
check('no duplicate properties in rule block', dupPropViolations.length === 0, dupPropViolations.slice(0, 3).join('; '));

// Parse @settings block for checks 13 and 15.
const settingsBlock = css.match(/\/\*\s*@settings\s*\n([\s\S]*?)\*\//)?.[1] ?? '';
const settingsItems = [];
{
  let item = null;
  let inOptions = false;
  for (const line of settingsBlock.split('\n')) {
    if (/^ {0,2}-\s*$/.test(line)) {
      item = {_options: []};
      settingsItems.push(item);
      inOptions = false;
      continue;
    }
    if (!item) continue;
    const kv = line.match(/^ {4}([\w.-]+):\s*(.*)$/);
    if (kv) {
      const [, k, v] = kv;
      item[k] = v.trim();
      inOptions = k === 'options';
    } else if (inOptions) {
      const ov = line.match(/^\s+value:\s*(.*)$/);
      if (ov) item._options.push(ov[1].trim());
    }
  }
}

// 13. Zero unreferenced --still-* custom properties.
{
  const referencedVars = new Set();
  for (const m of uncommented.matchAll(/var\(\s*(--still-[a-zA-Z0-9_-]+)/g)) {
    referencedVars.add(m[1]);
  }
  const settingsVarIds = new Set(
    settingsItems.filter(i => i.type?.startsWith('variable-') && i.id).map(i => `--${i.id}`),
  );
  const unreferenced = [...definedStillVars].filter(v => !referencedVars.has(v) && !settingsVarIds.has(v));
  check('all --still-* vars referenced', unreferenced.length === 0, unreferenced.slice(0, 5).join(', '));
}

// 15. @settings <-> CSS wiring.
{
  const escapeRe = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const hasClass = cls => new RegExp(`\\.${escapeRe(cls)}(?![a-zA-Z0-9_-])`).test(uncommented);
  const hasVar = name => new RegExp(`--${escapeRe(name)}(?![a-zA-Z0-9_-])`).test(uncommented);
  const missing = [];

  for (const i of settingsItems) {
    if (!i.id || !i.type) continue;
    if (i.type === 'class-toggle') {
      if (!hasClass(i.id)) missing.push(`class-toggle .${i.id}`);
    } else if (i.type === 'class-select') {
      for (const opt of i._options) {
        if (opt && opt !== 'none' && opt !== i.default && !hasClass(opt)) {
          missing.push(`class-select ${i.id}: .${opt}`);
        }
      }
    } else if (i.type.startsWith('variable-')) {
      if (!hasVar(i.id)) missing.push(`${i.type} --${i.id}`);
    }
  }
  check('@settings wired to CSS', missing.length === 0, missing.slice(0, 5).join('; '));
}

// 16. @settings control budget (guards against switch proliferation).
{
  // 84/46: still-wrap-names. No existing option covers row wrapping; Compact
  // interface tightens rows, so folding it in there would do the opposite.
  // 85/47: still-table-sticky. The other table options set width or lines;
  // tying a scroll behaviour to one of them would change it unasked.
  const MAX_SETTINGS_CONTROLS = 85;
  const MAX_CLASS_TOGGLES = 47;
  const controls = settingsItems.filter(i => i.type && i.type !== 'heading');
  const toggles = controls.filter(i => i.type === 'class-toggle');
  check(
    '@settings control budget',
    controls.length <= MAX_SETTINGS_CONTROLS && toggles.length <= MAX_CLASS_TOGGLES,
    `${controls.length}/${MAX_SETTINGS_CONTROLS} controls, ${toggles.length}/${MAX_CLASS_TOGGLES} class-toggles — merge into an existing option/preset or justify bumping the cap`,
  );
}

// 17. A selector that has :has() on an earlier element must not end in a bare
// :not(). It matches nearly everything, so each :has() change restyles the
// whole window (0.26.11: resizing lagged behind the window edge).
{
  const broad = [...uncommented.matchAll(/[^{};]+(?=\{)/g)]
    .flatMap(m => m[0].split(/,(?![^()]*\))/))
    .map(sel => sel.trim())
    .filter(sel => /:has\(.*[\s>+~]:not\([^\s]*\)$/.test(sel));
  check('no :has() ending in a bare :not()', broad.length === 0, broad.slice(0, 3).join(' | '));
}

console.log(`${checksRun} checks, ${failures.length} problems`);
for (const f of failures) console.log(`FAIL ${f}`);
process.exitCode = failures.length ? 1 : 0;
