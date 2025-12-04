import type { Config } from "tailwindcss";

/** @type {import('tailwindcss').Config} */
const config: Config = {
    darkMode: "class",
    content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
    theme: {
        screens: {
            sm: "300px",
            md: "768px",
            lg: "1024px",
            xl: "1280px",
            "2xl": "1536px",
        },
        extend: {},
    },
    plugins: [],
};

export default config;
