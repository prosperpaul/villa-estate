// ESLint: catches common React / Next.js mistakes. Run with `npm run lint`.
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const config = [
  ...nextVitals,
  ...nextTs,
  { ignores: [".next/**", "node_modules/**", "next-env.d.ts"] },
  {
    // Strict React 19 performance advice. A few older components set state in an
    // effect on purpose (e.g. reading localStorage after load); report, don't fail.
    rules: { "react-hooks/set-state-in-effect": "warn" },
  },
];

export default config;
