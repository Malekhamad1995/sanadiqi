import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Third-party files mirrored from royalbev.com (WordPress theme/plugins, Lenis, fonts).
    "public/wp-content/**",
    "public/wp-includes/**",
    "public/vendor/**",
    // The theme's original (unoptimised) webpack build, input of optimize-assets.mjs.
    "scripts/royalbev/theme-js-src/**",
    // Royal Beverage clone, kept for reference only.
    "_archive/**",
  ]),
]);

export default eslintConfig;
