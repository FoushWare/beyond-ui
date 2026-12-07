import { copyFileSync } from "node:fs";
import { URL } from "node:url";

copyFileSync(
  new URL("./src/styles.css.d.ts", import.meta.url),
  new URL("./dist/styles.css.d.ts", import.meta.url),
);
