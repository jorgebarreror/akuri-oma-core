// Akuri-OMA — ESLint (flat config). Install the dev deps first:
//   npm i -D eslint eslint-config-next @eslint/eslintrc
import { FlatCompat } from "@eslint/eslintrc";

const compat = new FlatCompat({ baseDirectory: import.meta.dirname });

const config = [
  {
    ignores: [".next/**", "node_modules/**", "next-env.d.ts", "src/app/shared/design/**", "src/app/shared/ux/**"],
  },
  ...compat.extends("next/core-web-vitals", "next/typescript"),
];

export default config;
