# Changelog

## 0.27.6 · 2026-12-31

### Improved
- Stacked tabs: titles, and the current note's icon and bar in light mode, have more contrast, most visibly with the Sand preset in a translucent window.

## 0.27.5 · 2026-12-31

### Improved
- Stacked tabs in a split: only the group in use keeps the accent color; the others mark their current note in gray.

## 0.27.4 · 2026-12-31

### Improved
- Stacked tabs on desktop: slimmer 40px spines, and the current note stands out with an accent bar, icon, soft tint and bold title. Other spines light up on hover.

## 0.27.3 · 2026-12-29

### Improved
- Sticky table headers: in panes shorter than 400px the header scrolls away with the table instead of covering the text.

### Fixed
- Quiet sidebar toolbar: clicking a dot before its icon appears no longer runs the button.
- Quiet vault switcher: a quick click at the bottom of the sidebar no longer opens the vault menu or Settings before they appear.

## 0.27.2 · 2026-12-29

### Improved
- Quiet vault switcher: the vault name and Settings now appear from anywhere along the bottom of the left sidebar, corner included, not only from the Settings button.

## 0.27.1 · 2026-12-28

### Fixed
- Auto-hide ribbon, quiet vault switcher and quiet status bar no longer flash into view when you switch the appearance or toggle a snippet.

## 0.27.0 · 2026-12-28

### Added
- Sticky table headers (off by default): the header row of a long table stays at the top of the note while it scrolls. Desktop, reading view and Live Preview.

### Improved
- Quiet properties: property names are easier to read, in light, dark and every preset.

### Fixed
- Two-column properties: large text falls back to one column instead of cutting off dates and names.

## 0.26.15 · 2026-12-26

### Fixed
- Resizing the window is smoother. Since 0.26.11, one sidebar rule made the whole window restyle at every step.

## 0.26.14 · 2026-12-26

### Improved
- Reading view on phones: long paths and other inline code fill the line before breaking, instead of leaving a gap at the end of the line above. Short code can break across lines too. Tables and code blocks are unchanged.

## 0.26.13 · 2026-12-25

### Improved
- Reading view: fewer paragraphs and list items end on a lone word, in every note, not only with the CJK option. iOS, table cells and notes marked `no-cjk` keep normal wrapping.

## 0.26.12 · 2026-12-25

### Improved
- Headings sit closer to the text they introduce. The gap follows the Paragraph spacing slider.
- Reading view: long headings wrap into lines of similar length in every note, not only with the CJK option.

## 0.26.11 · 2026-12-25

### Changed
- Collapsed sidebars and the auto-hide ribbon: easier to reveal from the window edges, with a wider trigger and a shorter pause. They also stay open for a moment when the pointer slips off. On Windows and Linux the right trigger keeps its width, clear of the scrollbar.

### Fixed
- Collapsing a sidebar with the pointer over it no longer slides it back out

## 0.26.10 · 2026-12-25

### Fixed
- Settings: plugin pages that draw their own cards no longer show two different tones inside one card

## 0.26.9 · 2026-12-25

### Changed
- Settings on desktop, light and dark: three warm tones, with a deeper sidebar, a softer page and lighter cards. Color presets keep their own palette.

## 0.26.8 · 2026-12-25

### Fixed
- Settings: sub-pages such as Interface > Ribbon no longer show the previous page through them while sliding, or jump up when they land

## 0.26.7 · 2026-12-25

### Improved
- Desktop notices: short messages fit their text instead of stretching to match longer notices. Smaller corners, tighter stacks and more line spacing make messages easier to scan.

## 0.26.6 · 2026-12-25

### Improved
- Dialogs: tighter form rows, wider text fields, labels level with their fields, fewer divider lines
- Time fields match the other inputs

### Fixed
- Obsidian 1.16: inline code has the same corner radius in the editor and reading view

### 中文
- 弹窗更紧凑：文字输入框加宽，标签和输入框对齐，减少分隔线
- 时间输入框与其他输入框样式统一
- 修复 Obsidian 1.16 中编辑器行内代码圆角偏大的问题

## 0.26.5 · 2026-12-23

### Changed
- Quiet view header: the hairline that appeared below the tab bar while scrolling is gone.

### 中文
- 「安静的视图标题栏」：去掉滚动时标签栏下方出现的细线。

## 0.26.4 · 2026-12-23

### Improved
- Full-screen sidebars on phones: more of the blurred note shows through, with a faint shade behind the names, and the list slides in from its own edge. On Obsidian 1.16 the blur needs Native interface turned off (Settings → Interface); with it on, the sidebar is a solid full screen.

### 中文
- 手机侧栏全屏：下方虚化的笔记更明显，文字一侧加了浅淡的阴影，列表从所在的一侧滑入。Obsidian 1.16 起，虚化需要在「设置 → 界面」关闭「原生界面」；开启时侧栏是不透明的全屏。

## 0.26.3 · 2026-12-23

### Fixed
- Obsidian 1.16: the Files, Search and Tags sidebars keep their usual gutter, and with the vault name hidden their lists scroll to the bottom edge again.

### 中文
- 适配 Obsidian 1.16：文件、搜索、标签侧栏的左右边距恢复正常；隐藏库名时，列表可以重新滚动到底部边缘。

## 0.26.2 · 2026-12-22

### Fixed
- With Quiet view header on, scrolled notes pass under a hairline instead of being cut off in mid-air below the tab bar. The line is gone at the top of a note.

### 中文
- 修复开启「安静的视图标题栏」后，正文滚动时在标签栏下方像被凭空切断的问题。滚动后会出现一条细线作为边界，回到笔记开头时消失。

## 0.26.1 · 2026-12-22

### Fixed
- Tabs that show an icon keep it next to the title, and the two center together. The icon used to stay at the tab's left edge, far from a short title.

### 中文
- 修复带图标的标签页里，图标离标题太远的问题。图标现在紧挨标题，两者一起居中。

## 0.26.0 · 2026-12-22

### Added
- Wrap file names: an option (off by default) that wraps long names in the file explorer onto up to three lines, so names that start with a date can be told apart. Desktop only.

### 中文
- 新增选项「文件名换行显示」（默认关闭）：文件列表里较长的名字换行显示，最多三行，日期开头的文件也能分清。仅电脑端生效。

## 0.25.2 · 2026-12-17

### Improved
- A subtle accent outline makes the selected result easier to follow in the command palette and quick switcher on desktop and tablet.
- In narrow windows, multiple shortcuts wrap to leave room for the command name. Long `<kbd>` labels in notes wrap within the text column.

### 中文
- 桌面和平板上的命令面板、快速切换器为选中项加了一圈浅色描边，用方向键浏览时更容易看清当前位置。
- 窗口较窄时，同一命令的多个快捷键会换行，给命令名称留出空间。笔记中过长的 `<kbd>` 按键标签也会在正文宽度内换行。

## 0.25.1 · 2026-12-15

### Fixed
- Tabs on macOS stay level with the window controls when both sidebars are closed, instead of dropping 9 px. A drag gap at both ends of the tab bar still lets you move the window when it is full of tabs.

### 中文
- macOS 上左右侧栏都收起时，标签与窗口按钮保持同一高度，不再下移 9 px。标签栏两端留出拖窗空白，标签开满时也能拖动窗口。

## 0.25.0 · 2026-12-15

### Added
- Three winter presets: Christmas Eve (pine and cranberry, candlelight after dark), Snowfall (fresh snow, cool blue-grey) and Gingerbread (warm cookie and icing), each with light and dark palettes.

### 中文
- 新增三套冬季配方：平安夜（松绿与蔓越莓，夜里是烛光）、初雪（新雪与冷蓝灰）、姜饼屋（暖饼干色与糖霜），均有浅色和深色。

## 0.24.12 · 2026-12-14

### Changed
- Content styling now includes independent link, code, selection and highlight colors, plus quieter scrollbars without an extra CSS snippet.
- Refined footnotes and print styles, and kept inline code styling out of fenced code blocks.

### 中文
- 链接、行内代码、选区与高亮颜色可独立设置，正文滚动条样式不再依赖额外片段。
- 打磨脚注和打印样式，行内代码配色不影响围栏代码块。

## 0.24.11 · 2026-12-14

### Fixed
- Long plugin labels stay within the Quiet status bar at narrow window widths.
- The Quiet vault switcher and Settings button respect the system’s reduced-motion preference.

### 中文
- 修复窄窗口中超长插件文字溢出「安静的状态栏」。
- 「安静的库切换器」和设置按钮遵循系统的「减弱动态效果」。

## 0.24.10 · 2026-12-14

### Fixed
- **Easier window dragging on macOS.** With both sidebars collapsed in a frameless window, the space above regular tabs grows by 9 px. You can drag the window from the middle even with a full tab strip.
- **Auto-hide ribbon and sidebar buttons.** Revealing the ribbon on macOS keeps the empty tab bar draggable when the sidebar button lives in the header. Sidebar buttons stay aligned with the icons in the sliding panel.

### 中文
- macOS 隐藏标题栏且左右侧栏都收起时，普通标签页上方增加 9 px 拖窗空间。标签开满时，也能从顶部正中间拖动窗口。
- macOS 侧栏按钮位于标签栏时，唤出自动隐藏的功能区后，标签栏空白处仍可拖窗。左右侧栏按钮与悬浮面板的图标保持对齐。

## 0.24.9 · 2026-12-09

### Changed
- **Full-screen sidebars blur the note on phones.** With Full-screen sidebars on, the note stays in place and blurs under the sidebar instead of sliding away, and the tab bar steps aside until the sidebar closes.

### 中文
- 优化：开启「手机侧栏全屏」后，手机上滑出侧栏时笔记留在原处、在侧栏下方虚化，不再整页滑走；底栏在侧栏收起前暂时隐藏。

## 0.24.8 · 2026-12-09

### Fixed
- **Sidebar peek clears the toggle with the auto-hide ribbon.** When the collapsed left sidebar slides out, its first tab no longer sits under the page header's sidebar button.
- **Remaining phone hairlines match core.** Menu dividers, outline guides and the lit top edge of dark menus and dialogs are 0.5px on high-density phone screens.

### Changed
- **`==` marks stay readable on highlights.** While editing, they use half-strength text ink instead of faint text, so they recede without vanishing into the highlight color.
- **Status bar follows core's text color variable.** A pinned Quiet status bar pill rests in faint text and darkens when the pointer or keyboard focus reaches it.

### 中文
- 修复：自动隐藏功能区开启时，左侧栏滑出后第一个标签页不再压在页面顶部的侧栏按钮下面。
- 修复：手机高分屏上，菜单分隔线、大纲层级线和深色菜单、弹窗的顶部高光线也改为 0.5px。
- 优化：编辑时高亮的 `==` 标记改用半透明正文色，退到后面但不会融进高亮底色。
- 优化：状态栏改用核心的文字颜色变量；「安静的状态栏」设为始终显示时，胶囊平时淡色，指针移入或键盘聚焦时加深。

## 0.24.7 · 2026-12-09

### Changed
- **Hairlines match core on phones.** On high-density phone screens, code block, table and rule borders, menu and dialog outlines, and the floating toolbar ring are 0.5px, the same as Obsidian's own lines. Desktop and tablet keep 1px.

### 中文
- 优化：手机高分屏上，代码块、表格、分隔线的边框以及菜单、弹窗、悬浮工具栏的描边改为 0.5px，和 Obsidian 自带的线条一样细；电脑和平板仍为 1px。

## 0.24.6 · 2026-12-09

### Changed
- **Wrapped headings hold together.** H1 and H2 use a tighter line height (1.35 and 1.4) in Reading View and the editor, so a two-line heading reads as one heading. H3 and H4 keep the body line height.

### 中文
- 优化：一级、二级标题行高收紧到 1.35 和 1.4（阅读视图和编辑器一致），换成两行的标题读起来是一个整体；三、四级标题保持正文行高。

## 0.24.5 · 2026-12-09

### Changed
- **Status bar rests in faint text.** It turns to secondary text when the pointer or keyboard focus reaches it. The Quiet status bar pill is unchanged.
- **File extension tags follow core again.** Tags such as PDF and CANVAS in the file explorer are faint at rest and darker on hover or for the active file.

### 中文
- 优化：状态栏平时使用淡色文字，指针移入或键盘聚焦时变为次要文字色；「安静的状态栏」胶囊不变。
- 优化：文件列表中 PDF、CANVAS 等扩展名标签恢复核心配色，平时淡色，悬停或当前文件时加深。

## 0.24.4 · 2026-12-09

### Changed
- **Markdown marks fade while you edit.** In Live Preview and Source mode, `**`, `*`, `==`, `~~` and inline-code backticks now use the faint text color, like `#`, `>` and `[[` already do, so the words stay in front.

### 中文
- 优化：实时预览和源码模式下，正在编辑的 `**`、`*`、`==`、`~~` 和行内代码反引号改为淡色，和 `#`、`>`、`[[` 一致，正文更突出。

## 0.24.3 · 2026-12-06

### Fixed
- **Quiet status bar fits narrow windows.** Status items wrap when space runs out, keeping the first and last items inside the window. On wider windows the bar fits on one line.
- **Graphite Ink links are easier to spot.** A stronger underline distinguishes links from surrounding text in Reading View and Live Preview.
- **Small colored headings are easier to read in light mode.** H3–H5 now use deeper default hues. Custom heading colors still take precedence.

### 中文
- 修复「安静的状态栏」在窄窗裁切项目的问题。空间不足时自动换行，宽窗仍显示为一行。
- 加深「石墨墨色」的链接下划线，让阅读视图和实时预览中的链接更容易辨认。
- 加深浅色模式下 H3–H5 的默认彩色标题，自选标题颜色仍优先生效。

## 0.24.2 · 2026-12-06

### Fixed
- **Plugin modal layouts stay intact.** Lowered the plain desktop dialog padding selector to `(0,1,0)` via `:where()` so plugin modals (such as Crisp Search) keep their own padding instead of being narrowed by Still's default dialog inset.
- **Desktop native menus keep a single 6px concentric inset.** Cleared Obsidian 1.15 core's extra 6px padding on desktop `.menu > .menu-scroll` so the first item sits 6px from the outer frame (matching `20px` outer / `14px` item corners) instead of stacking to 12px.
- **Mobile floating surfaces stay unchanged.** Scoped the 0.24.1 concentric padding and corner overrides strictly to `body:not(.is-mobile)`, restoring 4px phone suggestion padding and 4px tablet prompt results padding / `--radius-s` corners.

### 中文
- 修复：将桌面普通弹窗内边距选择器通过 `:where()` 降至 `(0,1,0)`，不再覆盖 Crisp Search 等插件弹窗自有布局。
- 修复：清零桌面端 `.menu > .menu-scroll` 叠加的 6px 核心内边距，使原生菜单仅保留单层 6px 同心边距（外圆角 20px、条目圆角 14px、实测偏移 6px）。
- 修复：将 0.24.1 的同心内边距与圆角改动严格限定在 `body:not(.is-mobile)`，手机建议浮层与平板命令面板恢复原有 4px 内边距与 `--radius-s` 圆角。

## 0.24.1 · 2026-12-06

### Changed
- **Damped spring float entrances.** Menus, suggestions, popovers, notices, prompts and dialogs now enter on pure-CSS `linear()` damped springs (`300ms` / `420ms`, opacity and 2D transform only). Both the "Disable entrance animations" option and `prefers-reduced-motion` continue to turn them off.
- **Concentric corners on floating surfaces.** Desktop menus and suggestion lists use `6px` padding with `max(0px, menu-radius - 6px)` item corners; desktop prompts use `10px` results padding with `max(0px, modal-radius - 10px)` item corners and `24px` left text alignment matching the search input; standard dialogs adjust bottom inset to align with pill action buttons.

### 中文
- 优化：浮层入场动效升级为纯 CSS `linear()` 阻尼弹簧（菜单/建议/悬停窗/通知 `300ms`，命令面板/弹窗 `420ms`，仅使用透明度与 2D 变换），同时继续遵循「关闭入场动画」选项与系统减少动态效果设置。
- 优化：桌面端浮层改用同心圆角几何——菜单与建议列表内边距 `6px`、条目圆角按 `max(0px, 外圆角 - 6px)` 推导；命令面板列表区改为 `10px` 内边距与同心条目圆角，文字左缘与输入框 `24px` 对齐；普通弹窗底边距与底部胶囊按钮圆角对齐。

## 0.24.0 · 2026-12-03

### Added
- **Traditional Chinese settings.** With Obsidian set to 繁體中文, the Style Settings titles and descriptions now show in Traditional Chinese instead of falling back to English.

### 中文
- 新增：繁体中文设置项。Obsidian 设为繁體中文时，Style Settings 里的标题和说明显示繁体，不再退回英文。

## 0.23.11 · 2026-11-27

### Fixed
- **Unresolved links keep a muted underline.** The dotted line under a link to a note that does not exist yet took Obsidian's accent color under the muted text; it now follows the link's own color.

### 中文
- 修复：未创建笔记的链接，点状下划线不再是强调色，改为跟随灰色链接文字。

## 0.23.10 · 2026-11-24

### Fixed
- **Sidebar toggles no longer spring when a sidebar opens or closes.** The tab bar's left padding eased over 240ms while Obsidian slid the sidebar in 140ms, so the tabs and the left toggle overshot and settled back. The padding now changes with the sidebar.
- **No cut-off second toggle when the right sidebar opens on macOS.** Obsidian shrinks the page header's copy of the toggle on the same spot as the sidebar's own; that copy now hides at once.
- **The left toggle stays put while the left sidebar collapses beside the auto-hide ribbon.** It hides while the sidebar shrinks and fades in where it belongs, instead of starting a ribbon's width off and wobbling into place.
- **Resting on the left toggle no longer slides out the auto-hide ribbon.** A rule left over from 0.23.9 still revealed the ribbon on its own.

### 中文
- 修复：侧栏展开或收起时，标签和左侧栏按钮不再先冲出去再弹回来。
- 修复：macOS 上展开右侧栏时，窗口边上不再多出半个侧栏按钮。
- 修复：开了自动隐藏功能区时，收起左侧栏的过程中左按钮不再左右晃，收完后在原位淡入。
- 修复：鼠标停在左侧栏按钮上，自动隐藏的功能区不再单独滑出来（0.23.9 漏删的规则）。

## 0.23.9 · 2026-11-24

### Fixed
- **Sidebar peek no longer opens from its header toggle.** Resting the pointer on a collapsed sidebar's toggle (beside the window buttons on macOS) used to open the panel after a pause; passing the window buttons should not spill a sidebar over the page. The panel still opens from the window edge and from the auto-hide ribbon. Clicking the toggle still pins a panel that is already out only while the pointer stays on the panel.

### 中文
- 修复：鼠标停在顶栏的侧栏按钮上不再弹出预览面板。这个按钮就在窗口按钮旁边，鼠标经过时不该让侧栏盖到页面上。边缘和自动隐藏功能区照常展开；侧栏已展开时，指针停在面板上点按钮仍可固定。

## 0.23.8 · 2026-11-24

### Fixed
- **Vault name beside the auto-hide ribbon.** With the ribbon set to auto-hide and the quiet vault switcher off, the vault name at the foot of an open left sidebar now steps aside with the sidebar content instead of sitting under the ribbon.
- **Quiet tab bar buttons on macOS.** While a collapsed sidebar peeks, its toggle in the page header now shows, so the panel can be pinned without hunting for the button.

### 中文
- 修复：功能区设为自动隐藏、且没开「安静的库切换器」时，左侧栏底部的库名会跟侧栏内容一起让位，不再被展开的功能区盖住。
- 修复：macOS 上开了「安静的顶栏按钮」时，收起的侧栏预览展开期间，顶栏里用来固定它的按钮会显示出来。

## 0.23.7 · 2026-11-24

### Fixed
- **Centered tabs on macOS.** Note tabs now sit at the center of the page whichever sidebars are open or closed. With the left sidebar closed they used to sit up to 28 px right of center.

### 中文
- 修复：macOS 上不管两侧栏开还是关，顶栏的笔记标签都居中在页面中间。之前左侧栏收起时最多会往右偏 28 px。

## 0.23.6 · 2026-11-24

### Fixed
- **Phone note header height.** The note header on phones is 44 px, Obsidian's touch height, instead of desktop's 45 px.

### 中文
- 修复：手机上笔记顶栏的高度改为 Obsidian 的触控高度 44 px，不再沿用桌面的 45 px。

## 0.23.5 · 2026-11-24

### Changed
- **One corner curve on desktop.** Menus, tabs, cards, notices and dialogs now share the slightly rounded corner curve that buttons and fields already used, instead of the squarer macOS curve (or plain round corners on Windows).

### 中文
- 改进：桌面端的菜单、标签、卡片、通知和对话框统一使用按钮和输入框的圆角曲线，不再和 macOS 更方的曲线（Windows 上是普通圆角）混用。

## 0.23.4 · 2026-11-24

### Changed
- **Auto-hide ribbon beside an open sidebar.** The sidebar's content now slides aside with a transform instead of padding, so the file tree no longer reflows on every frame while the ribbon opens and closes.

### 中文
- 改进：自动隐藏的功能区展开时，旁边打开的侧栏内容改为平移让位，不再每一帧重排文件树，动画更顺。

## 0.23.3 · 2026-11-24

### Fixed
- **Pin a peeking sidebar (macOS).** While a collapsed sidebar peeks, its toggle in the header stays above the panel and can be clicked to pin it; the panel stays open while the pointer is on the toggle. Resting on the toggle also opens the panel.

### 中文
- 修复：macOS 上侧栏悬浮展开时，顶栏的侧栏按钮显示在面板上方，可以直接点击固定；指针停在按钮上时面板不会收回。停在按钮上也会展开侧栏。

## 0.23.2 · 2026-11-24

### Fixed
- **macOS scrollbars.** Scrollbars use Still's hairline again instead of core's solid gray.
- **macOS sliders.** The slider thumb keeps its hairline edge and stays opaque while pressed.
- **Touch dimming.** On touch screens, dimmed images and PDF pages brighten only while pressed instead of staying bright after a tap.
- **Mobile tree rows.** File tree and outline rows on mobile follow the touch radius.

### 中文
- 修复：macOS 滚动条恢复主题的细线色，不再是核心的实心灰。
- 修复：macOS 滑块圆点保留细描边，按住时不再半透明。
- 修复：触屏上降亮的图片和 PDF 只在按住时变亮，点一下不再一直亮着。
- 修复：手机和平板上文件树、大纲的行圆角跟随触控圆角。

## 0.23.1 · 2026-11-24

### Fixed
- **Sidebar collapse flash.** Collapsing a sidebar with peek on no longer replays the peek panel sliding out after the sidebar has gone; the sidebar now fades while it shrinks.

### 中文
- 修复：开启悬浮展开时，收起侧边栏后不再闪出整块抽屉再滑走；侧边栏改为在收窄的同时淡出。

## 0.23.0 · 2026-11-23

### Changed
- **Mobile floating controls and keyboard toolbar.** Light-mode floating navigation and header pills now use the theme's lifted surface (`--still-raised`) with a soft shadow matching dark mode and desktop chrome; the mobile keyboard toolbar (`--touch-background`) follows the theme palette, presets and OLED mode with a crisp inset hairline under floating navigation.
- **iPadOS narrow Split View and pointer support.** Narrow tablet windows (`≤ 640 px`) tighten horizontal reading margins to `16 px` like phones. On tablets with a fine pointer (trackpad or mouse), Quiet view header, Quiet tab bar buttons and Quiet properties hover-reveal now activate cleanly while touch-only tablets stay always visible.
- **Mobile radius hierarchy.** Restored concentric touch radii across `--touch-radius-xxs`–`xl`, scaled mobile `--radius-xl` from core's `18 px` so tab-switcher preview cards and Bases filter rows no longer over-round, and bound Markdown tables and Bases table containers to `--still-content-radius` so reading content keeps uniform corners.
- **Phone code block inset and touch dimming.** Tightened horizontal code-block padding on phones (`0.8em 0.9em`), allowed press-and-hold (`:active`) brightening on touch screens for Dark-mode image/PDF dimming, and clarified mobile system-font requirements in Chinese font pairing.

### Fixed
- **Mobile note properties and Quiet properties.** Scoped desktop's `-8 px` negative horizontal inset on `.metadata-content` away from mobile so properties no longer double-shift past phone margins; dropped core's tinted mobile property card under Quiet properties; replaced the two `rem` margins in Quiet properties with `var(--font-text-size)` spacing.
- **Phone prompt capsule and grouped menu corners.** Scoped desktop's bottom border and transparent input rule on `.prompt-input-container` away from phones so the bottom capsule search bar keeps a clean lifted pill surface; lowered specificity on phone `.menu-item` resets via `:where(:not(.bases-toolbar-menu))` so grouped bottom-sheet menus keep rounded outer corners (regression in 0.20.4).
- **Mobile wide tables.** `Wide tables grow` and `table-wide` now read `--table-drag-handle-size` (`24 px` on mobile in Obsidian 1.15) instead of a hard-coded `16 px`.
- **OLED pure black mode.** Lifted settings cards, sheet rows, keyboard toolbar and tab-switcher card borders one step above `#000000` so surfaces remain legible on OLED screens while pages and drawers stay true black.
- **Mobile safe areas, drawer fades and option conflicts.** Added horizontal landscape safe-area insets on phone menus and drawers; stopped clipping Obsidian 1.15's floating-nav drawer fade gradient when the toolbar has six or fewer buttons; disabled Push drawers automatically while Full-screen sidebars is active.

### 中文
- 升级：移动端浅色悬浮导航与顶栏按钮统一改用 `--still-raised` 抬升底色配轻阴影，与深色及电脑端悬浮控件一致；键盘工具栏（`--touch-background`）接入主题色阶、六套配方与 OLED 纯黑，悬浮导航下补齐 1px 内细线。
- 升级：iPad 窄分屏（`≤ 640 px`）自动收窄水平页边距至 `16 px`；外接触控板或鼠标的平板现可启用「安静的视图标题栏」「安静的顶栏按钮」和「安静的笔记属性」悬停显隐，纯触屏平板保持常显。
- 升级：重构移动端同心圆角阶梯，移动端 `--radius-xl` 按核心 `18 px` 比例缩放（修复标签总览预览卡与 Bases 筛选行圆角过大），并将 Markdown 表格与 Bases 表格容器统一绑定 `--still-content-radius`，与代码块/提示块圆角一致。
- 优化：手机端代码块水平内边距收紧为 `0.8em 0.9em`；「深色模式图片/PDF 降亮」支持触屏按住恢复亮度；「中文字体搭配」补充移动端需系统已安装对应字体的说明。
- 修复：桌面端属性区 `margin-inline: -8px` 不再作用到移动端，消除与原生偏移叠加导致的左缘溢出；移动端开启「安静的笔记属性」时同步去掉原生灰底卡片，并将两处 `rem` 间距改为跟随 `--font-text-size`。
- 修复：桌面端命令面板/快速切换的底边框与透明输入规则不再泄漏到手机底部胶囊输入框；降低手机菜单项重置规则权重，恢复分组底部菜单卡片外圆角（0.20.4 引入的问题）。
- 修复：移动端编辑态「宽表格自动加宽」与 `table-wide` 改读 `--table-drag-handle-size`（适配 1.15 移动端 `24 px` 拖拽槽）。
- 修复：「手机和平板纯黑」下为设置卡片、底部菜单卡片、键盘工具栏与标签总览预览卡补足暗灰抬升与 1px 细边，避免黑卡贴黑底。
- 修复：补齐手机横屏左右安全区留白；1.15 悬浮抽屉工具栏在常规按钮数下不再裁切底部渐隐遮罩；开启「手机侧栏全屏」时自动停用「手机侧栏推开笔记」。

## 0.22.0 · 2026-11-23

### Added
- **Quiet view header.** An optional desktop switch fades back/forward arrows and right-hand action buttons in the note header until hovered or focused, without changing the bar height. Web Viewer and stacked tabs keep their controls.
- **Quiet tab bar buttons.** An optional desktop switch fades sidebar toggles, the new-tab button and the tab-list button until hovered or focused, while preserving the tab strip and window drag area.
- **Custom text highlight colors.** Seven light/dark color pickers under Colors → Text highlights (default `==text==` plus red, orange, yellow, green, blue and purple), each blended with `--highlight-opacity` so they work with Stronger text highlight. Unset channels keep their defaults.

### 中文
- 新增：「安静的视图标题栏」选项。电脑端平时隐藏主视图标题栏的返回、前进和右侧动作按钮，鼠标移上去或聚焦时与标题一起显现，不改变标题栏高度；网页浏览器和堆叠标签页保持显示。
- 新增：「安静的顶栏按钮」选项。电脑端平时隐藏顶栏两侧的侧栏开关、新建标签和标签列表按钮，鼠标移到顶栏标签/按钮或聚焦时显现，不影响窗口拖拽。
- 新增：「文字高亮」自定义颜色分组（颜色 → 文字高亮，默认折叠）。支持为浅色与深色分别自定义默认高亮（`==文字==`）及红、橙、黄、绿、蓝、紫 6 种彩色高亮；自动按高亮透明度混合并与「加深文字高亮」联动，留空则保持原有颜色。

## 0.21.0 · 2026-11-23

### Added
- **Quiet properties.** An optional switch tightens the note's top properties block, steps labels and values down to faint/secondary tones with a bottom hairline, aligns keys with the note title, and reveals type icons (in the left gutter) and the Add property button (opposite the heading) on hover or focus on desktop without shifting the text below. Per note: `quiet-properties` / `no-quiet-properties`.
- **Two-column properties.** An optional switch lays out note properties in two columns when the pane is at least 520 px wide and falls back to one column in narrow panes or on phones; `tags`, `aliases`, `cssclasses` and list fields span the full width. Per note: `compact-properties` / `no-compact-properties`.
- **Per-note `hide-properties` class.** Hides the note's top properties block in reading view and Live Preview while keeping YAML parse errors and the sidebar Properties view visible.

### 中文
- 新增：「安静的笔记属性」选项。收紧正文顶部属性块的行距和标签列宽，文字退为柔和的低对比灰阶并加底部细线；电脑端键名与标题左对齐，类型图标（位于左外槽）和「添加笔记属性」（位于标题同行右侧）在悬停或聚焦时显现，正文不抖动。单篇可用 `quiet-properties` / `no-quiet-properties`。
- 新增：「双列笔记属性」选项。页面够宽（≥ 520 px）时将笔记属性排成两列，窄屏和手机端自动恢复单列；`tags`、`aliases`、`cssclasses` 及列表字段自动占满整行。单篇可用 `compact-properties` / `no-compact-properties`。
- 新增：单篇 `hide-properties` 类，可在阅读视图和实时预览隐藏正文顶部属性块，同时保留 YAML 解析报错和侧栏「文件属性」视图。

## 0.20.7 · 2026-11-22

### Fixed
- **First-line indent after a setext heading.** A paragraph right after a `Title` / `---` heading keeps its first-line indent in Live Preview again (regression in 0.20.6).

### 中文
- 修复：开启「首行缩进」时，实时预览里紧跟 setext 标题（标题下一行写 `---` 或 `===`）的段落重新正常缩进（0.20.6 引入的问题）。

## 0.20.6 · 2026-11-22

### Changed
- **Faster style recalculation (macOS & iOS).** First-line indent uses explicit `HyperMD-*` line classes and scopes its child reset to active indent contexts instead of `[class*="HyperMD-"]`, eliminating full-subtree style invalidation on unrelated class toggles and cutting CodeMirror cursor-move recalculation.
- **Lighter touch interaction (iOS).** Hover-only color transitions on tabs, tree rows, icons and buttons stay on fine-pointer hover devices; mobile file-tree rows drop core's 100 ms row transition so taps respond at once.
- **Standard ligature property.** Body typography uses `font-variant-ligatures: common-ligatures contextual` instead of low-level `font-feature-settings`, keeping WebKit's fast text layout path on iOS.
- **Lighter Mottled texture.** The Mottled SVG tile drops from `1536×1024` (3-octave) to `1024×768` (2-octave), halving Retina GPU texture memory and cutting rasterization time while keeping the same visual distribution.
- **Faster CJK tables and contained toolbar motion.** CJK `text-wrap-style: pretty` skips `td`/`th` table cells; Quiet sidebar toolbar isolates layout with `contain: layout style` and animates `margin-inline` only on mobile; Push drawers uses a lighter drag shadow on phones.

### Fixed
- **CJK code spacing.** Code blocks and inline code under CJK typography reset `text-spacing-trim: space-all` and `text-wrap-style: auto`, keeping fullwidth brackets untouched.
- **First-line indent with YAML frontmatter.** Obsidian 1.15 frontmatter lines (`.cm-hmd-frontmatter`) are no longer indented, and a paragraph directly following frontmatter keeps its first-line indent.
- **Justified math blocks.** Live Preview math lines (`.HyperMD-math`) stay un-justified under Justified paragraphs.

### 中文
- 优化：重构「首行缩进」的编辑器选择器，去掉会触发全树样式失效的 `[class*="HyperMD-"]` 通配匹配并将子元素重置限定到缩进生效范围，显著降低 macOS 与 iOS 的样式重算和编辑器光标移动开销。
- 优化：标签、文件树行、图标和按钮的悬停过渡收敛到精细指针设备，移动端关闭文件树行 100 ms 颜色过渡，iOS 点选更跟手。
- 优化：正文连字改用标准属性 `font-variant-ligatures: common-ligatures contextual` 替代底层 `font-feature-settings`，避免 iOS WebKit 退出快速文本排版路径。
- 优化：斑驳纹理（Mottled）SVG 瓦片调整为 `1024×768`（低频层 2-octave），在保持观感与分布指标不变的前提下，Retina 显存减半、光栅化耗时大幅下降。
- 优化：中文排版 `text-wrap-style: pretty` 排除表格单元格（`td`/`th`）以提升大表重排速度；「安静的侧栏工具栏」补充 `contain: layout style` 并收窄移动端过渡为 `margin-inline`；手机端「侧栏推开笔记」减轻拖动投影。
- 修复：开启「中文排版」时，代码块重置 `text-spacing-trim: space-all` 与 `text-wrap-style: auto`，行首全角括号不再被压缩。
- 修复：开启「首行缩进」时，Obsidian 1.15 源码态 YAML Frontmatter 不再被缩进，紧跟 Frontmatter 的首段正常缩进。
- 修复：开启「两端对齐」时，实时预览公式行（`.HyperMD-math`）不再被两端对齐。

## 0.20.5 · 2026-11-19

### Added
- **Hide the Settings button too.** With Quiet vault switcher on, the Settings button at the foot of the left sidebar can stay invisible until the pointer reaches it.

### 中文
- 新增：「设置按钮也隐藏」选项。打开「安静的库切换器」后，左侧栏底部的设置按钮可以平时不显示，鼠标移上去才出现。

## 0.20.4 · 2026-11-19

### Changed
- **Code highlighting.** Light-mode token colors are a shade deeper so code stays readable on every preset; dark comments are a little brighter.
- **Colored headings.** H5 is darker in light mode for readable small text.
- **Bases cards and Kanban.** Corners follow the content radius, and Kanban cards use a hairline instead of a drop shadow.

### Fixed
- **Graphite ink.** Tags, Canvas tools and Bases resizers no longer show the accent color.
- **Canvas.** Tool buttons share the toolbar's tone.
- **Phones.** Bases filter, sort and property sheets keep Obsidian's own layout; Push drawers keeps the sliding note above the drawer on Obsidian 1.15.
- **Whole window background.** Bases header and summary rows sit on the window color; the find bar and PDF toolbar no longer show a page-colored strip.
- **Properties view in the sidebar.** Rows keep their inset instead of reaching the panel edges.
- **Images.** Site icons in suggestions and PDF thumbnails stay square.
- **Callout cards.** Folded cards have even space above and below the title.
- **Inline Bases.** ```base blocks follow table-wide like embedded bases.

### 中文
- 调整：浅色模式代码高亮整体加深一档，在各配方下都清晰可读；深色注释略提亮。
- 调整：彩色标题的 H5 在浅色模式下加深，小字更易读。
- 调整：Bases 卡片和看板的圆角跟随正文圆角，看板卡片改用细线、不再用投影。
- 修复：石墨墨色下标签、Canvas 工具和 Bases 列宽拖柄不再带强调色。
- 修复：Canvas 工具按钮与工具栏底色一致。
- 修复：手机端 Bases 筛选、排序、属性面板保持 Obsidian 自身样式；Obsidian 1.15 下「侧栏推开笔记」时笔记保持在侧栏上层。
- 修复：整窗背景下，Bases 表头和汇总行使用窗口底色，查找栏和 PDF 工具栏不再露出页面色条。
- 修复：侧栏「笔记属性」面板的属性行保留内边距，不再顶到面板边缘。
- 修复：建议列表里的网站图标和 PDF 缩略图保持方角。
- 修复：卡片式提示块折叠后标题上下留白一致。
- 修复：内联 ```base 代码块与嵌入的 Base 一样支持 table-wide。

## 0.20.3 · 2026-11-19

### Fixed
- **Web Viewer.** The address bar stays visible when the header title is hidden.
- **Settings sub-pages.** The back button is no longer covered by the window's title bar.
- **Popout windows.** No extra gap beside the window controls with the auto-hide ribbon.
- **Bases.** Multi-line tables wrap again; phone filter, sort and property sheets keep their full height.
- **Dark PDFs.** No double inversion when Obsidian's own Adapt to theme is on.
- **Canvas.** Both toolbars share one floating tone in dark mode.
- **Phones.** Push drawers keeps the note undimmed on Obsidian 1.15.
- **Tablets.** Pinned sidebars get their edge line.
- **Callout cards.** The corner icon follows right-to-left titles.
- **Active line.** YAML lines in Source mode stay clear.
- **Notices.** Light progress bars on light notices.
- **Print and PDF export.** The window background and texture stay off the page.

### 中文
- 修复：隐藏视图标题时，网页浏览器的地址栏仍然可见。
- 修复：设置子页的返回按钮不再被窗口标题栏挡住。
- 修复：开启自动隐藏功能区时，弹出窗口的窗口按钮旁不再多出空白。
- 修复：Bases 多行表格恢复换行；手机端筛选、排序、属性面板保持完整高度。
- 修复：开启 Obsidian 自带「适应主题」时，深色 PDF 不再二次反色。
- 修复：深色模式下 Canvas 两组工具栏底色统一。
- 修复：Obsidian 1.15 手机端「侧栏推开笔记」时，笔记不再被压暗。
- 修复：平板固定侧栏显示分隔线。
- 修复：卡片式提示块的角标图标跟随从右到左的标题。
- 修复：源码模式下 YAML 行不再显示当前行底色。
- 修复：浅色通知里的进度条改为浅色轨道。
- 修复：打印和导出 PDF 时不带窗口背景和纹理。

## 0.20.2 · 2026-11-16

### Fixed
- **Soft sidebar peek.** Match the auto-hide ribbon and feathered edges to the sidebar background, removing mismatched strips and corner patches.

### 中文
- 修复：柔和滑出时，自动隐藏功能区和侧栏柔边与侧栏底色保持一致，消除异色色条和左上角色块。

## 0.20.1 · 2026-11-15

### Added
- **Always show the status bar.** An optional switch keeps the Quiet status bar pill visible on desktop.

### 中文
- 新增：「状态栏始终显示」开关，可让电脑端的居中胶囊状态栏常驻。

## 0.20.0 · 2026-11-14

### Added
- **Preset texture.** Smooth, Frosted and Mottled options for desktop window backgrounds.

### Fixed
- **Whole-window surfaces.** Quotes, embeds and code blocks preserve the window texture; Bases follows the page background without clearing sidebar notes or stacked panes.
- **Preset colors.** Preset accent preserves Appearance colors when no palette is selected; light floating surfaces follow the selected palette.
- **Soft sidebar peek.** A shorter fade blends into whole-window backgrounds.

### 中文
- 新增：配方质感，可选「平滑」「磨砂」「斑驳」，用于电脑端窗口背景。
- 修复：整窗模式下引用、嵌入和代码块保留背景纹理，Bases 随页面取色，侧栏笔记与堆叠页保留底色。
- 修复：未选配方时保留外观强调色，浅色浮层随配方取色。
- 调整：整窗背景下侧栏柔边的过渡范围。

## 0.19.0 · 2026-11-13

### Added
- **Stronger text highlight.** An optional stronger wash for highlighted text in reading view and Live Preview.

### Fixed
- **First-line indent.** Lazy list continuations stay flush, and image paragraphs match between reading view and Live Preview.

### 中文
- 新增：可选「加深文字高亮」。
- 修复：列表续行不再误缩进，含图片段落在阅读视图和实时预览中保持一致。

## 0.18.4 · 2026-11-13

### Fixed
- **Solid view header in a translucent window.** The main-window view header now stays transparent with Obsidian's native translucency enabled, even without the companion CSS snippet. Content surfaces, sidebars, mobile and separate windows keep their existing appearance.

### 中文
- 修复：开启原生半透明窗口后，即使未启用配套 CSS 片段，主窗口视图标题栏也不再出现实色横条；内容区、侧栏、移动端及独立窗口的样式保持不变。

## 0.18.3 · 2026-11-13

### Fixed
- **Settings window in two tones.** Pages in Settings now sit on the same ground as its sidebar, without a lighter band behind them or a strip under the titlebar.

### 中文
- 修复：设置窗口的内容区不再比侧栏多出一层底色，顶部也不再留一条白边。

## 0.18.2 · 2026-11-13

### Fixed
- **Doubled tabs at launch in a translucent window.** While Obsidian 1.15 shows its startup snapshot, the app loading underneath no longer shows through the clear tab strip and sidebars.

### 中文
- 修复：半透明窗口下启动 Obsidian 时，标签栏文字不再短暂重叠。

## 0.18.1 · 2026-11-10

### Fixed
- **First-line indent in Live Preview.** A line break inside a paragraph no longer starts another indent: only the paragraph's first line indents, as in reading view.

### 中文
- 修复：实时预览里，段落内换行的后续行不再重复缩进，只有段落第一行缩进，和阅读视图一致。

## 0.18.0 · 2026-11-10

### Added
- **Presets set secondary text too.** Each preset now carries its own secondary and faint text colors, mixed from its ink, so labels, icons and list markers sit in the palette instead of staying neutral grey. Secondary text holds 7:1 and faint text about 3:1 on both the page and the sidebar.
- **Preset accent.** A new option lets buttons, links, tags, checkboxes and the selection take the preset's own hue: amber for Paper, slate blue for Mist, terracotta for Sand, green for Sage, ink for Graphite, blue for Night. Off by default, so the accent from Settings → Appearance stays in charge.
- **First-line indent.** Body paragraphs start two characters in, in reading view and Live Preview. Lists, quotes, callouts, tables, code and image paragraphs stay flush. Per note: `indent` / `no-indent`.
- **Chinese font pairing.** Hei pins Simplified Chinese sans faces, so Han glyphs keep their Chinese shapes on systems set to another language. Song sets body text in a Song typeface with a Latin serif, headings in sans and quotes in Kai. System fonts only; a font chosen in Settings → Appearance still comes first.
- **Compact interface.** A 40px header, shorter tabs and closer rows in the sidebars, menus, prompts and settings, for small screens. Reading sizes, icon targets and the ribbon stay as they are. Desktop only.

### Fixed
- **Callouts.** The last paragraph in a callout no longer adds its own margin under the text, which left about twice as much room below as above.

### 中文
- 新增：配方现在连次要文字一起管。每套配方带自己的次要文字和浅色文字颜色（由正文色调出），标签、图标和列表符号不再是中性灰；次要文字在页面和侧栏上都达到 7:1，浅色文字约 3:1。
- 新增：「配方强调色」选项。打开后按钮、链接、标签、复选框和选中底色改用配方自己的色调：类纸琥珀、雾灰蓝灰、暖砂赤陶、苔绿绿色、石墨墨色、夜航蓝色。默认关闭，仍用「设置 → 外观」里的强调色。
- 新增：「首行缩进」选项。正文段落首行缩进两个字，阅读视图和实时预览都生效；列表、引用、提示块、表格、代码和图片段落不缩进。单篇笔记用 `indent` / `no-indent`。
- 新增：「中文字体搭配」选项。「黑体」让系统语言不是中文时也显示中文字形；「宋体」把正文换成宋体配西文衬线体，标题用黑体、引用用楷体。只用系统自带字体；在「设置 → 外观」里选的字体仍然优先。
- 新增：「紧凑界面」选项。标题栏 40px、标签更矮，侧栏、菜单、命令面板和设置的行距更紧，适合小屏幕；正文排版、图标点击区域和功能区不变。仅电脑端。
- 修复：提示块里最后一段不再在文字下方多留一段外边距（原来下方空白约为上方的两倍）。

## 0.17.3 · 2026-11-10

### Fixed
- **Quotes in Live Preview on 1x screens.** A faint line no longer shows under the first line and above the last line of a quote. It appeared on standard-density displays when the quote sat on a fractional pixel.
- **Pink in light mode.** `--color-pink` is its own pink again instead of repeating red, so Mermaid charts and plugins that use it can tell the two apart.

### 中文
- 修复：实时预览里的引用块，在 1 倍屏（普通分辨率显示器）上首行下方、末行上方不再出现一条细线。
- 修复：浅色模式的 `--color-pink` 恢复为粉色，不再和红色相同，Mermaid 图表和用到它的插件可以区分两者。

## 0.17.2 · 2026-11-09

### Fixed
- **Presets reach every surface.** Quotes, embedded notes and Bases groups now take the preset's sidebar tone like code blocks do, instead of staying grey. In dark mode, menus, dialogs, buttons and fields follow it too, so they no longer sit darker than a Sand or Night page.
- **Window color on floating surfaces.** With only a window color set, the peeking sidebar, the auto-hide ribbon and the quiet vault name take that color instead of grey. With Whole window, Soft sidebar peek fades from it.
- **Whole window on phones and tablets.** With a preset, the page now takes the preset's ground, as on desktop.

### 中文
- 修复：配方覆盖到所有表面。引用、嵌入笔记和 Bases 分组像代码块一样随配方的侧栏色变化，不再停在灰色；深色模式下菜单、对话框、按钮和输入框也跟着变，不会比暖砂、夜航的页面还暗。
- 修复：只设了窗口背景色时，滑出的侧栏、自动隐藏的功能区和安静库名使用这个颜色，不再是灰色；「整窗」时柔和滑出也从这个颜色渐隐。
- 修复：手机和平板上「整窗」配合配方时，页面使用配方的底层颜色，和电脑端一致。

## 0.17.1 · 2026-11-06

### Changed
- **Presets are easier to tell apart.** Each one now has its own hue and depth: Paper cream, Sand tan, Sage green, Mist cool grey, Graphite warm grey by day and ink black by night, Night pale blue by day and navy by night. Before, Mist and Night looked the same by day, and most presets read as plain black by night.

### 中文
- 改进：「配方」之间更容易分辨。每套有了自己的色相和深浅：类纸奶黄、暖砂驼色、苔绿浅绿、雾灰冷灰，石墨日间暖灰、夜间墨黑，夜航日间浅蓝、夜间海军蓝。之前日间的雾灰和夜航几乎一样，夜间多数配方看起来都只是黑色。

## 0.17.0 · 2026-11-06

### Added
- **Preset.** Six ready-made palettes, each with a light and a dark side: Paper, Mist, Sand, Sage, Graphite and Night. While one is picked it sets the window background, page, sidebar and text colors; Off brings back your own. Paper and Graphite carry a fine grain drawn as SVG noise. Turn on Window background to see the ground; on phones and tablets the page and sidebar colors apply.

### 中文
- 新增：「配方」选项，六套现成配色，各有浅色和深色：类纸、雾灰、暖砂、苔绿、石墨、夜航。选中时由它决定窗口背景、页面、侧栏和正文颜色，选「关闭」恢复你自己的设置。类纸和石墨带一层细纹理（SVG 噪点）。打开「窗口背景」才能看到底层背景；手机和平板上页面色、侧栏色同样生效。

## 0.16.0 · 2026-11-06

### Changed
- **Window background on phones and tablets.** Its color now carries over instead of falling back to plain white or black: the sidebars take it, and with Whole window the page does too. The CSS background stays desktop only, the color is made opaque, and a page or sidebar color you set, or Pure black, still wins.

### 中文
- 改进：手机和平板上，「窗口背景」的颜色会沿用过来，不再只有白和黑：侧栏用这个颜色，「整窗」时页面也用。CSS 背景仍只在电脑端；颜色在手机上不透明；单独设置的页面色、侧栏色和「纯黑」选项优先。

## 0.15.1 · 2026-11-05

### Fixed
- **Window background in popout windows.** With Whole window on, a note moved to its own window keeps its solid page instead of turning the sidebar color. Settings and Browse windows no longer show the background either.
- **Tab bar with Frame.** With sidebars closed or Flat page on, the tab bar now shows the window background like the rest of the frame.
- **Stacked tabs with Whole window.** In a translucent window, stacked tabs keep solid pages, so overlapping notes no longer show through.
- **table-lines inner lines.** Lines between columns are single again in framed tables, matching the rows and frame.

### 中文
- 修复：「整窗」窗口背景下，拖到新窗口的笔记保持实底页面，不再变成侧栏色；独立的设置、社区浏览窗口也不再带背景。
- 修复：「边框」窗口背景下，侧栏全收起或开启「平铺页面」时，标签栏也透出窗口背景。
- 修复：「整窗」配合半透明窗口时，堆叠标签页的页面保持实底，前后笔记不再互相透出。
- 修复：表格外框样式下 table-lines 的列线变回单线，和行线、外框一样细。

## 0.15.0 · 2026-11-05

### Added
- **Window background.** A new option paints one background behind the whole window and clears the frame to show it, like Border's underlying background. Frame keeps the page on its own color; Whole window lets the page show it too. Pick a color for light and dark (lower its opacity to let a translucent window through), and optionally a CSS background on top, such as a gradient or a paper texture. Desktop only.

### 中文
- 新增：「窗口背景」选项，在整个窗口底下铺一层背景，边框区域变透明来透出它，类似 Border 的底层背景。「边框」时页面保留自己的底色，「整窗」时页面也透出背景。浅色、深色可分别选背景色（调低不透明度可透出半透明窗口），还可以叠一层 CSS background，比如渐变或纸纹纹理。仅电脑端。

## 0.14.0 · 2026-11-04

### Added
- **Wide tables grow.** A new option lets a table wider than the text spread to both sides only as far as it needs, up to the pane; wider still, it scrolls in place. Narrower tables stay as they are. Works in reading view and Live Preview with readable line length on; notes with table-wide keep their own width.

### 中文
- 新增：「宽表格自动加宽」选项。比正文宽的表格按需向两侧展开，最宽到页面宽度，再宽就在原地左右滑动；比正文窄的表格不变。阅读视图和实时预览都生效，需要开启「缩减栏宽」；用了 table-wide 的笔记保持自己的宽度。

## 0.13.0 · 2026-11-03

### Added
- **Tables fill the line width.** A new option makes every table as wide as the text, lining up with it on both sides. Notes with table-wide keep their own width.
- **Column lines in tables.** A new option draws hairlines between columns in every table, as col-lines does for one note.
- **Table header colors.** Colors has pickers for the table header text and background, for light and dark. They apply with framed and hairline tables.

### 中文
- 新增：「表格铺满行宽」选项，表格和正文一样宽、左右对齐；用了 table-wide 的笔记保持自己的宽度。
- 新增：「表格显示列线」选项，所有表格的列与列之间加细线，相当于每篇笔记都写上 col-lines。
- 新增：「颜色」里可以设置表头文字和表头底色，浅色、深色分开，两种表格样式都生效。

## 0.12.0 · 2026-11-03

### Changed
- **Framed tables.** Tables now sit in a hairline frame with round corners, with a washed header row and fainter lines between rows, in reading view and Live Preview. Cells read a little more loosely. The new "Hairline tables" option keeps the previous rows-only look.

### Added
- **Wide tables scroll.** In reading view a table wider than the line scrolls sideways in place instead of running off the page.
- **Readable tables on phones.** Columns keep a minimum width on phones, so a wide table scrolls instead of squeezing Chinese text to one or two characters a line.

### Fixed
- **table-lines with the frame.** The full-grid class no longer doubles the outer edges.

### 中文
- 调整：表格默认加上细外框和圆角，表头有浅色底，行与行之间的分隔线更淡，阅读视图和实时预览一致；单元格行距稍放松。想要原来只有横线的样子，可在设置里打开「表格只留横线」。
- 新增：阅读视图里比正文宽的表格可以左右滑动，不再撑出页面。
- 新增：手机上表格列有最小宽度，宽表格改为左右滑动，中文不会被挤成一行一两个字。
- 修复：开了外框后，table-lines 不再出现双层外边线。

## 0.11.1 · 2026-11-03

### Fixed
- **Sidebar edge stays visible beside the auto-hide ribbon.** With the left sidebar open, the revealed ribbon no longer covers the first few pixels of the sidebar on Windows and Linux, so markers on the file tree's left edge are no longer cut off.

### 中文
- 修复：Windows / Linux 下开启自动隐藏功能区时，展开的功能区不再盖住左侧栏最左边几像素，文件树左侧的小球等标记不再被裁掉。

## 0.11.0 · 2026-11-03

### Added
- **Heading colors.** Colors now has a picker for each heading level, H1 to H6, for light and dark. A picked color also wins over Colored headings; levels left empty keep their current look.

### 中文
- 新增：「颜色」里可以分别设置一到六级标题的颜色，浅色和深色分开设。设了的级别在开启「彩色标题」时也优先使用；没设的保持原样。

## 0.10.2 · 2026-11-03

### Fixed
- **No line above the vault switcher.** Obsidian's divider above the vault name at the bottom of the left sidebar is gone, as Still intended; before, it only disappeared with the quiet vault switcher option.

### 中文
- 修复：左侧栏底部库名上方的分隔线现在默认隐藏；以前只有开启「安静库切换器」时才会去掉。

## 0.10.1 · 2026-11-03

### Fixed
- **Floating page edge with one sidebar open.** The gap between the page and the window edge on the closed side now uses the frame color instead of a light strip, so the page's corner no longer looks chipped.

### 中文
- 修复：只开一侧侧栏时，页面卡片与另一侧窗口边之间露出一条浅色竖条，卡片圆角看起来缺了一块。现在空隙使用框架颜色。

## 0.10.0 · 2026-11-03

### Added
- **Sidebars stay put on phones.** A new option for Obsidian's Sliding sidebar: the sidebar stays underneath and the note slides off it as a rounded card.
- **Pull gestures as pills.** The pull-down command hint and the two-finger back/forward hint are rounded pills that fill with the accent color when releasing will act. The pull distance is unchanged.

### 中文
- 新增「手机侧栏推开笔记」选项：配合 Obsidian 的「滑动侧栏」，侧栏留在底层，笔记像圆角卡片一样被推开。
- 下拉执行命令、双指前进后退的提示改为圆角胶囊，松手即执行时变为强调色；下拉距离不变。

## 0.9.0 · 2026-11-03

### Added
- **Full-screen sidebars on phones.** A new option lets swiped-in sidebars cover the whole screen, with no strip of the note beside them. Narrow iPad windows (Split View, Slide Over) get the same; wide iPad windows keep the floating sidebar.

### 中文
- 新增「手机侧栏全屏」选项：滑出的侧栏铺满整屏，旁边不再露出一截笔记。iPad 分屏等窄窗口同样生效，宽窗口仍是浮动侧栏。

## 0.8.4 · 2026-11-02

### Fixed
- **Auto-hide ribbon on Windows and Linux.** The ribbon no longer closes before you can click the sidebar toggle. The window's drag area at the top no longer covers the revealed ribbon, and the top-left corner opens it too.

### 中文
- 修复：Windows、Linux 上开启「自动隐藏功能区」后，还没点到侧栏收起按钮功能区就先收回的问题。窗口顶部的拖动区域不再盖住展开的功能区，从左上角移入也能唤出。

## 0.8.3 · 2026-11-02

### Fixed
- **Settings and Community windows on Windows and Linux.** Content no longer slides under the hidden titlebar, and the plugin search box loses its extra left gap.
- **Dialogs on phones and tablets** use the mobile dialog background again; Settings keeps its own.
- **Quiet sidebar toolbar** no longer clips its first button in a narrow sidebar.
- **Graphite ink** underlines links being edited in source mode.
- **Images with a set width** keep that width when Images fill the line width is on.
- **Keyboard focus** keeps a peeking sidebar, the auto-hidden ribbon and the hidden vault name open, the same as hover.
- **Sidebar peek** no longer opens from the window buttons at the top edge.
- **Crowded tabs** give up the centering space before shortening their titles.
- **The hidden vault name** has a solid background, so the file tree no longer shows through it.
- **Justified text** leaves YAML frontmatter aligned to the start in source mode.

### 中文
- 修复：Windows、Linux 上设置与社区市场窗口内容被标题栏遮住，市场搜索框左侧多出空白。
- 修复：手机和平板上的弹窗背景；设置窗口保持自身配色。
- 修复：安静的侧栏工具栏在窄侧栏中首个按钮被裁切。
- 修复：「石墨墨色」下源码模式编辑中的链接没有下划线。
- 修复：开启「图片铺满行宽」时，指定宽度的图片被拉宽。
- 修复：键盘聚焦时，侧栏预览、自动隐藏的功能区和库名称会收起。
- 修复：鼠标移到窗口顶部按钮时误触发侧栏预览。
- 修复：标签较多时先收起居中留白，再缩短标题。
- 修复：隐藏的库名称浮现时，文件列表文字透出。
- 修复：开启两端对齐后，源码模式下 YAML 属性被两端对齐。

## 0.8.2 · 2026-11-02

### Fixed
- **The Settings window can be dragged again.** Dragging its top edge did nothing because the settings dialog covered the window's drag region. Settings content now stops below that bar, so dragging works at any scroll position.

### 中文
- 修复：设置窗口无法拖动的问题。现在按住顶部即可移动窗口，内容滚动后也一样。

## 0.8.1 · 2026-10-31

### Fixed
- **The left sidebar toggle stays at header height with Auto-hide ribbon on.** On Windows and Linux, and on macOS with a visible window frame, the ribbon's inherited top margin pushed the toggle down into the ribbon. The toggle now aligns with the header while keeping its own row above the ribbon icons.

### 中文
- 修复：开启「自动隐藏功能区」后，Windows、Linux 及使用可见窗口框架的 macOS 上，左侧栏收起按钮下移到功能区的问题。按钮现在与标题栏对齐，并保留与功能区图标的间距。

## 0.8.0 · 2026-10-28

### Added
- **Per-note typography.** Add `cjk` / `no-cjk`, `justify` / `no-justify` or `link-underline` / `no-link-underline` to a note's `cssclasses` to turn CJK typography, justified paragraphs or link underlines on or off for that note, in reading view and Live Preview. The note's class wins over the global option. An embedded note follows its own classes; inside a note that turns an option off, it stays off. Graphite ink keeps its link underlines.

### 中文
- 新增逐篇排版：在笔记 `cssclasses` 里写 `cjk` / `no-cjk`、`justify` / `no-justify`、`link-underline` / `no-link-underline`，可让这篇笔记单独开关中文排版、两端对齐和链接下划线，阅读视图和实时预览都生效，优先于全局设置。嵌入的笔记按自己的类显示；所在笔记关掉的选项，嵌入内容也保持关闭。「石墨」配色下链接仍保留下划线。

## 0.7.7 · 2026-10-28

### Fixed
- **`table-wide` and `img-wide` widen in Live Preview on phones and tablets.** The editor's wide line was computed from both mobile margin values and came out invalid, so blocks stayed at the text width; it now matches reading view.
- **"Images fill the line width" reaches standard Markdown and external images in reading view.** They stayed at their natural size there while Live Preview stretched them. Images with a set width keep it.

### 中文
- 修复：手机和平板的实时预览里，`table-wide`、`img-wide` 现在能正常加宽，与阅读视图一致。
- 修复：开启「图片填满行宽」后，阅读视图里的标准 Markdown 图片和外链图片也会填满行宽；指定了宽度的图片保持原宽。

## 0.7.6 · 2026-10-24

### Fixed
- **The left sidebar toggle no longer covers the first ribbon icon with Auto-hide ribbon on.** Without a hidden title bar (such as the native or Obsidian frame on Windows and Linux), Obsidian puts the toggle inside the ribbon; it now sits in its own row above the icons and slides in with the ribbon.

### 中文
- 修复：开启「自动隐藏功能区」时，左侧栏折叠按钮不再压住功能区第一个图标。窗口框架不是「隐藏」样式时（如 Windows、Linux 的原生框架或 Obsidian 框架），Obsidian 会把折叠按钮放进功能区；现在它单独占一行、位于图标上方，随功能区一起滑出。

## 0.7.5 · 2026-10-24

### Added
- **Active line highlight**, an optional faint wash on the focused editor's current text line. Quotes and code keep their backgrounds; moving the cursor or changing focus does not shift text.
- **Underline links**, an option for keeping note and web links underlined in reading and editing views. Both new options live under Reading and are off by default.

### Fixed
- **Keyboard focus on links in rendered notes is visible.** Tabbing to a link now draws an accent outline; mouse focus keeps the quiet appearance.

### 中文
- 新增「当前编辑行提示」：编辑器获得焦点时，当前正文行显示淡底色；引用和代码保留原有背景，切换光标和焦点不会挤动文字。
- 新增「链接常显下划线」：阅读和编辑视图中的笔记、网页链接可常显下划线。两项都位于「阅读」分组，默认关闭。
- 修复：渲染后的正文链接获得键盘焦点时显示强调色轮廓，鼠标操作保持安静外观。

## 0.7.4 · 2026-10-23

### Added
- **Quiet sidebar toolbar works on phones and tablets.** The buttons rest as dots; tap the dots to open them, then tap a button. Tapping elsewhere folds them back. The first tap only opens the row and never runs a button, the row keeps one height, and every button keeps a 44px touch target.

### 中文
- 新增：安静的侧栏工具栏支持手机和平板。按钮平时是小圆点，点一下展开，再点按钮执行；点别处收起。第一下只展开、不会误触按钮，行高不变，每个按钮保持 44px 点击区。

## 0.7.3 · 2026-10-22

### Fixed
- **`img-wide` widens Markdown and external images in reading view** (`![](url)`), not just attachments, so they match Live Preview.
- **An image with a set width stays at the text start under `img-wide`.** In Live Preview, a Markdown image such as `![|200](url)` was pushed left of the text.
- **A quote that opens a note** gets its rounded, padded top in Live Preview.

### Changed
- **`img-wide` with `img-grid`:** consecutive images form the grid and single images still widen. Before, `img-grid` turned `img-wide` off for the whole note.
- Tests: 3 new checks in `tests/blocks.e2e.mjs`, rendered in a real note.

### 中文
- 修复：`img-wide` 在阅读视图里也加宽 Markdown 和外链图片（`![](url)`），不只附件图片，与实时预览一致。
- 修复：`img-wide` 下设了宽度的图片保持在正文起点。实时预览里 `![|200](url)` 这类图片原来会被推到正文左侧外面。
- 修复：笔记开头的引用块在实时预览里也有圆角和上方留白。
- 变更：`img-wide` 与 `img-grid` 同时使用时，连续多图排成网格，单张图片仍然加宽。原来 `img-grid` 会让整篇笔记的 `img-wide` 失效。
- 测试：`tests/blocks.e2e.mjs` 新增 3 项真实渲染检查。

## 0.7.2 · 2026-10-22

### Added
- **`img-wide`** for a note's `cssclasses`: images without a set width spread wider than the text, up to the pane, as `table-wide` does for tables. `img-grid` wins where both are set.
- **`table-wide` covers embedded Bases** as well as Markdown tables.
- **`embed-strict`** for a note's `cssclasses`: note embeds lose their ground, bar, padding and title, so a note stitched together from `![[note#section]]` reads as one text. The link to the source still shows on hover.

### Fixed
- **Quotes in Live Preview match reading view**: the same rounded block with an inset bar, instead of a flat strip with the bar on its edge.
- **Code blocks in Live Preview** have the same hairline frame as in reading view.
- **Stacked tabs** have a hairline between spines again; in dark mode they had run together.
- Tests: 9 new checks in `tests/blocks.e2e.mjs`.

### 中文
- 新增 `img-wide`：写进笔记 `cssclasses` 后，没设宽度的图片可以比正文更宽，最宽到窗格边缘，和 `table-wide` 对表格的处理一样。与 `img-grid` 同时使用时以 `img-grid` 为准。
- `table-wide` 现在也加宽笔记里内嵌的 Bases。
- 新增 `embed-strict`：笔记里的嵌入去掉底色、竖线、内边距和标题，用 `![[笔记#章节]]` 拼成的长文读起来像一篇。鼠标移上去仍可跳转到原文。
- 修复：实时预览里的引用块与阅读视图一致，是带内缩竖线的圆角卡片，不再是竖线贴边的灰条。
- 修复：实时预览里的代码块和阅读视图一样有细线边框。
- 修复：堆叠标签页的各个标签之间恢复细线分隔，深色模式下不再糊成一片。
- 测试：`tests/blocks.e2e.mjs` 新增 9 项检查。

## 0.7.1 · 2026-10-22

### Added
- **`table-wide`** for a note's `cssclasses`: tables spread wider than the text, up to the pane, and the text keeps its width. A narrow table still lines up with the text; a wider one scrolls on its own. Needs Readable line length.
- **Example note**: `docs/Still example.md` shows the task states, table classes, callouts, footnotes and keys, with a `cssclasses` block to copy.

### Fixed
- **Indentation guides in notes follow Obsidian's setting** (Settings → Editor → Indentation guides). Still had hidden them, leaving only the active guide in the editor. The file tree still has none.
- Tests: 5 new checks in `tests/blocks.e2e.mjs`.

### 中文
- 新增 `table-wide`：写进笔记 `cssclasses` 后，表格可以比正文更宽，最宽到窗格边缘，正文宽度不变。窄表格仍与正文对齐，更宽的表格在自身范围内横向滚动。需要开启「可读行宽」。
- 新增示例笔记 `docs/Still example.md`：展示任务状态、表格类、callout、脚注和按键，并附可直接复制的 `cssclasses`。
- 修复：笔记里的缩进辅助线跟随 Obsidian 的「缩进辅助线」设置（设置 → 编辑器）。Still 原来把它隐藏了，编辑器里只剩当前缩进线。文件树仍不显示缩进线。
- 测试：`tests/blocks.e2e.mjs` 新增 5 项检查。

## 0.7.0 · 2026-10-22

### Added
- **Task states.** `[>]` forwarded, `[<]` scheduled, `[?]` question, `[!]` important, `[*]` star and `[-]` cancelled keep an open box with their own mark, and `[/]` in progress fills the box halfway. Obsidian drew all of them as done. Cancelled tasks are struck and faded. Other characters keep the checked box.
- **Table classes** for a note's `cssclasses`, named as in Minimal: `table-small`, `table-tiny`, `table-nowrap`, `table-numbers`, `row-alt`, `col-lines`, `table-lines` and `table-center`. They work in reading view and the editor.
- **Keys.** `<kbd>` is a framed key cap.
- **Canvas.** Cards use Still's hairline and corner radius, text cards drop the embed tint, the dot grid is fainter, and the toolbars match Still's menus. New option: **Plain Canvas background**.
- **Print and Export to PDF.** Headings stay with the text that follows, images and table rows are not split across pages, long code lines wrap, and fold and copy buttons are hidden.
- Tests: new `tests/blocks.e2e.mjs`.

### Fixed
- **Footnote markers no longer add space above their line.** Footnotes themselves are set in the secondary text color.

### 中文
- 任务状态：`[>]` 转出、`[<]` 已排期、`[?]` 疑问、`[!]` 重要、`[*]` 星标、`[-]` 取消保持空框并显示各自的标记，`[/]` 进行中把框填一半。Obsidian 原来把它们都显示成已完成。取消的任务加删除线并变淡；其他字符仍显示为勾选。
- 表格类：在笔记 `cssclasses` 里写 `table-small`、`table-tiny`、`table-nowrap`、`table-numbers`、`row-alt`、`col-lines`、`table-lines`、`table-center`（与 Minimal 同名），阅读视图和编辑器都生效。
- 按键：`<kbd>` 显示为带细框的键帽。
- Canvas：卡片使用 Still 的细线和圆角，文本卡片去掉嵌入底色，点阵更淡，工具栏与 Still 的菜单一致。新选项「Canvas 无点阵背景」。
- 打印和导出 PDF：标题不与下文分页，图片和表格行不跨页，长代码行自动折行，隐藏折叠和复制按钮。
- 脚注标记不再撑高所在行；脚注正文改用次要文字色。
- 测试：新增 `tests/blocks.e2e.mjs`。

## 0.6.9 · 2026-10-22

### Fixed
- **Colored highlights are easier to tell apart in light mode.** Obsidian 1.14's orange and yellow highlights (`==🟠text==`, `==🟡text==`) used Still's softened hues and looked the same; their washes are now brighter and further apart.

### 中文
- 浅色模式下的彩色高亮更好分辨：Obsidian 1.14 的橙色、黄色高亮原来沿用 Still 柔化后的色相，看起来几乎一样，现在两者更亮、色相拉开。

## 0.6.8 · 2026-10-20

### Changed
- **Quiet status bar has no resting line.** It stays hidden until the pointer nears the bottom center (a 256 × 32px band), then the pill fades in. When the pointer leaves, the pill fades out in place over 400ms instead of holding and then shrinking into the line.

### 中文
- 安静状态栏去掉了底部短线：平时完全隐藏，鼠标靠近底部中间（256 × 32px 的范围）时胶囊淡入；移开后原地 400ms 淡出，不再先停顿、再缩成短线。

## 0.6.7 · 2026-10-20

### Changed
- **Quiet status bar is easier to reach and slower to leave.** It opens when the pointer comes within about 24px above the resting line (48px to each side), and stays open 500ms after the pointer leaves before folding.

### Fixed
- **Quiet status bar keeps its surface in translucent windows.** The pill and the resting line are painted on a pseudo-element, so snippets that clear the status bar background no longer leave them transparent.
- Tests: new `tests/status-bar.e2e.mjs`.

### 中文
- 安静状态栏更容易唤出、收起更从容：鼠标到短线上方约 24px、左右各 48px 内就会展开；移开后停留 500ms 再收起。
- 半透明窗口下安静状态栏不再透明：胶囊和短线的底色改由伪元素绘制，清掉状态栏背景的 snippet 不会再把它变透明。
- 测试：新增 `tests/status-bar.e2e.mjs`。

## 0.6.6 · 2026-10-17

### Fixed
- **No frosted glass on mobile menus, prompts and suggestions.** Obsidian's mobile rules blurred them and left them 90% opaque on phones and tablets. They are now solid, as on desktop.
- **Image and PDF embed buttons** are an opaque chip without blur on every platform.
- **Dialogs keep Still's shadow** (the lit edge in dark mode) instead of core's, which replaced it whenever the backdrop was dimmed.
- **Mobile dark mode:** the base color steps climb in order again (pure black included: embeds and code no longer swap brightness), tags keep Still's lighter tint, and Plain tags stays plain. In mobile light mode the darkest step is Still's ink, not pure black.
- **Tablet dark mode:** the status area uses the tab strip's tone, as in light mode.
- **Inline code in the editor** has the same 5px corners as in reading view (it took the 10px code-block radius).
- **Graphite links** keep their hairline underline in the editor; it was drawn in the full text color. Bare URLs get the same underline offset.
- **Dark PDFs** no longer get core's 1px frame.
- Tests: 7 new checks in `tests/surfaces.e2e.mjs`.

### 中文
- 手机和平板上的菜单、命令面板、补全列表不再有毛玻璃：Obsidian 的移动端规则给它们加了模糊、只有 90% 不透明，现在和桌面一样是实底。
- 图片和 PDF 嵌入右上角的按钮：所有平台都改为不透明底、不模糊。
- 对话框保留 Still 的阴影（深色模式下的亮边）。原来只要背景变暗，就被核心阴影换掉。
- 移动端深色模式：底色阶梯恢复由暗到亮的顺序（纯黑模式下嵌入块和代码块的明暗不再颠倒），标签保持 Still 较淡的底色，「朴素标签」选项也恢复无底色。移动端浅色模式下最深一级用 Still 的文字色，而不是纯黑。
- 平板深色模式：顶部状态区与标签栏同色，和浅色模式一致。
- 编辑器里的行内代码圆角改为 5px，和阅读视图一致（原来用了代码块的 10px）。
- 石墨链接在编辑器里也是细线下划线（原来是正文色的实线）；裸链接的下划线偏移也一致了。
- 深色模式的 PDF 页面不再有核心加的 1px 边框。
- 测试：`tests/surfaces.e2e.mjs` 新增 7 项检查。

## 0.6.5 · 2026-10-17

### Fixed
- **Callout titles and icons are readable.** They used the raw callout hue, a fill color that fell to about 2:1 against the wash in light mode (note and info). Titles and icons now use the hue mixed halfway with the text color, 4.5:1 or better for every hue in both modes and both callout styles. The wash is unchanged.
- **Card callouts:** a long title no longer runs under the corner icon.
- **Unresolved links** draw their dotted underline and use the muted text color at full opacity. They were told apart by 0.6 opacity alone, below 3:1.
- **Faint small text** (inactive tabs, file tags, tree flairs, menu group titles, prompt instructions) uses the muted text color, which clears 4.5:1.
- **Table cells** use the theme's 7px / 12px padding in reading view and Live Preview. The padding tokens were declared but never read, so tables stayed at core's 4px / 8px.
- **Ribbon icons** are centred in the ribbon instead of touching the sidebar edge.
- Quiet vault switcher: the description now says Help is in the command palette. Obsidian binds no key to Help, so "Help stays on F1" was wrong.
- Removed the unused `--button-shadow` token; the header version is current.
- Tests: 4 new checks in `tests/content.e2e.mjs`; the ribbon check in `tests/surfaces.e2e.mjs` now asserts centring.

### 中文
- callout 标题和图标看得清了：原来直接用 callout 的色相，这是按底色调的颜色，浅色模式下 note、info 的标题对比度只有约 2:1。现在标题和图标用色相与正文色各半混合，所有颜色在深浅模式、两种 callout 样式下都达到 4.5:1 以上；底色不变。
- 卡片 callout：长标题不再压到右上角的大图标下面。
- 未解析链接：补上虚线下划线，改用次要文字色、不再半透明。原来只靠 0.6 的透明度区分，对比度不到 3:1。
- 小号淡色文字（非当前标签、文件标签、树状列表角标、菜单分组标题、命令面板提示）改用次要文字色，达到 4.5:1。
- 表格单元格在阅读视图和实时预览里都用主题的 7px / 12px 内边距。原来这两个变量声明了但没有被读取，表格一直是核心的 4px / 8px。
- 功能区图标在功能区里居中，不再贴着侧栏边缘。
- 安静的库切换器：说明改为「帮助可在命令面板搜索打开」。Obsidian 没有给帮助绑定快捷键，原来写的 F1 不对。
- 删除无效的 `--button-shadow` 变量；文件头版本号更新。
- 测试：`tests/content.e2e.mjs` 新增 4 项检查；`tests/surfaces.e2e.mjs` 的功能区检查改为断言居中。

## 0.6.4 · 2026-10-15

### Fixed
- **Quiet vault switcher is easy to click.** Reaching Settings revealed the vault name, but the 4px gap between the two (and the name being shorter than the button) dropped the hover, and the name vanished under the pointer on its way over. The whole vault foot now holds the hover once the pointer is in, and the name lingers for 300ms after the pointer leaves, still clickable. At rest its spot still lets the pointer through to the sidebar.
- Tests: added `tests/vault-foot.e2e.mjs` (4 checks, main window).

### 中文
- 安静的库切换器更好点了：原来鼠标到设置按钮时库名会出现，但往左移时会经过两者之间 4px 的空隙（库名也比按钮矮），悬停随即丢失，库名在鼠标到达前就消失了。现在鼠标进入后整条库栏都保持悬停；离开后库名停留 300ms，期间仍可点击。平时库名所在位置依然不挡侧栏。
- 测试：新增 `tests/vault-foot.e2e.mjs`（4 项检查，在主窗口运行）。

## 0.6.3 · 2026-10-14

### Fixed
- **Phone header buttons and navigation bar have a surface again.** With the floating navigation, Obsidian draws the header buttons, navigation bar, editing toolbar and prompt field as raised pills over the page. Still turned off core's frosted glass with `--raised: none`, which also removed their background, so icons sat on the text scrolling underneath and the navigation bar let it show through. They now keep an opaque tone (the sidebar grey in light mode, a lifted grey in dark and pure-black modes) with a hairline, still without blur or a halo.
- **Quick switcher and command palette on phones:** rows are touch-height (44px) with a 16px inset, instead of the compact desktop list that ran to the screen edge.
- **CJK typography on iOS:** paragraphs keep normal wrapping. WebKit's `pretty` rebalanced every line of a short paragraph, leaving a ragged column well short of the line width in reading view. Other platforms keep `pretty`.
- Tests: 4 new checks in `tests/surfaces.e2e.mjs`.
- Mobile checks now initialize phone and tablet layouts separately, load the file explorer before measuring it, and capture screenshots through CDP with a timeout.

### 中文
- 手机顶部按钮和底部导航栏恢复底色：开启浮动导航时，Obsidian 把顶部按钮、导航栏、编辑工具栏和搜索框画成浮在页面上的胶囊。Still 原来用 `--raised: none` 关掉毛玻璃，连底色也一起去掉了，按钮直接压在滚动的正文上，导航栏也会透出下面的文字。现在保留不透明底色（浅色用侧栏灰，深色和纯黑模式用浮起灰）加一圈细线，仍然不做模糊和光晕。
- 手机上的快速切换和命令面板：每行改为 44px 触控高度、左右留 16px，不再沿用贴边的桌面紧凑列表。
- iOS 上的中文排版：段落改回普通换行。WebKit 的 `pretty` 会把短段落的每一行都重新平衡，阅读视图里整段只排到约八成宽；其他平台仍保留 `pretty`。
- 测试：`tests/surfaces.e2e.mjs` 新增 4 项检查。
- 移动端检查分别初始化手机和平板布局，测量前加载文件列表，并改用带超时的 CDP 截图，避免后台窗口截图挂起。

## 0.6.2 · 2026-10-14

### Fixed
- **Image grids keep paragraph text in normal flow.** Consecutive images share a row without turning nearby text into narrow grid cells. Standard Markdown images work alongside attachment embeds, and narrow panes wrap the images without cropping.
- Image grids keep their row width when **Images fill the line width** is also enabled.
- The options reference now describes paragraph and list spacing as multiples of the text size, matching 0.6.1.
- Added `tests/image-grid.e2e.mjs`, using the actual Obsidian Markdown renderer with transient text and no note writes.

### 中文
- 图片网格保留正文的正常排版，不再把图片前后的文字挤进窄列；标准 Markdown 图片和附件嵌入均可并排，窄面板自动换行、不裁切。
- 同时开启「图片填满行宽」时，网格中的图片仍保持并排，不再恢复为全宽竖排。
- 选项文档中的段距、列表间距单位同步为正文字号的倍数。
- 新增 `tests/image-grid.e2e.mjs`，使用真实 Obsidian Markdown 渲染器及无文件绑定的临时文本验证，不改写笔记。

## 0.6.1 · 2026-10-14

### Fixed
- **Headings follow the text size.** Heading and note title sizes were in `rem`, and paragraph, heading and list spacing too. The root font size isn't the text size everywhere: popout windows set it to 15px while text stays at the font size setting, so an H3 came out smaller than body text there, and iOS scales it with the system text size. Headings are now in `em`, as in core, and spacing is a multiple of the text size. The Paragraph spacing and List item spacing sliders keep their values, which now mean multiples of the text size.
- **Card callouts: no extra gap under a nested callout.** When the last block in a card was a nested callout, its bottom margin added to the card's padding (33px below, 16px above). The large corner icon of a collapsed card callout is no longer cut off at the bottom.
- Tests: 5 new checks in `tests/content.e2e.mjs`.

### 中文
- 标题字号改为跟随正文字号：标题、笔记标题、段距、标题间距、列表间距原来用 `rem`，而根字号不一定等于正文字号——弹出窗口里根字号是 15px、正文仍是设置的字号，三级标题比正文还小；iOS 上根字号还会随系统字号变化。现在标题用 `em`（与 Obsidian 核心一致），间距按正文字号的倍数计算；「段落间距」「列表项间距」滑块保留原数值，含义变为正文字号的倍数。
- 卡片 callout 里最后一项是嵌套 callout 时，底部不再多出一段空白（原来下方 33px、上方 16px）；折叠的卡片 callout 右上角大图标不再被裁掉底部。
- 测试：`tests/content.e2e.mjs` 新增 5 项检查。

## 0.6.0 · 2026-10-14

### Added
- Option **CJK typography** (Style Settings → Still → Reading, off by default). Where Han characters meet Latin letters or digits with no space typed, the browser draws the customary eighth-em gap; the note's text is unchanged and a typed space is left alone. Reading view keeps a lone character off the last line of a paragraph and balances headings; the editor doesn't, so lines never reflow behind the caret. The default line height opens to 1.75, and the Line height slider still wins. Code, inline code and code blocks keep their exact spacing. An opening bracket at the start of a line sits flush when the font supports it (PingFang SC does; most Fangsong and Song faces don't).
- Option **Justified paragraphs** (Reading, off by default). Body text lines up on both edges in reading and editing views; headings, code blocks and table rows keep their alignment.
- Option **Dim images in dark mode** (Content, off by default). Note images rest at 75% opacity in dark mode and brighten under the pointer, like PDF pages; link favicons are left alone.
- Option **Outline guides** (Interface, off by default). Core's indentation guide, one hairline per heading level, in the outline view only; the branch under the heading the pointer is on darkens. The file tree stays guide-free.
- **Per-note classes**, set in a note's `cssclasses` and named as in Minimal: `wide` (1.35 × line width), `max` (the full pane), and `img-grid` (in reading view, images on consecutive lines share a row, uncropped).
- **Chinese option names and descriptions.** Every Style Settings option has `title.zh` and `description.zh`, shown when Obsidian's language is Chinese.
- Tests: `tests/settings.check.mjs` (fails if an option lacks a Chinese title or description), 19 new checks in `tests/content.e2e.mjs`, 4 in `tests/surfaces.e2e.mjs`.

### Changed
- **Requires Obsidian 1.14.0.** The pre-1.14 ribbon selector (`.mod-left`) is gone; the left ribbon is matched as `.mod-primary` only.

### Fixed
- **Sidebar header no longer jumps with the auto-hide ribbon in translucent windows.** The header now uses the open sidebar's own transition, so if a translucency snippet turns that transition off, the header jumps along with it instead of sliding back on its own.
- **Dark buttons lighten on hover.** `--interactive-hover` was darker than `--interactive-normal` in dark mode, so hovering a button barely changed it.
- **Reduced motion covers the ribbon shift.** The open sidebar and its header no longer slide when the ribbon comes out.
- The version in the `theme.css` header now matches the manifest.
- **Tables are hairline rows again.** Core draws the first and last columns' outer edges through `--table-column-first-border-width` and `--table-column-last-border-width`, which outranked Still's own rule, so every table kept a left and right frame in reading and editing views. Both are now 0.

### 中文
- 新增可选项「中文排版」（Reading，默认关闭）：中文与英文、数字相邻且没打空格时，浏览器自动画出约 1/8 字宽的间隙，笔记内容不变，已打的空格不受影响；阅读视图段尾不留单字、标题自动均衡断行，编辑视图不做，以免打字时前面的行跟着重排；默认行高放宽到 1.75，行高滑块仍然优先；代码保持原样。行首括号挤压需要字体支持（苹方可以，多数仿宋、宋体不行）。
- 新增可选项「两端对齐」（Reading，默认关闭）：正文在阅读和编辑视图中两端对齐，标题、代码块和表格行不受影响。
- 新增可选项「深色模式图片降亮」（Content，默认关闭）：深色模式下笔记图片平时 75% 不透明，鼠标移上去恢复，与 PDF 一致；链接图标不受影响。
- 新增可选项「大纲层级线」（Interface，默认关闭）：只在大纲面板里每级标题显示一条细线，鼠标所在标题下的分支加深；文件树不受影响。
- 新增按笔记生效的类（写在笔记属性 `cssclasses` 里，类名与 Minimal 一致）：`wide` 行宽 1.35 倍，`max` 铺满面板，`img-grid` 阅读视图中连续几行的图片排成一行、不裁切。
- 所有 Style Settings 选项加了中文名称和说明，Obsidian 界面为中文时显示。
- 最低版本改为 Obsidian 1.14.0，去掉 1.14 之前的功能区选择器（`.mod-left`），只认 `.mod-primary`。
- 修复透明窗口里自动隐藏功能区时，侧栏顶部图标先右跳再滑回：标题栏改为跟随侧栏自己的过渡，透明 snippet 关掉侧栏过渡时两者一起移动。
- 深色模式按钮悬停改为变亮（原来比常态更暗，几乎看不出反馈）。
- 系统开启「减弱动态效果」后，功能区滑出时侧栏和标题栏不再滑动。
- 表格恢复为只有横向细线：核心通过两个变量画首列左边线和末列右边线，优先级高于 Still 自己的规则，阅读和编辑视图里每张表都多了左右外框，现在两个变量设为 0。
- 测试：新增 `tests/settings.check.mjs`（缺中文名称或说明就报错），`tests/content.e2e.mjs` 新增 19 项、`tests/surfaces.e2e.mjs` 新增 4 项检查。

## 0.5.5 · 2026-10-10

### Fixed
- **Sidebar peek closes again after a click inside.** Clicking in a peeking sidebar makes its view the active leaf, and that leaf stays active after the pointer leaves. Still kept the panel open for as long as the leaf was active, so it never slid away. It now stays open only while focus is inside it (typing in a field), and parks as soon as the pointer leaves otherwise. Two new checks in `tests/surfaces.e2e.mjs`.

### Changed
- **Auto-hide ribbon and peek panel read as one drawer.** With *Soft sidebar peek* on, the revealed ribbon kept its own gray surface (`--background-secondary`) beside the page-colored panel, so it stood apart as a separate column that started below the header. The ribbon surface now takes the panel's color in both peek styles, as in Baseline. Ribbon icons are at full opacity (core's default is 0.85), also as in Baseline. New check in `tests/surfaces.e2e.mjs`.

### 中文
- 自动隐藏的功能区与侧栏抽屉融为一体：开启「Soft sidebar peek」时，滑出的功能区仍用自己的灰色底（`--background-secondary`），旁边的侧栏却是页面色，功能区看起来是单独一条、而且从标题栏下方才开始。现在功能区底色跟随侧栏面板，两种 peek 样式下都一致，与 Baseline 相同；功能区图标改为不透明（核心默认 0.85），也与 Baseline 一致。`tests/surfaces.e2e.mjs` 新增一条检查。
- 修复折叠侧栏悬停展开后不收回：在展开的侧栏里点一下，里面的视图就成了当前活动视图，鼠标移开后仍然是活动状态；Still 之前按"视图是否活动"保持展开，所以面板一直停在页面上。现在只在面板内有焦点（比如正在输入框里打字）时保持展开，否则鼠标离开就收回。`tests/surfaces.e2e.mjs` 新增两条检查。

## 0.5.4 · 2026-10-09

### Fixed
- **Mobile view switcher is opaque again.** The list that opens from a drawer's view selector was transparent, so the drawer's content showed through it, and its padding was cleared, so the last view sat under the selector button. It now uses the drawer surface and keeps core's vertical padding.

### 中文
- 修复移动端侧栏视图切换列表透明：点开侧栏底部的视图选择器后，列表是透明的，能透出下面的面板内容；内边距也被清零，最后一项压在选择按钮下面形成重影。现在列表使用侧栏底色，并保留 Obsidian 核心的上下内边距。

## 0.5.3 · 2026-10-09

### Changed
- **Ribbon matches Baseline.** Tiles are now 32px hit areas, 4px apart and 12px from the window edge (were 28×24, 6px apart), starting flush under the header line. With *Auto-hide ribbon* on, revealing the ribbon beside an open sidebar slides the sidebar's content right by the ribbon's width (less 8px) instead of laying the icons over the file tree, and the header gives the same amount back so the window controls and toolbar stay put. The ribbon surface added in 0.5.2 now applies only when the sidebar is collapsed and the ribbon floats over the page. Two new checks in `tests/surfaces.e2e.mjs`; the 0.5.2 check now covers the collapsed case.

- **Darker secondary text and icons, as in Baseline.** `--text-muted` goes from `#8e8e90` to `#4d4d4d` in light and from `#9b9b9b` to `#ababab` in dark; `--text-faint` from `#a0a1a8` to `#939393` and from `#65645f` to `#7a7a7a`. Ribbon icons, file-tree names, header icons and secondary labels follow. Inactive sidebar tab icons stay one step lighter (faint), as they do in Baseline. The *Secondary text* option in Style Settings still overrides `--text-muted`.

### 中文
- 次要文字和图标颜色调深，与 Baseline 一致：`--text-muted` 浅色由 `#8e8e90` 改为 `#4d4d4d`，深色由 `#9b9b9b` 改为 `#ababab`；`--text-faint` 浅色由 `#a0a1a8` 改为 `#939393`，深色由 `#65645f` 改为 `#7a7a7a`。功能区图标、文件树名称、标题栏图标和次要标签随之变深；侧栏里未选中的标签图标仍用浅一档（faint），与 Baseline 相同。Style Settings 的「Secondary text」仍可覆盖 `--text-muted`。
- 功能区对齐 Baseline：图标改为 32px 点击区、间距 4px、距窗口左缘 12px（原 28×24、间距 6px），顶部紧贴标题栏线。开启「自动隐藏功能区」后，侧栏展开时悬停左缘，侧栏内容整体右移（功能区宽度减 8px），不再让图标压在文件树上；标题栏同步回退相同距离，红绿灯和工具栏位置不变。0.5.2 加的功能区底色只在侧栏折叠、功能区浮在页面上时使用。`tests/surfaces.e2e.mjs` 新增两条检查，并让 0.5.2 的检查覆盖折叠场景。

## 0.5.2 · 2026-10-09

### Fixed
- **Auto-hide ribbon over an open sidebar.** A translucency snippet repaints `.workspace-ribbon` with a near-clear tint and `!important`, so Still's own ribbon background never applied. Hovering the left edge slid the icons over the file tree, with chevrons, labels and indent ticks showing through. The ribbon now carries an opaque surface on its `::after` pseudo-element (the same approach the peek panel uses), with a 10px feather on the page-facing edge. Collapsed-sidebar drawers look the same as before. New check in `tests/surfaces.e2e.mjs`.

### 中文
- 修复「自动隐藏功能区」：在侧栏已展开时悬停左缘，功能区图标会叠在文件树上，箭头、文字和缩进刻度都透出来。原因是透明窗口 snippet 用 `!important` 把功能区背景刷成近乎透明，Still 自己设的背景不生效。现在背景改画在 `::after` 伪元素上（与折叠侧栏面板同一做法），页面一侧有 10px 羽化；折叠侧栏的抽屉形态不变。`tests/surfaces.e2e.mjs` 新增一条检查。

## 0.5.1 · 2026-10-08

### Added
- Option **Colored headings** (Style Settings → Still → Content, off by default). Each heading level gets its own hue, from red at H1 to purple at H6, in reading and editing views. Hues are mixed 75/25 with the text color to stay readable in light and dark. H4 and H6 are colored too, although Still keeps their `--h4-color` and `--h6-color` muted.
- Option **Soft sidebar peek** (Style Settings → Still → Interface, off by default). A collapsed sidebar that slides in now sits on the page color and feathers out past its inner edge with a 144px gradient, instead of a shadowed slab. The panel stays opaque under its own content, and there is no filter or blur.
- Two checks in `tests/content.e2e.mjs`: headings keep the text color by default, and all six levels get distinct hues with the option on. Two more cover the soft peek: the shadowed slab stays by default, and the option swaps it for the gradient fade on the page-facing edge.

### 中文
- 新增可选项「Soft sidebar peek」（Style Settings → Still → Interface，默认关闭）：折起的侧栏临时展开时，用页面底色并向页面一侧羽化 144px，不再是带阴影的实色板；面板内容下仍然不透明，不用滤镜。
- 新增可选项「Colored headings」（Style Settings → Still → Content，默认关闭）：H1 到 H6 各有一种颜色，从红到紫，阅读和编辑视图都生效；H4、H6 也上色。
