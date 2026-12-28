import eslint from "@eslint/js";
import prettier from "eslint-config-prettier";
import astro from "eslint-plugin-astro";
import globals from "globals";
import tseslint from "typescript-eslint";

export default tseslint.config(
  eslint.configs.recommended,
  ...tseslint.configs.recommended,
  ...astro.configs["flat/recommended"],
  ...astro.configs["flat/jsx-a11y-recommended"].filter(Boolean),
  prettier,
  {
    languageOptions: {
      globals: {
        ...globals.browser,
        ...globals.node
      }
    }
  },
  {
    ignores: [
      "build/",
      ".astro/",
      ".svelte-kit/",
      "src/lib/graphql/schema.graphql",
      "src/lib/graphql/graphql-env.d.ts",
      "src/lib/graphql/graphql-cache.d.ts",
      ".scratch/",
      ".delta/"
    ]
  }
);
