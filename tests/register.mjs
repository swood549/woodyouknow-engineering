// Lets Node run the TypeScript source directly: resolves "@/..." and
// extensionless relative imports the way Next.js does.
import { existsSync } from "node:fs";
import { registerHooks } from "node:module";
import { fileURLToPath } from "node:url";

const src = new URL("../src/", import.meta.url);

registerHooks({
  resolve(specifier, context, next) {
    const isAlias = specifier.startsWith("@/");
    if (isAlias || specifier.startsWith(".")) {
      const url = isAlias
        ? new URL(`${specifier.slice(2)}.ts`, src)
        : new URL(`${specifier}.ts`, context.parentURL);
      if (existsSync(fileURLToPath(url))) return next(url.href, context);
    }
    return next(specifier, context);
  },
});
