# UILanguage · 中英文界面

Switch SilverBullet's editor controls between Simplified Chinese and English with the **中 EN** button next to the top toolbar. The highlighted side indicates the current language. The first visit defaults to Chinese. Clicking the button toggles immediately, including settings that are already open.

## 安装和使用

1. 将 `UILanguage.md` 和 `UILanguage/` 一起复制到目标空间的 `Library/`，或把独立的 UILanguage ZIP 解压到该目录。此插件不依赖 StudyMath。
2. 同步完成后刷新页面。点击右上角的 **中 EN** 切换语言，高亮的一侧代表当前语言。也可用 Tab 聚焦后按空格键。
3. 按 Ctrl + 逗号打开设置，按 Ctrl + / 打开命令面板。命令列表保留英文原名和快捷键，请用英文原名搜索命令。

选择保存在此浏览器、此网站和空间路径对应的 localStorage 内，不写入笔记或服务器。首次使用默认简体中文。浏览器禁用本地存储时，仅在当前页面生效。

## Installation

Copy `UILanguage.md` and the matching `UILanguage/` directory together into the space's `Library/` folder, or unpack the standalone ZIP there. Reload the editor after synchronization. To uninstall, remove those two entries and reload open tabs. The repository's StudyMath installers only install StudyMath.

## Scope and limitations

- Covers toolbar hints, navigation, search, common tree menus, in-page find, workbench tabs, configuration labels and explanations. The command picker shows Chinese descriptions alongside the original English command names. Command matching still uses the original names.
- This browser extension only runs inside a loaded space. Login, dashboard, external library descriptions, log output, custom commands and unmapped dialogs may appear in English.
- The extension matches known UI controls and original strings in SilverBullet 3.0.1. It never calls a translation service. Page titles, notes, input values and shortcut assignments are out of scope.
- A space update or theme may change controls. Add a regression test for changed selectors before releasing. See [development](../../docs/development.md).
