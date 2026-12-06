import path from "node:path";

import netlify from "@netlify/vite-plugin";
import solid from "@solidjs/vite-plugin";
import tailwindcss from "@tailwindcss/vite";
import { fileRoutes } from "filesystem-routing/vite";
import solidSvg from "vite-plugin-solid-svg";
import { defineConfig, lazyPlugins } from "vite-plus";

export default defineConfig({
  staged: {
    "*": "vp check --fix",
  },
  fmt: {
    tabWidth: 2,
    useTabs: false,
    semi: true,
    singleQuote: false,
    trailingComma: "all",
    bracketSpacing: true,
    arrowParens: "always",
    sortTailwindcss: {
      stylesheet: "./src/index.css",
      functions: ["clsx", "cn", "cva", "twMerge"],
    },
    sortImports: {
      internalPattern: ["~/**", "@/**"],
    },
    ignorePatterns: [
      "dist/**",
      ".output/**",
      ".vinxi/**",
      ".turbo/**",
      "node_modules/**",
      "public/**",
      "bun.lock",
    ],
  },
  lint: {
    plugins: ["typescript", "unicorn", "oxc", "import"],
    categories: {
      correctness: "error",
    },
    env: {
      builtin: true,
      browser: true,
      node: true,
    },
    rules: {
      "no-unassigned-vars": "off",
      "no-unused-vars": [
        "warn",
        {
          argsIgnorePattern: "^_",
          varsIgnorePattern: "^_",
          caughtErrorsIgnorePattern: "^_",
        },
      ],
      "unicorn/filename-case": "off",
      "vite-plus/prefer-vite-plus-imports": "error",
    },
    ignorePatterns: [
      "dist/**",
      ".output/**",
      ".vinxi/**",
      ".turbo/**",
      "node_modules/**",
      "public/**",
      "bun.lock",
    ],
    options: {
      typeAware: true,
      typeCheck: true,
    },
    jsPlugins: [
      {
        name: "vite-plus",
        specifier: "vite-plus/oxlint-plugin",
      },
    ],
  },
  plugins: lazyPlugins(() => [
    solid({
      start: {
        middleware: "./src/middleware.ts",
      },
      ssr: true,
      extensions: [".jsx", ".tsx"],
    }),
    netlify({
      build: {
        enabled: true,
      },
    }),
    fileRoutes({ httpMethods: true }),
    solidSvg({
      defaultAsComponent: true,
    }),
    tailwindcss(),
  ]),
  resolve: {
    alias: {
      "~": path.resolve(import.meta.dirname, "./src"),
    },
  },
});
