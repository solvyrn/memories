import { defineConfig } from "eslint/config";
import prettierConfig from "eslint-config-prettier/flat";
import prettierPlugin from "eslint-plugin-prettier/recommended";
import tseslint from "typescript-eslint";

const baseConfig = defineConfig([
    prettierConfig,
    prettierPlugin,
    {
        files: ["**/*.{ts,tsx}"],
        extends: [tseslint.configs.recommended],
    }
]);

export default baseConfig;
