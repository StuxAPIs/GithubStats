# Changelog

All notable changes made in the StuxAPIs fork of GitHub Stats Extended are
documented here, tracking this fork independently of upstream's own release
history. For upstream history, see
[stats-organization/github-stats-extended](https://github.com/stats-organization/github-stats-extended).

Each release's sections follow a fixed order: Added, Changed, Fixed, Removed, Security, Deprecated. This project adheres to [Date Versioning](https://datevers.ing) since v26.10.23 (`YY.MM.DD`, the UTC release date, with `-1`, `-2`… for later releases the same day); earlier releases used [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

Started at v3.0.0 rather than v1.0.0 — this fork's git history carries
upstream's own release tags up through v2.1.5, so anything in the v1.x/v2.x
range would collide with an existing tag.

## v26.12.25

### Added

- The frontend's Playwright tests can run in Safari's engine (WebKit) or Firefox: `TEST_BROWSER=webkit` (or `firefox`) picks the engine, and `TEST_PORT` / `TEST_HOST` point the run at a dev server that's already running, for example one on Windows from inside WSL. Chromium stays the default and what CI runs. CONTRIBUTING's new "Tests in Safari's engine (WebKit) on Windows" section explains the WSL setup

### Changed

- The docs' dark-mode test skips one check in WebKit: Safari still downloads lazy images that are `display: none`, so the hidden light copies of the pin and gist previews are fetched there. Visitors still see the right copy. Its other checks run in both engines

## v26.11.15

### Changed

- Releases now go live in two steps, each through a pull request: `test` into `staging`, then `staging` into `master`. `staging` is a new branch made from `master`, and nothing is pushed to `staging` or `master` directly. `commit.sh` / `commit.bat` refuse to run on `staging` or `master`, and print the push command and both `gh pr create` commands. CI also runs on `staging`. CONTRIBUTING's "Branches and going live" section and the README describe it

## v26.11.06-3

### Fixed

- CI's code checks pass: `DISCORD_EMBED_MAX_BYTES`, `DISCORD_COLOUR` and `SITE_NAME` (`apps/frontend/src/discordEmbed.ts`) and `THEME_COLOUR` (`apps/frontend/src/headTags.ts`) are no longer exported, since only their own files use them, and knip rejects unused exports

## v26.11.06-2

### Fixed

- `CHANGELOG.md` and `README.md` are formatted with Prettier again, so CI's code checks pass: the v26.11.06-1 additions, and older changelog entries that had no blank line after their headings

## v26.11.06-1

### Changed

- CI (`.github/workflows/ci.yml`) also runs on pushes to `test`
- `commit.sh` and `commit.bat` end by saying to push `test` and open a pull request into `master`
- README (Versioning) and CONTRIBUTING (a new Branches section) describe the `test` branch flow: work and releases happen on `test`, and reach `master` only through a reviewed pull request that needs CI to pass

## v26.11.06

### Changed

- The README's header links StuxAPIs' own instance (githubstats.stuxapis.net) instead of a bare "Hosted by stuxapis.net", with a note that its examples use upstream's public instance and how to use StuxAPIs' instead
- The changelog intro gives the fixed section order (Added, Changed, Fixed, Removed, Security, Deprecated) instead of citing Keep a Changelog, whose order differs

## v26.10.23

### Added

- A Discord component embed (custom link preview) in the `<head>` of the card wizard and docs pages, left out of 404 pages, with `discordEmbed.test.ts` covering it
- A full favicon set: `favicon.ico`, `apple-touch-icon.png`, `site.webmanifest` with 192, 512 and maskable icons, linked on every page through one shared list
- `tests/version.sh`, which checks that `VERSION.md` is a valid Date Version, a real calendar date not in the future, and the same as the newest entry in this changelog

### Changed

- Switched from Semantic Versioning to [Date Versioning](https://datevers.ing): releases are numbered by their UTC release date as `YY.MM.DD`, with `-1`, `-2`… for later releases the same day. This release follows v3.0.6
- `commit.sh` and `commit.bat` refuse a `VERSION.md` that isn't a valid Date Version or is dated in the future (UTC), and warn when it's dated before today
- Replaced the old `logo192.png`, `logo512.png` and `manifest.json` with the new icon files
- `README.md` and `CONTRIBUTING.md` describe Date Versioning and the release steps

## v3.0.6

### Changed

- The logos and icons in the Markdown docs (README and the like) follow GitHub's light or dark theme, using each brand's `logo-light`/`logo-dark` and `icon-light`/`icon-dark` files

## v3.0.5

### Security

- The WakaTime card's `api_domain` query parameter was used as-is to build the server-side request URL, letting anyone make the backend fetch arbitrary hosts (SSRF). It's now restricted to an allowlist — `wakatime.com`, `wakapi.dev`, `hackatime.hackclub.com` — and anything else (other hosts, IPs, `localhost`, embedded credentials, custom ports) is rejected with a "Supported api_domain values" error card; the WakaTime card docs list the allowed values
- The WakaTime `username` is now URL-encoded in the request path, so values like `../../admin?x=` can't rewrite the API path or query

## v3.0.4

### Fixed

- `README.md`'s Stux.Group brand icon URL had a leftover duplicated `/global/` path segment (`global.media.stux.group/global/icon.png`) — corrected to `https://global.media.stux.group/icon.png`

## v3.0.3

### Changed

- `README.md`'s footer "Built & Maintained by StuxAPIs" icon now uses StuxAPIs' own logo (`https://global.media.stuxapis.net/icon.png`) instead of the GitHub org avatar (`github.com/StuxAPIs.png`), now that StuxAPIs has real branding of its own

## v3.0.2

### Changed

- `README.md`'s footer brand-attribution block updated to the new two-line format (Built & Maintained by StuxAPIs, Hosted by Stuxedo / StuxAPIs is a part of the Stux.Group brand of businesses), replacing the older single-line disclaimer

## v3.0.1

### Changed

- `README.md`'s "StuxAPIs is part of the Stux.Group Brand of Companies" line now includes the Stux.Group icon inline
- This changelog's preamble now uses the standard Keep a Changelog wording

## v3.0.0

### Added

- `VERSION.md`, `CHANGELOG.md`, `commit.sh`/`commit.bat` — brought the fork onto the standard StuxAPIs release flow (bump `VERSION.md`, update this changelog, run `commit.sh`/`commit.bat` to commit and tag `vX.Y.Z`)

### Changed

- Switched this fork's upstream from the now-deprecated [anuraghazra/github-readme-stats](https://github.com/anuraghazra/github-readme-stats) to its actively maintained TypeScript successor, [stats-organization/github-stats-extended](https://github.com/stats-organization/github-stats-extended)
- Re-added the "Hosted by stuxapis.net" branding line to `README.md`'s header, lost when the codebase was replaced by the new upstream
