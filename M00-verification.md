# M00 verification report

## Preflight

The selected local directory was empty. I cloned the canonical HTTPS remote, verified a clean checkout and confirmed `origin/master` at `9d169bb7c0e042f7377b694f8e0f09b60274c24c`. The remote had no M00 implementation branch or PR. The two earlier M00 chats were idle, with no implementation changes to carry over. The new branch is `m00/repository-foundation`.

The shell initially resolved Node 22.21.1, npm 10.9.4 and pnpm 10.33.0. `npm ping` against the public registry returned PONG (exit 0). The official Node 24.22.3 Darwin ARM64 archive passed `shasum -a 256 -c` against Node’s release manifest (exit 0). Verification uses Node 24.22.3 (Krypton LTS), npm 11.19.1 and pnpm 10.33.0. [Node release and checksums](https://nodejs.org/en/blog/release/v24.22.3)

## Dependency compatibility

Exact version metadata was read from the npm registry. The table lists Node engines and required peers or optional peers exercised by this workspace. Unused optional integrations such as canvas, alternate DOM environments, CSS preprocessors and additional Storybook tooling are outside the selected stack.

| Package                                | Version   | Node engine                            | Relevant peer constraints                                                                                                                                                                                          |
| -------------------------------------- | --------- | -------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `@axe-core/playwright`                 | `4.14.1`  | `>=22.12.0`                            | `playwright-core >= 1.0.0`                                                                                                                                                                                         |
| `@eslint/js`                           | `10.0.1`  | `^20.19.0 \|\| ^22.13.0 \|\| >=24`     | —                                                                                                                                                                                                                  |
| `@playwright/test`                     | `1.64.1`  | `>=20`                                 | —                                                                                                                                                                                                                  |
| `@storybook/builder-vite` (transitive) | `10.6.10` | Unspecified                            | `vite ^5.0.0 \|\| ^6.0.0 \|\| ^7.0.0 \|\| ^8.0.0`, `storybook ^10.6.10`                                                                                                                                            |
| `@storybook/react-vite`                | `10.6.10` | Unspecified                            | `vite ^5.0.0 \|\| ^6.0.0 \|\| ^7.0.0 \|\| ^8.0.0`, `react ^16.8.0 \|\| ^17.0.0 \|\| ^18.0.0 \|\| ^19.0.0`, `react-dom ^16.8.0 \|\| ^17.0.0 \|\| ^18.0.0 \|\| ^19.0.0`, `storybook ^10.6.10`, `typescript >= 4.9.x` |
| `@testing-library/dom`                 | `10.4.1`  | `>=18`                                 | —                                                                                                                                                                                                                  |
| `@testing-library/react`               | `16.3.2`  | `>=18`                                 | `react ^18.0.0 \|\| ^19.0.0`, `react-dom ^18.0.0 \|\| ^19.0.0`, `@types/react ^18.0.0 \|\| ^19.0.0`, `@types/react-dom ^18.0.0 \|\| ^19.0.0`, `@testing-library/dom ^10.0.0`                                       |
| `@types/node`                          | `24.12.0` | Unspecified                            | —                                                                                                                                                                                                                  |
| `@types/react`                         | `19.3.3`  | Unspecified                            | —                                                                                                                                                                                                                  |
| `@types/react-dom`                     | `19.3.0`  | Unspecified                            | `@types/react ^19.3.0`                                                                                                                                                                                             |
| `@vitejs/plugin-react`                 | `5.2.0`   | `^20.19.0 \|\| >=22.12.0`              | `vite ^4.2.0 \|\| ^5.0.0 \|\| ^6.0.0 \|\| ^7.0.0 \|\| ^8.0.0`                                                                                                                                                      |
| `eslint`                               | `10.16.0` | `^20.19.0 \|\| ^22.13.0 \|\| >=24`     | —                                                                                                                                                                                                                  |
| `jsdom`                                | `28.1.0`  | `^20.19.0 \|\| ^22.12.0 \|\| >=24.0.0` | —                                                                                                                                                                                                                  |
| `playwright-core`                      | `1.64.1`  | `>=20`                                 | —                                                                                                                                                                                                                  |
| `pnpm`                                 | `10.33.0` | `>=18.12`                              | —                                                                                                                                                                                                                  |
| `prettier`                             | `3.8.1`   | `>=14`                                 | —                                                                                                                                                                                                                  |
| `react`                                | `19.3.1`  | `>=0.10.0`                             | —                                                                                                                                                                                                                  |
| `react-dom`                            | `19.3.1`  | Unspecified                            | `react ^19.3.1`                                                                                                                                                                                                    |
| `storybook`                            | `10.6.10` | Unspecified                            | `prettier ^2 \|\| ^3`, `@types/react ^16.8.0 \|\| ^17.0.0 \|\| ^18.0.0 \|\| ^19.0.0`                                                                                                                               |
| `typescript`                           | `5.9.3`   | `>=14.17`                              | —                                                                                                                                                                                                                  |
| `typescript-eslint`                    | `8.74.0`  | `^18.18.0 \|\| ^20.9.0 \|\| >=21.1.0`  | `eslint ^8.57.0 \|\| ^9.0.0 \|\| ^10.0.0`, `typescript >=4.8.4 <6.1.0`                                                                                                                                             |
| `vite`                                 | `7.3.8`   | `^20.19.0 \|\| >=22.12.0`              | `@types/node ^20.19.0 \|\| >=22.12.0`                                                                                                                                                                              |
| `vitest`                               | `4.1.12`  | `^20.0.0 \|\| ^22.0.0 \|\| >=24.0.0`   | `vite ^6.0.0 \|\| ^7.0.0 \|\| ^8.0.0`, `jsdom *`, `@types/node ^20.0.0 \|\| ^22.0.0 \|\| >=24.0.0`                                                                                                                 |

The effective Vite peer intersection is Vite 6, 7 or 8 across the React plugin, Storybook framework and builder, and Vitest. The selected shared version is 7.3.8. React DOM requires React `^19.3.1`, and React DOM’s declarations require React types `^19.3.0`. The library advertises the React 19 line as its only peer. React DOM is used by the fixtures and the packed consumer.

## Original implementation verification

The execution and archive evidence below this heading applies to the originally reviewed commit `457527ec58e1ed593c0beeed34f7ee6e0442aa3d`. The remediation results appear at the end of this report.

Local environment was macOS 26.6.2 ARM64 with Git 2.50.1, Node 24.22.3, pnpm 10.33.0 and npm 11.19.1. The clean install used a separate copy of the staged files with no `node_modules` and reused the local pnpm store.

| Command                                                                        | Exit   | Result                                                                                             |
| ------------------------------------------------------------------------------ | ------ | -------------------------------------------------------------------------------------------------- |
| `pnpm install --frozen-lockfile --reporter=append-only`                        | 0      | All four workspace projects installed, 326 packages linked and lockfile used without re-resolution |
| `pnpm config get strict-peer-dependencies` and `pnpm config get engine-strict` | 0 each | Both settings returned `true`                                                                      |
| `pnpm -r list vite --depth 8` and `pnpm -r list react react-dom --depth 0`     | 0 each | Shared Vite 7.3.8 and React/React DOM 19.3.1 wherever required                                     |
| `pnpm format:check`                                                            | 0      | All matched files passed                                                                           |
| `pnpm lint`                                                                    | 0      | ESLint passed                                                                                      |
| `pnpm typecheck`                                                               | 0      | Declarations generated and the library, apps and root test sources type-checked                    |
| `pnpm test`                                                                    | 0      | 1 test passed in 1 file with Vitest 4.1.12                                                         |
| `pnpm build`                                                                   | 0      | 3 builds passed: UI ESM/CSS/declarations, reference app and Storybook                              |
| `pnpm exec playwright install --only-shell chromium`                           | 0      | Playwright 1.64.1 found its cached Chrome Headless Shell 156.0.8078.4                              |
| `pnpm test:browser`                                                            | 0      | 3 tests passed, including 2 axe scans with zero violations on the rendered fixtures                |
| `npm_config_prefer_offline=true pnpm test:packed`                              | 0      | 1 isolated archive installation and package-contract run passed                                    |

The browser smoke covered production fixture styling and console/page errors in the reference app and story iframe, keyboard focus and activation of the reference link, and direction inheritance independent of language. The selected Playwright pin matches the locally available Chromium revision. Earlier Playwright 1.65.2 browser downloads were interrupted (exit 130) after slow CDN transfer. Initial lint found eight missing URL imports and an interim format check flagged README table alignment. The first packed check used an incorrect assertion path from the consumer root. The table records the reruns after those corrections.

## Packed consumer

`npm pack --ignore-scripts --json` produced `beyond-ui-ui-0.0.0.tgz`. Local archive integrity was `sha512-SyA/JrO+tYUdDSFx8tiHSEZLFuJ8tmw6eNHJo1Fw+9ktq/MsQ9Z9Q2sf+cRlMIRKHOisSBgYud57oPryHDwD6Q==`. The archive contained exactly `package.json`, `dist/index.js`, `dist/index.d.ts`, `dist/styles.css` and `dist/styles.css.d.ts`.

| Command in the fresh npm consumer                                                                                                  | Exit | Evidence                                                                                                                                                                                                    |
| ---------------------------------------------------------------------------------------------------------------------------------- | ---- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `npm pack --ignore-scripts --json <ui-package-directory>`                                                                          | 0    | Actual tarball created and member list asserted                                                                                                                                                             |
| `npm install --strict-peer-deps --engine-strict --no-audit --no-fund --save-exact ./beyond-ui-ui-0.0.0.tgz <exact consumer tools>` | 0    | Installed 23 packages in an independent temporary directory                                                                                                                                                 |
| `npm ls @beyond-ui/ui react react-dom`                                                                                             | 0    | The UI package and React DOM both resolved the consumer's single React 19.3.1                                                                                                                               |
| `node --experimental-import-meta-resolve verify.mjs`                                                                               | 0    | ESM resolved from the physical install, the bundle imported `react/jsx-runtime` externally, React received the same resolution from the installed package, CSS resolved, and React DOM rendered the fixture |
| `npm exec --no -- tsc`                                                                                                             | 0    | Public JS and CSS declaration imports compiled with side-effect import checking. The expected type error for an unsupported argument was verified                                                           |
| `npm exec --no -- vite build`                                                                                                      | 0    | The production build emitted CSS containing the fixture rule                                                                                                                                                |

The consumer pins direct packages and resolves transitive dependencies afresh. npm 11 emitted non-failing notices about pnpm-provided environment flags and esbuild's install-script policy. Browser verification uses the workspace production app and story, while the isolated consumer verifies rendering in Node and its production bundle.

## Changed files and design decisions

- Root manifests, shared TypeScript configuration and lockfile define a four-project pnpm workspace using exact runtime and tool pins.
- `packages/ui` exposes an ESM root and an opt-in stylesheet. TypeScript declaration emission runs separately from Vite. The private package has React as its sole external peer and includes CSS side-effect metadata.
- `apps/workspace` and `apps/storybook` exercise the public package exports with a neutral fixture. Storybook reports a non-failing Vite warning for its preview chunk exceeding 500 kB.
- `tests` and the Vitest/Playwright configs cover source rendering, the built browser fixtures and the real tarball consumer. Accessibility coverage is the Chromium axe scan and keyboard smoke. Design-system conformance and the DS04/DS06 gates remain later milestone work.
- ESLint, Prettier and `.github/workflows/verify.yml` enforce the repository checks. The Actions workflow uses the standard Ubuntu runner and SHA-pinned actions. This is a public repository and standard runners are free for public repositories. [GitHub Actions billing](https://docs.github.com/en/billing/concepts/product-billing/github-actions)
- `README.md`, `AGENTS.md`, `CLAUDE.md` and this report record the implementation contract, review gates and verification. Independent manual review remains required before issue closure. The implementation PR identifies the exact revision and hosted CI run.

## Issue acceptance mapping

| Issue | Implementation and evidence                                                                                                             | Review gate          |
| ----- | --------------------------------------------------------------------------------------------------------------------------------------- | -------------------- |
| #9    | Exact Node and pnpm versions, workspace and TypeScript. Clean frozen install and workspace typecheck passed                             | Pending human review |
| #10   | Vite ESM, declarations and explicit CSS. Strict installation of the actual tarball and JS, TypeScript, CSS and React peer checks passed | Pending human review |
| #11   | Reference app and Storybook builds passed. Chromium rendered both fixture surfaces with no captured runtime or console errors           | Pending human review |
| #12   | Vitest and React Testing Library passed 1 test. Type checks passed, and Chromium passed 3 smoke tests with 2 axe scans                  | Pending human review |
| #13   | ESLint and Prettier passed locally. Read-only Actions verification is configured with the same commands                                 | Pending human review |
| #14   | Technical README, canonical agent rules, manual Claude Code entry point and verification evidence are present                           | Pending human review |

## Independent review remediation

### M1 packed-package reproduction

On macOS ARM64 with Node 24.22.3 and pnpm 10.33.0, `pnpm --filter @beyond-ui/ui build` rebuilt the reviewed revision. In a fresh directory outside the workspace, `npm pack --ignore-scripts <ui-package-directory>` produced the original archive above. A strict-peer npm install used that tarball with TypeScript 5.9.3, React/React DOM 19.3.1 and the pinned React types. Build, pack, install and compiler version checks each exited 0. The fixture used `"type": "module"` and enabled `noUncheckedSideEffectImports`.

| Command in the original consumer                                                                                                                          | Exit | Result                                                             |
| --------------------------------------------------------------------------------------------------------------------------------------------------------- | ---- | ------------------------------------------------------------------ |
| `node node_modules/typescript/bin/tsc -p tsconfig.json --skipLibCheck false`                                                                              | 0    | Bundler accepted the relative stylesheet import in the declaration |
| `node node_modules/typescript/bin/tsc -p tsconfig.json --module NodeNext --moduleResolution NodeNext --skipLibCheck false --noUncheckedSideEffectImports` | 2    | TS2307 at `dist/index.d.ts(2,8)` for `./styles.css`                |

The UI build now copies CSS and its explicit export declaration independently of the library source entry. The packed test asserts the JavaScript and root declaration have no CSS import. Both type checks compile the same ESM fixture, including the explicit CSS subpath, with library checking and unchecked side-effect import validation enabled.

### Corrected checks

| Command                                                                                    | Exit   | Result                                                                                                    |
| ------------------------------------------------------------------------------------------ | ------ | --------------------------------------------------------------------------------------------------------- |
| `pnpm install --frozen-lockfile`                                                           | 0      | All four projects accepted the existing lockfile                                                          |
| `pnpm format:check`, `pnpm lint`, `pnpm typecheck`                                         | 0 each | Formatting, lint and workspace declaration/type checks passed                                             |
| `pnpm test`                                                                                | 0      | 1 test passed                                                                                             |
| `pnpm exec playwright install --only-shell chromium`                                       | 0      | Chromium Headless Shell 156.0.8078.4 available                                                            |
| `npm_config_prefer_offline=true pnpm test:integration`                                     | 0      | 3 builds, 3 browser tests, 2 axe scans with zero violations, and 1 independent packed installation passed |
| `node <consumer-tsc> -p tsconfig.json` and `node <consumer-tsc> -p tsconfig.nodenext.json` | 0 each | TypeScript 5.9.3 checked the root and explicit CSS export in both modes                                   |
| `node <consumer-vite> build`                                                               | 0      | Consumer production CSS retained the foundation rule                                                      |

The corrected archive contains the same five public package files. Its local integrity was `sha512-/RqVVCHlDL5likl1ADPqpnZ6cpxKPHb1jAEq7qnrCtYglgaZ52raXNLtszetcwWH9mrxGfBkWff/fvoiOx8QLg==`. The runtime check resolved physical tarball files, verified that React and its JSX runtime resolve to the consumer install, and rendered with consumer React DOM.

### Other findings and limits

- **L1 and L2**. Vite externalizes React and React DOM roots and subpaths. React remains the sole peer. The build checks rendered Rollup module IDs for bundled React and React DOM modules. A negative test removed the external rule in a temporary Vite config. The build correctly exited 1 and identified the bundled React JSX runtime.
- **L3 and L4**. The packed runner invokes installed JavaScript CLI entry points directly, with no shell interpolation. On Windows it locates npm's JavaScript entry in the Node installation or an absolute PATH directory. Windows execution remains unverified. The runner drops pnpm lifecycle settings and `NODE_PATH`, preserves registry, proxy and certificate configuration, and checks the installed entry path from outside the workspace.
- **L5**. Standalone browser and packed commands build their own prerequisites. CI runs both checks after one build. Browser preview ports 4173 and 6006 must be free.
- **L6 and L7**. Deferred as non-blocking maintenance observations. The remediation request identified them by ID.
- Browser coverage is Chromium-only. Packed peer coverage uses React 19.3.1 and React DOM 19.3.1 and covers one version within the advertised React 19 range. Accessibility coverage is limited to the M00 fixtures.

## Foundation completion and educational readiness

### Audit and implementation

Current work started from the clean PR #45 head `7d98edd6c81fa1cf3378ff2c7f66dc298650c430`. PR #45 was an open draft with successful checks and zero visible GitHub reviews, comments or review threads at the start of this pass. The earlier independent manual review was supplied separately. The accepted curriculum amendment adds LS01–LS07 between EP002 and EP003 and preserves all nine IDs. The audit used the current blueprint and curriculum, DS06 and DS07, the approved issue #8 architecture, and the carry-forward DS04 constraints. [Series Blueprint](https://app.notion.com/42bdd0b9a26781ce9f75cd94a69e9d5e) · [Updated Curriculum](https://app.notion.com/42cdd0b9a26781c4a7d1ebf8a3f32376) · [Architecture](https://github.com/FoushWare/beyond-ui/issues/8#issuecomment-7471921943)

The workspace, library and export contracts, reference app, Storybook, lint, formatting, CI, agent instructions and test infrastructure already covered the engineering requirements. Fresh packed verification at the start of this pass confirmed the previous M1 fix. M1 and L1–L5 are resolved by the remediation above. L6 and L7 remain deferred and non-blocking. The teaching gaps were a runnable introduction comparison and a repeatable evidence trail for the setup episodes.

The source changes are eight isolated lab files under `examples/season-01/introduction`, including a dedicated TypeScript config and Chromium checks. Documentation changes include the root README link, the [educational readiness matrix](education/README.md), nine manifests under `education/episodes`, and this report. The production package, workspace membership, lockfile and normal build or test entry points required no changes. The intentionally ambiguous fixture is only loaded by the opt-in lab. Production tokens, components, video assets and later milestones remain deferred by design.

### Verification on the educational source revision

Verified source commit `8b043cfc7de05447abdd5f1f6fdc0ec443718642`. The subsequent reporting commit adds only documentation. Local runs used macOS 26.6.2 ARM64, Node 24.22.3, pnpm 10.33.0, npm 10.9.4, TypeScript 5.9.3 and Playwright 1.64.1 with Chrome Headless Shell 156.0.8078.4.

| Command                                                                                                               | Exit   | Observed result                                                                                                                 |
| --------------------------------------------------------------------------------------------------------------------- | ------ | ------------------------------------------------------------------------------------------------------------------------------- |
| `pnpm install --frozen-lockfile`                                                                                      | 0      | All four workspace projects accepted the lockfile                                                                               |
| `pnpm format:check` and `pnpm lint`                                                                                   | 0 each | Formatting and lint passed                                                                                                      |
| `pnpm typecheck`                                                                                                      | 0      | Declaration emission and workspace and test source type checks passed                                                           |
| `pnpm test`                                                                                                           | 0      | 1 unit test passed                                                                                                              |
| `pnpm exec playwright install --only-shell chromium`                                                                  | 0      | Pinned Chromium available                                                                                                       |
| `npm_config_prefer_offline=true pnpm test:integration`                                                                | 0      | 3 production builds, 3 foundation browser tests, 2 axe scans with zero violations and 1 independent tarball install passed      |
| `npm_config_prefer_offline=true pnpm test:packed` on the starting PR head                                             | 0      | Pinned TypeScript passed Bundler and NodeNext. ESM, CSS, archive contents, consumer React and JSX runtime resolution all passed |
| [Shared workspace and package-boundary demo](education/README.md#shared-workspace-and-package-boundary-demonstration) | 0      | Resolved the physical workspace library entry and reproduced `ERR_PACKAGE_PATH_NOT_EXPORTED` for the private source path        |
| `pnpm exec tsc -p examples/season-01/introduction/tsconfig.json`                                                      | 0      | Compiled the lab and confirmed its expected rejected legacy props                                                               |
| `pnpm exec playwright test --config examples/season-01/introduction/playwright.config.ts`                             | 0      | 4 Chromium tests passed, one for the Boolean ambiguity and three for accessible names and Enter/Space form submission           |

Startup probes for `pnpm dev` and `pnpm storybook` both returned HTTP 200 with the expected HTML, and the probe exited 0 after stopping the servers. All nine manifests and their relative links were checked.

The integration tarball matched the remediation integrity above. The build guard inspected Rollup module IDs and the packed runtime resolved the peer and JSX runtime from the independent consumer. The strict packed TypeScript checks validated the ESM and CSS subpaths under both module-resolution modes. Browser and accessibility coverage remains fixture-level and Chromium-only, Windows remains unverified, and React peer verification covers React 19.3.1. The education checks are opt-in. PR #45 tracks hosted verification of the final reporting commit.

### Milestone and human decisions

Issues #1 and #8–#14 were open at audit. Issue #8 records the architecture and scope, and the acceptance mapping above covers #9–#14. The frozen install, typecheck, package export and tarball contract, app and Storybook builds, unit and browser tests, lint and formatting, CI workflow and repository documentation supply the engineering evidence. Educational requirements and remaining work for EP001–EP002 and LS01–LS07 are in the [matrix and manifests](education/README.md). Dependency pins and package boundaries were preserved.

**Engineering readiness** READY_FOR_HUMAN_REVIEW. **Educational readiness** READY_FOR_EPISODE_DEVELOPMENT. Human review and approval of the PR and milestone remain pending. Curriculum renumbering, later milestone work and video production have their own approval and development processes.
