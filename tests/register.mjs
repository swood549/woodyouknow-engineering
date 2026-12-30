// Lets Node run the source directly: resolves "@/..." and extensionless
// relative imports the way Next.js does, and compiles TSX components.
import { existsSync, readFileSync } from "node:fs";
import { registerHooks } from "node:module";
import { fileURLToPath } from "node:url";
import ts from "typescript";

const src = new URL("../src/", import.meta.url);
const emptyModule = new URL("empty-module.cjs", import.meta.url).href;

registerHooks({
  resolve(specifier, context, next) {
    // Next.js handles these itself. They have no effect on rendered HTML.
    if (specifier === "server-only" || specifier.endsWith(".css")) {
      return { url: emptyModule, shortCircuit: true };
    }

    const isAlias = specifier.startsWith("@/");
    if (isAlias || specifier.startsWith(".")) {
      const path = isAlias ? specifier.slice(2) : specifier;
      const base = isAlias ? src : context.parentURL;
      for (const suffix of [".ts", ".tsx", "/index.ts"]) {
        const url = new URL(path + suffix, base);
        if (existsSync(fileURLToPath(url))) {
          return { url: url.href, shortCircuit: true };
        }
      }
    }
    return next(specifier, context);
  },

  load(url, context, next) {
    if (url === emptyModule) {
      return { format: "commonjs", source: "", shortCircuit: true };
    }
    if (!url.endsWith(".tsx")) return next(url, context);
    const { outputText } = ts.transpileModule(
      readFileSync(fileURLToPath(url), "utf8"),
      {
        compilerOptions: {
          jsx: ts.JsxEmit.ReactJSX,
          module: ts.ModuleKind.CommonJS,
          target: ts.ScriptTarget.ES2022,
          esModuleInterop: true,
        },
      },
    );
    return { format: "commonjs", source: outputText, shortCircuit: true };
  },
});
