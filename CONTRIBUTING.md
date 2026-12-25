See [.github/CONTRIBUTING.md](.github/CONTRIBUTING.md) for this fork's upstream contributing guide.

For changes specific to how StuxAPIs hosts this fork (branding, release files, deployment), open a pull request against this repo directly.

## Branches and going live

- **`master` is what's live.** Nothing is pushed to it directly: it only changes when a pull request from `staging` is merged.
- **`staging` is the last check before live.** It only changes when a pull request from `test` is merged.
- **Work happens on `test`**, or on a branch off `test` that's merged back into it. Releases are committed and tagged on `test`; `commit.sh` / `commit.bat` refuse to run on `staging` or `master`.
- **Going live:** push `test` with its tag (`git push origin test --tags`), open a pull request into staging (`gh pr create --base staging --head test`), check staging once it's merged, then open one from staging into master (`gh pr create --base master --head staging`). Both pull requests need CI to pass and are reviewed and merged by Leo.

## Tests in Safari's engine (WebKit) on Windows

The frontend's Playwright tests (`apps/frontend/e2e`) run in Chromium by default, and CI only runs Chromium. Two environment variables change that, both read by `apps/frontend/playwright.config.ts`:

- `TEST_BROWSER`: `chromium` (the default), `webkit` (Safari's engine) or `firefox`.
- `TEST_PORT` and `TEST_HOST`: where the dev server is (default `localhost:4321`). A dev server already running there is reused, outside CI.

Playwright's Windows WebKit has gaps, so on Windows run WebKit inside WSL (the Ubuntu install on Leo's machine already has Node 22 and WebKit's system libraries). WSL can't run this checkout's Windows builds of esbuild, rollup and friends, and Astro allows only one dev server per project, so start the dev server on Windows and point the WSL run at it:

1. On Windows, in `apps/frontend`: `pnpm run dev --port 4400 --host 0.0.0.0`. Allow Node through the firewall if asked.
2. In Ubuntu (`wsl -d Ubuntu`), from `/mnt/a/.../GithubStats/apps/frontend`, once: `node ../../node_modules/@playwright/test/cli.js install webkit`.
3. Then, still in Ubuntu: `TEST_BROWSER=webkit TEST_HOST=$(ip route | awk '/default/{print $3}') TEST_PORT=4400 node ../../node_modules/@playwright/test/cli.js test --output=/tmp/gs-webkit-results`. The `ip route` part is the Windows host's address as WSL sees it.

The Chromium run on Windows can use the same server: `TEST_PORT=4400 pnpm exec playwright test`.

Things to know:

- Safari still downloads lazy images that are `display: none`, so the docs' dark-mode test skips its "the hidden light copies are never requested" check in WebKit. Visitors still see the right copy; Safari just downloads both.
- To make a request fail in a test, `page.route` works for fetches in both engines, but not for media requests in WebKit: make the file genuinely missing instead.
- WebKit in WSL draws in software and reads files from a Windows drive, so it's slow. Rerun a test that times out on its own with `--workers=1` before calling it an engine bug.
- For a Safari-like window by hand, run `epiphany http://<Windows host address>:4400/frontend/` in Ubuntu (GNOME Web, on the same engine). It opens on the Windows desktop.
- None of this replaces a real iPhone or Mac: check those too for anything visual or touch-related.

## Versioning

This project uses [Date Versioning](https://datevers.ing). To release:

1. Add a `## vYY.MM.DD` entry at the top of `CHANGELOG.md`, with its sections in this order: Added, Changed, Fixed, Removed, Security, Deprecated.
2. Set `VERSION.md` to the same bare version (no `v`): today's **UTC** date as `YY.MM.DD`, or `YY.MM.DD-1`, `-2`… for later releases the same UTC day. Never a future date. Use UTC, not local time: just after midnight in the UK it is still the previous day in UTC.
3. Run `bash tests/version.sh`.
4. Run `./commit.sh` (or `commit.bat` on Windows). It checks the version, commits and tags `vYY.MM.DD`, and never pushes.
