import { defineConfig } from "vite";

const reactImport = /^(?:react|react-dom)(?:\/|$)/;
const reactModule = /(?:^|\/)node_modules\/(?:react|react-dom)\//;

export default defineConfig({
  build: {
    lib: {
      entry: "src/index.tsx",
      formats: ["es"],
      fileName: () => "index.js",
    },
    rollupOptions: {
      external: reactImport,
    },
  },
  plugins: [
    {
      name: "verify-react-external",
      generateBundle(_, bundle) {
        for (const output of Object.values(bundle)) {
          if (output.type !== "chunk") continue;
          const bundledReact = Object.keys(output.modules).find((id) =>
            reactModule.test(id.replaceAll("\\", "/")),
          );
          if (bundledReact) {
            this.error(
              `React must be external. Bundled module: ${bundledReact}`,
            );
          }
        }
      },
    },
  ],
});
