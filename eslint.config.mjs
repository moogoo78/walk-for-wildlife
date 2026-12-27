import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  globalIgnores(['.next/**', 'out/**', 'compare-report/**', 'next-env.d.ts']),
  {
    rules: {
      // 靜態輸出（output: export）不做圖片最佳化，直接用 <img>
      '@next/next/no-img-element': 'off',
    },
  },
]);

export default eslintConfig;
