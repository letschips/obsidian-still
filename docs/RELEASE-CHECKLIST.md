# Release & Cross-Platform Smoke Checklist

Pre-release verification for Still. Automated checks catch CSS and macOS renderer regressions; real-device smoke checks cover platforms that desktop CSS class simulation cannot certify.

## 1. Automated Pre-Release Gates

1. Deploy source `theme.css` to your test vault first when running tests that read the installed theme:
   ```sh
   node scripts/deploy.mjs "<path to vault>"
   ```
2. Run static gates and the core non-destructive E2E subset:
   ```sh
   node scripts/check.mjs --e2e "<vault name>"
   ```
3. Run the appearance combination check (including optional snippets when available):
   ```sh
   node tests/appearance.e2e.mjs "<vault name>" /tmp/still-appearance.json [snippet-directory]
   ```

## 2. Real-Device Smoke Checklist

### Windows Native (1× and 2× DPI)

- [ ] **Frameless window drag regions**: top header drags cleanly away from buttons, while tab actions, sidebar toggles, and parked/revealed auto-hide ribbon corners remain clickable without stealing hover.
- [ ] **Auto-hide ribbon stability**: hovering the parked left edge opens the ribbon smoothly and does not flicker or collapse when moving onto the toggle or first ribbon action.
- [ ] **1× DPI hairlines & borders**: no missing or double-thick `0.5px`/`1px` hairlines on cards, tables, split dividers, or floating page edges.
- [ ] **No `is-translucent` artifacts**: workspace grounds, popouts, modals, and soft sidebar peek stay clean and opaque without translucent bleed-through.

### iOS / iPadOS Real Device

- [ ] **Swipe drawers (`still-full-drawers` & `still-push-drawers`)**: dragging sidebars open and closed tracks finger gestures smoothly; backdrops and rounded corners match core layers without clipping.
- [ ] **Keyboard toolbar with presets**: mobile accessory toolbar matches active preset surface (`Paper`, `Mist`, `Sand`, `Sage`, `Graphite`, `Night`) in both light and dark modes.
- [ ] **Dynamic Type scaling**: popout/sheet headers, properties, and list spacing scale cleanly with OS text-size changes without `rem` drift.
- [ ] **OLED pure black (`still-black-mobile`)**: settings cards, tab switcher previews, and floating bars keep crisp separation on `#000` backgrounds.
- [ ] **Tablet pointer / touch switching**: connecting/disconnecting trackpad or mouse properly toggles quiet header hover behavior and touch hit targets.

### Obsidian Core Upgrade Check

- [ ] **Lucide SVG path overrides** (`theme.css`, Section 5): confirm `.lucide-arrow-left`, `.lucide-arrow-right`, `.lucide-edit-3`, and `.lucide-folder-closed` `path[d=...]` selectors still match Obsidian's rendered SVG paths.
- [ ] **Core CSS compatibility probe**: run `tests/core-compat.probe.mjs` against the new Obsidian `.asar` (`app.css`).

---

## 中文

发版前核对清单：自动化脚本覆盖 CSS 静态约束与 macOS 桌面端回归；跨端真机抽检覆盖桌面模拟器无法验证的真实交互与渲染。

### 1. 自动化发版门禁

1. 跑依赖库内已装主题的 E2E 前，先同步源码到测试库：`node scripts/deploy.mjs "<库路径>"`。
2. 运行静态门禁与核心无损 E2E：`node scripts/check.mjs --e2e "<库名>"`。
3. 运行外观组合与 snippet 回归：`node tests/appearance.e2e.mjs "<库名>" /tmp/still-appearance.json [snippet目录]`。

### 2. 真机冒烟清单

- **Windows 原生（1× 与 2× 缩放）**：无边框标题栏可正常拖动；自动隐藏功能区悬停不闪退、按钮可点；1× 屏下细线不消失不加粗；无 `is-translucent` 残留透明伪影。
- **iOS / iPadOS 真机**：`still-full-drawers` 与 `still-push-drawers` 跟手抽屉手势正常；键盘工具栏跟随预设配色；系统动态字体缩放无 `rem` 错位；OLED 纯黑模式下卡片/标签预览分层清晰；iPad 外接鼠标/触控切换自然。
- **Obsidian 大版本升级**：核对 `theme.css` 第 5 节 4 个 Lucide 图标 `path[d=...]` 是否仍匹配新版本 SVG，并用新 `obsidian.asar` 跑 `tests/core-compat.probe.mjs`。
