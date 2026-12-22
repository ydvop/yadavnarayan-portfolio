import type { Config } from "tailwindcss";

// Only Tailwind's base reset is used; the design lives in app/globals.css.
export default { content: ["./app/**/*.tsx", "./components/**/*.tsx"] } satisfies Config;
