import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from 'eslint-config-next/core-web-vitals'
import nextTs from 'eslint-config-next/typescript'
import baseConfig from "./base.mjs";

const nextjsConfig = defineConfig([
    ...nextVitals,
    ...nextTs,
    ...baseConfig,
    globalIgnores([
        // Default ignores of eslint-config-next:
        '.next/**',
        'out/**',
        'build/**',
        'next-env.d.ts',
    ]),
]);

export default nextjsConfig;
