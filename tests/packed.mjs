import assert from "node:assert/strict";
import console from "node:console";
import { execFileSync } from "node:child_process";
import {
  cpSync,
  mkdtempSync,
  readFileSync,
  readdirSync,
  realpathSync,
  rmSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join, relative, sep } from "node:path";
import { fileURLToPath, URL } from "node:url";

const root = realpathSync(fileURLToPath(new URL("..", import.meta.url)));
const consumer = mkdtempSync(
  join(realpathSync(tmpdir()), "beyond-ui-consumer-"),
);
const versions = JSON.parse(
  readFileSync(join(root, "package.json"), "utf8"),
).devDependencies;

function run(command, args, options = {}) {
  console.log("$", command, ...args);
  return execFileSync(command, args, {
    cwd: consumer,
    stdio: "inherit",
    ...options,
  });
}

try {
  assert.ok(relative(root, consumer).startsWith(".." + sep));
  cpSync(join(root, "tests/consumer"), consumer, { recursive: true });
  const [archive] = JSON.parse(
    run(
      "npm",
      ["pack", "--ignore-scripts", "--json", join(root, "packages/ui")],
      {
        encoding: "utf8",
        stdio: ["ignore", "pipe", "inherit"],
      },
    ),
  );
  const expected = [
    "dist/index.d.ts",
    "dist/index.js",
    "dist/styles.css",
    "dist/styles.css.d.ts",
    "package.json",
  ];
  assert.deepEqual(archive.files.map(({ path }) => path).sort(), expected);
  console.log(
    "Tarball:",
    archive.filename,
    archive.integrity,
    expected.join(", "),
  );

  const tools = [
    "react",
    "react-dom",
    "@types/react",
    "@types/react-dom",
    "typescript",
    "vite",
    "@types/node",
  ];
  run("npm", [
    "install",
    "--strict-peer-deps",
    "--engine-strict",
    "--no-audit",
    "--no-fund",
    "--save-exact",
    "./" + archive.filename,
    ...tools.map((name) => `${name}@${versions[name]}`),
  ]);
  run("npm", ["ls", "@beyond-ui/ui", "react", "react-dom"]);
  run("node", ["--experimental-import-meta-resolve", "verify.mjs"]);
  run("npm", ["exec", "--no", "--", "tsc"]);
  run("npm", ["exec", "--no", "--", "vite", "build"]);

  const assets = join(consumer, "dist/assets");
  const css = readdirSync(assets)
    .filter((name) => name.endsWith(".css"))
    .map((name) => readFileSync(join(assets, name), "utf8"))
    .join("\n");
  assert.match(
    css,
    /\.beyond-ui-foundation-status\{outline:1px solid currentColor\}/,
  );
  console.log("Consumer production CSS retained the foundation rule.");
} finally {
  rmSync(consumer, { recursive: true, force: true });
}
