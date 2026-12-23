# SilverBullet Extensions

[简体中文](README.zh-CN.md) · [Installation](docs/installation.md) · [Compatibility](docs/compatibility.md)

A collection of independent extensions for [SilverBullet](https://github.com/silverbulletmd/silverbullet). Install only the extensions you use. This repository contains no notes or server configuration.

## UILanguage · v0.1.0 beta

Switch between Simplified Chinese and English with **中 EN** in the editor toolbar. The browser remembers your choice for each space. Copy the entry page and the matching folder from [UILanguage](extensions/UILanguage/) to your space’s Library directory. The installation scripts below are specific to StudyMath.

Account login and the management Dashboard load separately. Try the [optional local Dashboard integration](extensions/UILanguage/README.md#dashboard) with a disposable admin account.

## StudyMath · v0.1.0 beta

Paste an explanation from ChatGPT or a web page into SilverBullet and keep its equations editable. StudyMath renders inline and display math with a bundled copy of KaTeX. It can recover TeX from supported rich clipboard formats while leaving ordinary prose and code to SilverBullet.

| SilverBullet 3.0.1 | With StudyMath |
| --- | --- |
| ![Sample mean and standard error in Markdown](docs/assets/studymath/before.png) | ![The same page with inline math and typeset fractions](docs/assets/studymath/after.png) |

Both screenshots use the same [sample page](extensions/StudyMath/tests/fixtures/demo.md). The editor shows the source when you move the cursor into a formula.

### Try it

From the repository root, pass the folder containing your space's Markdown pages to one installer.

**Windows PowerShell**

```powershell
./scripts/install.ps1 -Space 'C:\Notes\MySpace'
```

**Linux or macOS**

```sh
sh scripts/install.sh "$HOME/Notes/MySpace"
```

For Docker volumes or manual installation, see the [installation guide](docs/installation.md). Reload SilverBullet, then paste this sample as plain text outside a code block.

```text
The area of a circle of radius \(r\) is

\[A=\pi r^2\]
```

StudyMath turns the inline expression into `$r$` and the area into a block enclosed by two separate `$$` lines. Images without TeX source require a separate OCR tool.

[StudyMath guide](extensions/StudyMath/README.md) · [Changelog](extensions/StudyMath/CHANGELOG.md) · [Development](docs/development.md)

## License

[MIT](LICENSE). See [third-party notices](THIRD_PARTY_NOTICES.md) for KaTeX and Silverbullet Math credits. This is an independent project.
