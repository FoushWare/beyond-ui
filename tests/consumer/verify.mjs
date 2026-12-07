import assert from "node:assert/strict";
import console from "node:console";
import { readFileSync, realpathSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { renderToStaticMarkup } from "react-dom/server";
import { renderFoundationStatus } from "@beyond-ui/ui";
import { URL } from "node:url";

const entry = new URL(import.meta.resolve("@beyond-ui/ui"));
assert.equal(realpathSync(entry), fileURLToPath(entry));
assert.equal(
  entry.href,
  new URL("./node_modules/@beyond-ui/ui/dist/index.js", import.meta.url).href,
);

const manifest = JSON.parse(
  readFileSync(new URL("../package.json", entry), "utf8"),
);
assert.deepEqual(manifest.peerDependencies, { react: "^19.0.0" });
assert.equal(manifest.dependencies?.react, undefined);
assert.equal(manifest.dependencies?.["react-dom"], undefined);
assert.deepEqual(manifest.sideEffects, ["**/*.css"]);

const installedReact = new URL(import.meta.resolve("react"));
assert.equal(import.meta.resolve("react", entry), installedReact.href);
assert.equal(
  import.meta.resolve("react/jsx-runtime", entry),
  import.meta.resolve("react/jsx-runtime"),
);
const javascript = readFileSync(entry, "utf8");
assert.match(javascript, /from\s*["']react\/jsx-runtime["']/);
assert.doesNotMatch(javascript, /\.css["']/);
assert.doesNotMatch(
  readFileSync(
    new URL(manifest.exports["."].types, new URL("../", entry)),
    "utf8",
  ),
  /\.css["']/,
);
assert.match(
  readFileSync(
    new URL(import.meta.resolve("@beyond-ui/ui/styles.css")),
    "utf8",
  ),
  /\.beyond-ui-foundation-status/,
);
assert.match(
  renderToStaticMarkup(renderFoundationStatus()),
  /^<p class="beyond-ui-foundation-status">Beyond UI foundation is ready\.<\/p>$/,
);

console.log(
  "Installed ESM, external React peer, CSS export and consumer React rendering verified.",
);
