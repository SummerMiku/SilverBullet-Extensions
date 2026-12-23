# Development

Keep a test space separate from personal notes. Only synthetic documents belong in fixtures and screenshots.

## Test and package

Run from the repository root with Node.js 20 or later. The unit suite uses the built-in test runner and the renderer bundled with the extension.

```sh
npm test
npm run package
```

The packager verifies the SHA-256 digests in [assets.json](../scripts/assets.json) and copies an explicit list of runtime files, licenses and notices into an isolated staging directory. It uses tar.exe on Windows or zip on macOS and Linux. The archive is written to `dist/StudyMath-v0.1.0.zip`.

## Browser regression

Use Python 3.10+, Playwright, Chromium, and a local Docker engine. The test uses a disposable, loopback-only container. It never mounts your notes.

```sh
python -m pip install playwright
python -m playwright install chromium
docker pull ghcr.io/silverbulletmd/silverbullet:3.0.1-slim
npm run package
python scripts/browser-smoke.py
```

The test loads a control space and a second space containing the ZIP. It checks the seven equations in the fixture, pastes six more with three clipboard formats, exercises undo and redo, and checks the Markdown and all thirteen equations after reload.

Screenshots go to `output/playwright/`. Inspect them before replacing the curated examples in `docs/assets/studymath/`.

## UILanguage

The packager also writes an independent UILanguage ZIP in dist. The browser smoke test loads it in a separate space, checks both languages and persistence, tests narrow viewports, and verifies that pages named like interface labels retain their names. Keep human-readable UI strings in the locale module and restrict DOM matching to interface controls.

## Updating KaTeX

Verify a pinned npm tarball against the registry integrity field. Copy the module, stylesheet, WOFF2 fonts and original license from that distribution. Update the manifest, compatibility table and notices together. Review all new third-party files before committing.
