# Installing StudyMath

Back up the target space first. These files contain executable Space Lua and JavaScript. Review them before installing. For SilverBullet Server, use the folder for one space inside the data volume. You should see Markdown pages there.

## Choose one method

- From a checkout, run [the installer for your OS](../README.md#try-it) with the space folder. The installer refuses to overwrite an existing copy.
- For a manual install from source, copy `extensions/StudyMath/StudyMath.md` and `extensions/StudyMath/StudyMath/` together into the space's `Library/` directory. Preserve the project license and third-party notices when redistributing.
- For a ZIP created with `npm run package`, unpack the ZIP directly into `Library/`. Do not put the entire repository in the space.

The final structure should look like this.

```text
Library/
├── StudyMath.md
└── StudyMath/
    ├── math.mjs
    ├── normalize.mjs
    ├── paste.mjs
    └── vendor/katex/
        ├── katex.mjs
        ├── katex.min.css
        ├── LICENSE
        └── fonts/
```

## Docker

Check the container name and the space's actual folder in your server settings. The example below assumes a container named `my-silverbullet` with a space at `/data/spaces/example`. The space's display name and folder may differ.

Run these commands from a checkout after confirming that the destination has no StudyMath files. For an existing copy, use the upgrade instructions below.

```sh
docker exec my-silverbullet mkdir -p /data/spaces/example/Library
docker cp extensions/StudyMath/StudyMath my-silverbullet:/data/spaces/example/Library/
docker cp extensions/StudyMath/StudyMath.md my-silverbullet:/data/spaces/example/Library/
```

Ensure the server user can read the installed files. The directory must be on persistent storage. See [SilverBullet server configuration](https://docs.silverbullet.md/Administration/Server/Configuration).

## Verify

Reload the editor after the files have synchronized. Try `$x^2$` on a fresh line and move the cursor away. Paste `\(x^2\)` as plain text. It should become the same Markdown. See the [sample page](../extensions/StudyMath/tests/fixtures/demo.md).

## Upgrade or uninstall

Move the two installed entries out of the space and keep a backup. To upgrade, install the new pair together. Reload all tabs for the space to clear old listeners. Your equations remain in the notes as Markdown.
