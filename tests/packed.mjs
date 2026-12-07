import assert from "node:assert/strict";
import console from "node:console";
import { execFileSync } from "node:child_process";
import {
  cpSync,
  existsSync,
  mkdtempSync,
  readFileSync,
  readdirSync,
  realpathSync,
  rmSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { delimiter, dirname, isAbsolute, join, relative, sep } from "node:path";
import process from "node:process";
import { fileURLToPath, URL } from "node:url";

const root = realpathSync(fileURLToPath(new URL("..", import.meta.url)));
const consumer = mkdtempSync(
  join(realpathSync(tmpdir()), "beyond-ui-consumer-"),
);
const versions = JSON.parse(
  readFileSync(join(root, "package.json"), "utf8"),
).devDependencies;

// Keep npm registry, authentication, certificate and proxy settings intact.
const pnpmLifecycleSettings =
  /^(?:pnpm_.+|init_cwd|node_path|npm_(?:command|execpath|node_execpath|lifecycle_.+|config_(?:npm_globalconfig|strict_peer_dependencies|verify_deps_before_run|_jsr_registry)))$/i;
const env = Object.fromEntries(
  Object.entries(process.env).filter(
    ([name]) => !pnpmLifecycleSettings.test(name.replaceAll("-", "_")),
  ),
);

function run(command, args, options = {}) {
  console.log("$", command, ...args);
  return execFileSync(command, args, {
    cwd: consumer,
    env,
    stdio: "inherit",
    ...options,
  });
}

function npm(args, options) {
  if (process.platform !== "win32") return run("npm", args, options);

  // Node's Windows distribution installs npm next to npm.cmd. Invoke its JS
  // entry with Node so paths and arguments never pass through cmd.exe.
  const npmCli = [
    dirname(process.execPath),
    ...(process.env.PATH ?? "").split(delimiter).filter(isAbsolute),
  ]
    .map((directory) => join(directory, "node_modules/npm/bin/npm-cli.js"))
    .find(existsSync);
  assert.ok(
    npmCli,
    "Could not locate npm-cli.js in the Node installation or PATH",
  );
  return run(process.execPath, [npmCli, ...args], options);
}

try {
  const location = relative(root, consumer);
  assert.ok(isAbsolute(location) || location.startsWith(".." + sep));
  cpSync(join(root, "tests/consumer"), consumer, { recursive: true });
  const [archive] = JSON.parse(
    npm(["pack", "--ignore-scripts", "--json", join(root, "packages/ui")], {
      encoding: "utf8",
      stdio: ["ignore", "pipe", "inherit"],
    }),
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
  npm([
    "install",
    "--strict-peer-deps",
    "--engine-strict",
    "--no-audit",
    "--no-fund",
    "--save-exact",
    "./" + archive.filename,
    ...tools.map((name) => `${name}@${versions[name]}`),
  ]);
  npm(["ls", "@beyond-ui/ui", "react", "react-dom"]);
  run(process.execPath, ["--experimental-import-meta-resolve", "verify.mjs"]);
  const tsc = join(consumer, "node_modules/typescript/bin/tsc");
  run(process.execPath, [tsc, "--version"]);
  run(process.execPath, [tsc, "-p", "tsconfig.json"]);
  run(process.execPath, [tsc, "-p", "tsconfig.nodenext.json"]);
  run(process.execPath, [
    join(consumer, "node_modules/vite/bin/vite.js"),
    "build",
  ]);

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
