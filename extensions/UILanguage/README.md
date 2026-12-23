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
- The space ZIP only runs in a loaded editor. External library descriptions, logs, custom commands and unmapped dialogs may appear in English.
- The extension matches known UI controls and original strings in SilverBullet 3.0.1. It never calls a translation service. Page titles, notes, input values and shortcut assignments are out of scope.
- A space update or theme may change controls. Add a regression test for changed selectors before releasing. See [development](../../docs/development.md).

## Dashboard

SilverBullet 3.0.1 的登录页和管理面板独立加载，不执行空间内的脚本。可选的 [Nginx 配置](dashboard/default.conf) 仅在本机管理页面和统一登录页的 HTML 中加入[语言脚本](dashboard/ui-language.js)。管理面板和登录页共用语言偏好，各笔记空间仍单独保存偏好。管理脚本不包含在空间 ZIP 中。

在仓库根目录使用 Docker、Python 和 Playwright Chromium 运行。第一条命令执行自动回归并关闭测试环境。第二条命令在 localhost 的 3396 端口保留一个可试用的临时环境，并打印一次性账号信息和关闭命令。

```sh
python extensions/UILanguage/tests/dashboard.py
python extensions/UILanguage/tests/dashboard.py --preview
```

预览使用独立的 Docker 网络和内存数据目录。停止后会丢弃所有测试数据。不要输入真实账号、密钥或笔记。用户名 Settings 和空间名 Save 用于验证同名界面文字的翻译不会覆盖用户数据。

This optional integration is for loopback HTTP with Docker DNS. It expects a private upstream named `silverbullet:3000` and Nginx with the substitution module. Mount the reviewed dashboard directory read-only at `/opt/dashboard` and its `default.conf` at `/etc/nginx/conf.d/default.conf`. Only publish the proxy port on loopback. Do not load login scripts from a writable note space. See the [test launcher](tests/dashboard.py) for an isolated example. The proxy handles all requests, but only filters Dashboard and central login HTML. It is not a public TLS deployment template.

The top-bar switch covers login, navigation, common settings, profile, user and space controls, and status tabs. Some errors, external identity-provider flows and dynamic messages may remain in English. Test again after SilverBullet updates as the script tag and DOM selectors can change.
