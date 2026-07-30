import { defineConfig } from "eslint/config";
import baseConfig from "../../packages/config/eslint/base.mjs";

const eslintConfig = defineConfig([...baseConfig]);

export default eslintConfig;
