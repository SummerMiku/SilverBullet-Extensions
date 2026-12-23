# Working in SilverBullet Extensions

- Keep each extension independently installable. Keep rendering, clipboard integration and pure transformations separate.
- Never copy a personal space, authentication data, browser state, or server configuration into the source tree. Use synthetic fixtures only.
- Develop in a disposable space. Do not update a user's installed extension without a separate request.
- Run `npm test` and `npm run package` after runtime changes. Run `python scripts/browser-smoke.py` for editor or paste changes.
- Check archive contents, licenses and the staged diff before publishing. Update both readmes when the user-facing workflow changes.
