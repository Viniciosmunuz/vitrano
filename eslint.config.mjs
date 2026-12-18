import { dirname } from 'path';
import { fileURLToPath } from 'url';
import { FlatCompat } from '@eslint/eslintrc';

const compat = new FlatCompat({ baseDirectory: dirname(fileURLToPath(import.meta.url)) });

const config = [
  { ignores: ['.next/**', 'node_modules/**', 'out/**', 'next-env.d.ts', '.claude/**', '.netlify/**'] },
  ...compat.extends('next/core-web-vitals', 'next/typescript'),
  { files: ['*.mjs'], rules: { 'import/no-anonymous-default-export': 'off' } },
];

export default config;
