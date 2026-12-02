import { resolve } from "node:path";
import { expect, it } from "vitest";
import transformImports from "./index";

it("applies include and exclude globs relative to the configured cwd", () => {
  const cwd = resolve("project");
  const [plugin] = [transformImports.raw(
    { cwd, modules: [], includes: ["src/**/*.{ts,tsx}"], excludes: ["**/generated/**"] },
    { framework: "rollup", versions: {} }
  )].flat();

  expect(plugin.transformInclude?.(resolve(cwd, "src/components/App.tsx"))).toBe(true);
  expect(plugin.transformInclude?.(resolve(cwd, "src/generated/App.tsx"))).toBe(false);
  expect(plugin.transformInclude?.(resolve(cwd, "src/App.css"))).toBe(false);
});
