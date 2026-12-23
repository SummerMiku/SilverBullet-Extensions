# SilverBullet Extensions

[English](README.md) · [安装指南](docs/installation.md) · [兼容性](docs/compatibility.md)

为 [SilverBullet](https://github.com/silverbulletmd/silverbullet) 编写的独立扩展集合。各插件可以单独安装，无需修改 SilverBullet 源码。

## UILanguage · v0.1.0 测试版

点击编辑器右上角的 **中 EN**，即时切换中文和英文。每个浏览器会按空间记住选择。将 [UILanguage](extensions/UILanguage/) 下的入口页面和同名目录复制到目标空间的 Library 目录，刷新后即可使用。下方的安装脚本仅安装 StudyMath。

登录页和管理面板独立加载。可用临时管理员账号试用[本机 Dashboard 汉化](extensions/UILanguage/README.md#dashboard)。

## StudyMath · v0.1.0 测试版

从 ChatGPT 或网页复制包含数学公式的段落后，StudyMath 会识别剪贴板中的 LaTeX，并把公式保存为可编辑的 Markdown。插件自带 KaTeX 和数学字体，渲染时无需访问外部 CDN。

| SilverBullet 3.0.1 原始效果 | 安装 StudyMath 后 |
| --- | --- |
| ![未安装时的公式源码](docs/assets/studymath/before.png) | ![安装后的行内公式、分数和根号](docs/assets/studymath/after.png) |

两张截图使用同一篇[公开示例](extensions/StudyMath/tests/fixtures/demo.md)。将光标移入公式可编辑源码，移开后查看排版效果。

### 安装

下载并解压本仓库，在项目根目录执行适合自己系统的命令。把示例路径换成实际存放 Markdown 笔记的空间目录。

**Windows PowerShell**

```powershell
./scripts/install.ps1 -Space 'C:\Notes\MySpace'
```

**Linux 或 macOS**

```sh
sh scripts/install.sh "$HOME/Notes/MySpace"
```

也可以将 [extensions/StudyMath](extensions/StudyMath) 里的 `StudyMath.md` 和同名目录 `StudyMath/` 一起复制到目标空间的 `Library/` 中。Docker 用户请先核对[空间路径](docs/installation.md#docker)。安装后刷新 SilverBullet。

### 使用

在代码块外粘贴下面的纯文本，把光标移到另一段。

```text
半径为 \(r\) 的圆，其面积为

\[A=\pi r^2\]
```

行内公式会存成 `$r$`，独立公式的上下各有一行 `$$`。网页富文本需要保留可识别的 TeX 源码。只有图片或排版后的零散字符时，插件无法恢复原公式。

本版已在 SilverBullet Server 3.0.1-slim 和桌面 Chromium 上验证。富文本粘贴依赖当前编辑器的内部接口，升级后建议先在测试空间验证。

[插件说明](extensions/StudyMath/README.md) · [更新记录](extensions/StudyMath/CHANGELOG.md) · [开发指南](docs/development.md)

## 许可

本项目采用 [MIT 许可证](LICENSE)。KaTeX 和 Silverbullet Math 的许可及来源见[第三方声明](THIRD_PARTY_NOTICES.md)。本项目由社区独立维护。
