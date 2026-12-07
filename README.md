# Beyond UI

Beyond UI is the reference React library for _Beyond the Component_ by Coffee Break Web. M00 establishes the workspace, package contract and verification workflow for issues #9–#14.

## Requirements and commands

Use Node **24.22.3** (Krypton LTS) and pnpm **10.33.0**. The workspace enforces engine and peer constraints and commits one pnpm lockfile.

```sh
pnpm install --frozen-lockfile
pnpm dev
pnpm storybook
```

The reference app uses Vite's default local port (5173). Storybook uses 6006. Both commands build the UI package first. Rebuild the UI package after editing its source while either server is running.

| Command                                              | What it checks                                                                          |
| ---------------------------------------------------- | --------------------------------------------------------------------------------------- |
| `pnpm format:check`                                  | Prettier formatting                                                                     |
| `pnpm lint`                                          | ESLint and TypeScript ESLint rules                                                      |
| `pnpm typecheck`                                     | Generates UI declarations and checks workspace source and test code                     |
| `pnpm test`                                          | Vitest and React Testing Library in jsdom                                               |
| `pnpm build`                                         | UI package, reference app and Storybook in dependency order                             |
| `pnpm exec playwright install --only-shell chromium` | Installs the browser used by the smoke tests                                            |
| `pnpm test:browser`                                  | Builds and serves the reference app and Storybook for Chromium smoke tests              |
| `pnpm test:packed`                                   | Builds and packs the UI, then verifies the public contract from a temporary npm project |

The verification commands build fresh artifacts. Use `pnpm test:integration` to run both browser and packed checks with one build, as CI does. Browser verification needs local ports 4173 (reference app) and 6006 (Storybook preview) free. Stop any development server using those ports before running it. Linux CI installs the browser and its system dependencies with `pnpm exec playwright install --with-deps --only-shell chromium`.

## Workspace

- `packages/ui` emits ESM JavaScript and declarations. Its root exports a temporary React fixture. Consumers import `@beyond-ui/ui/styles.css` explicitly to opt in to the fixture style. The build copies CSS independently of the root JavaScript and type entries. The package marks CSS as a side effect and leaves React, React DOM, and their subpath imports external. React is the sole peer. The private package can be packed locally for verification.
- `apps/workspace` is the reference app. `apps/storybook` provides the same fixture on a minimal story. Both resolve the public package exports through pnpm workspace dependencies.
- `tests` contains source and browser checks. The packed test installs the actual archive outside the workspace and exercises ESM, consumer React rendering, public declarations under Bundler and NodeNext resolution, and production CSS retention.
- `.github/workflows/verify.yml` runs these checks with read-only permissions on the standard Linux runner.

[The M00 verification report](M00-verification.md) records the dependency constraints, executed checks and issue coverage. [AGENTS.md](AGENTS.md) defines the milestone and review gates.

## Educational examples

The [M00 educational readiness matrix](education/README.md) links the nine episode manifests, the isolated Introduction lab, and runnable walkthroughs for the Library Setup chapters. The lab has its own opt-in type and Chromium checks.

## Later milestone gates

- DS04 and M01 cover scoped native CSS tokens, light/dark/system changes, first paint and hydration, RTL/LTR independently of language, Arabic and Latin rendering and font licensing, state contrast, zoom, and reduced motion.
- DS06 and M02 cover semantic Typography element and ref inference, including rejection of `href` on a paragraph.
- DS06 and M03 cover native Button defaults, forms, keyboard behavior, loading and disabled focus and names, and slot single-child, valid nesting, ref, event precedence, and cancellation rules.
- Season 01 educational examples stay outside package exports.
