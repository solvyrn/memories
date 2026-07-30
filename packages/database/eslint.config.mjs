import { defineConfig, globalIgnores } from "eslint/config";
import baseConfig from "../config/eslint/base.mjs";

const eslintConfig = defineConfig([
    ...baseConfig,
    globalIgnores(["src/generated/**"]),
]);

export default eslintConfig;
