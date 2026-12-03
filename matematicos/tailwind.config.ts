import type { Config } from "tailwindcss";

const cor = (nome: string) => `rgb(var(--${nome}) / <alpha-value>)`;

const config: Config = {
  darkMode: "class",
  content: ["./app/**/*.{ts,tsx}", "./content/**/*.ts", "./lib/**/*.ts"],
  theme: {
    extend: {
      colors: {
        papel: cor("papel"),
        folha: cor("folha"),
        linha: cor("linha"),
        tinta: cor("tinta"),
        suave: cor("suave"),
        caneta: cor("caneta"),
        erro: cor("erro"),
        acerto: cor("acerto"),
        marca: cor("marca"),
      },
      fontFamily: {
        livro: ["Cambria", '"Iowan Old Style"', '"Palatino Linotype"', "Georgia", "serif"],
        sans: ['"Segoe UI"', "system-ui", "-apple-system", "Roboto", '"Helvetica Neue"', "Arial", "sans-serif"],
      },
      maxWidth: {
        texto: "68ch",
      },
    },
  },
  plugins: [],
};
export default config;
