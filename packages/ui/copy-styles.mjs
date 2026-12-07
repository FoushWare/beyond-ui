import { copyFileSync } from "node:fs";
import { URL } from "node:url";

for (const file of ["styles.css", "styles.css.d.ts"]) {
  copyFileSync(
    new URL(`./src/${file}`, import.meta.url),
    new URL(`./dist/${file}`, import.meta.url),
  );
}
