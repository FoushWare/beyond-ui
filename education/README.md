# M00 educational readiness

Run commands from the repository root with the [pinned toolchain](../README.md#requirements-and-commands). The Introduction lab lives at `examples/season-01/introduction`. It uses the existing toolchain and stays outside the pnpm package globs, normal application builds, Storybook, and published exports. The Library Setup episodes use the implementation itself. The episode IDs follow the accepted amendment and remain stable until a formal numbering decision. [Series Blueprint](https://app.notion.com/42bdd0b9a26781ce9f75cd94a69e9d5e) · [Updated Curriculum](https://app.notion.com/42cdd0b9a26781c4a7d1ebf8a3f32376)

## Audit and readiness matrix

Before this pass, the M00 engineering surfaces were ready on the remediation commit. The gap was educational evidence. The Introduction had no runnable fixtures and the seven Library Setup topics had no episode-level walkthroughs. Production design-system components and the animated roadmap are **DEFERRED_BY_DESIGN** to their approved milestones and Video Studio respectively.

| Episode                                                            | Initial educational audit                                                 | Runnable example and verified evidence                                                                                                                                          | Engineering readiness | Remaining episode-specific work                                                  |
| ------------------------------------------------------------------ | ------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------- | -------------------------------------------------------------------------------- |
| [EP001 — Beyond the Component](episodes/EP001.md)                  | MISSING. No conflicting-props lab.                                        | `examples/season-01/introduction/ambiguous-button.tsx` and `button-patterns.tsx`. Browser confirms the precedence and typecheck rejects legacy flags on the finite variant API. | READY                 | Choose the trailer excerpt and plan the roadmap in Video Studio.                 |
| [EP002 — What's Behind the Abstraction?](episodes/EP002.md)        | MISSING. No side-by-side native and React comparison.                     | Lab `index.html`, `main.tsx` and `button-patterns.tsx`. Three browser tests cover real buttons, accessible names and Enter/Space form submission.                               | READY                 | Rehearse the comparison and choose which API differences to show.                |
| [LS01 — How to Architect a UI Library](episodes/LS01.md)           | PARTIALLY_READY. Package and consumers existed.                           | `packages/ui`, `apps/workspace`, `apps/storybook`. Public import resolves, private path is rejected, all three builds pass.                                                     | READY                 | Choose a folder-tree visual and explain dependency direction.                    |
| [LS02 — Why pnpm Workspaces?](episodes/LS02.md)                    | PARTIALLY_READY. Workspace and lockfile existed.                          | `pnpm-workspace.yaml`, `pnpm-lock.yaml`, consumer manifests. Frozen install and physical workspace resolution passed.                                                           | READY                 | Walk through ownership when adding a dependency.                                 |
| [LS03 — Building a Library with Vite](episodes/LS03.md)            | PARTIALLY_READY. Build artifacts existed.                                 | UI and app Vite configs and build outputs. Actual builds expose the entry, CSS, declaration and HTML differences.                                                               | READY                 | Select the smallest artifact comparison.                                         |
| [LS04 — Why React Is a Peer Dependency](episodes/LS04.md)          | PARTIALLY_READY. Peer settings and runtime checks existed.                | UI manifest and Rollup guard, `tests/consumer/verify.mjs`. Packed consumer resolves its own React and JSX runtime. Historical negative build caught a vendored runtime.         | READY                 | Explain why the peer range and bundler externalization solve different problems. |
| [LS05 — Designing Your Package's Public API](episodes/LS05.md)     | PARTIALLY_READY. Exports and remediated type checks existed.              | UI manifest, packed consumer and both TypeScript configs. Public imports and production CSS pass. A deep source import is rejected.                                             | READY                 | Choose how much of the resolution-mode difference to explain.                    |
| [LS06 — Storybook vs Reference App](episodes/LS06.md)              | PARTIALLY_READY. Both fixture surfaces existed.                           | `apps/storybook/src/Foundation.stories.tsx` and `apps/workspace/src/main.tsx`. Built smoke tests pass for both surfaces.                                                        | READY                 | Capture matching walkthroughs and explain each environment's limits.             |
| [LS07 — Building with AI Without Losing Control](episodes/LS07.md) | PARTIALLY_READY. Instructions, actual regression and CI evidence existed. | `AGENTS.md`, `CLAUDE.md`, workflow and verification report. Historical NodeNext failure and fresh lint, type, test and integration results provide review evidence.             | READY                 | Select the review excerpt and rehearse the human approval handoff.               |

Engineering readiness is independent of production. All nine manifests mark video production as **NOT_STARTED_IN_THIS_PASS**. Curriculum drafts can be developed separately after technical review.

## Shared workspace and package-boundary demonstration

Build the UI and run this from the app package so resolution starts at a real workspace consumer. Node resolves the linked package to its physical build output. A source deep import fails with `ERR_PACKAGE_PATH_NOT_EXPORTED`.

```sh
pnpm --filter @beyond-ui/ui build
pnpm --filter @beyond-ui/workspace exec node --input-type=module -e '
  import assert from "node:assert/strict";
  import { realpathSync } from "node:fs";
  import { fileURLToPath } from "node:url";
  const entry = fileURLToPath(import.meta.resolve("@beyond-ui/ui"));
  assert.match(entry.replaceAll("\\", "/"), /\/packages\/ui\/dist\/index\.js$/);
  assert.equal(realpathSync(entry), entry);
  assert.throws(() => import.meta.resolve("@beyond-ui/ui/src/index.tsx"),
    { code: "ERR_PACKAGE_PATH_NOT_EXPORTED" });
  console.log("Verified physical workspace entry and private deep import rejection.");
'
```

Use `pnpm test:packed` to repeat the public contract checks from a physically independent npm consumer. The packed smoke test checks both the module contracts and the resulting production CSS.

## Introduction lab

Start the server with `pnpm exec vite examples/season-01/introduction --host 127.0.0.1 --port 4174 --strictPort`, then open `http://127.0.0.1:4174`. Leave port 4174 free for automated verification.

- **EP001**. Compare the two Save controls. The flawed, representative AI-style sample accepts both flags and picks the first branch. The finite `variant` prop requires an explicit choice. Both examples use a native button.
- **EP002**. Focus each Save button in turn and press Enter and Space. The counters are local form submission evidence. The thin wrapper forwards native props and defaults. The variant wrapper adds a choice and defaults to `type="button"`, so the form example explicitly opts into submit. Children allow the caller to supply content within the same native element.

```sh
pnpm exec playwright install --only-shell chromium
pnpm exec tsc -p examples/season-01/introduction/tsconfig.json
pnpm exec playwright test --config examples/season-01/introduction/playwright.config.ts
```
