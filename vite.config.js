import { resolve } from "path";
import { defineConfig } from "vite";

export default defineConfig({
  root: "src/",

  build: {
    outDir: "../dist",
    rollupOptions: {
      input: {
        main: resolve(__dirname, "src/index.html"),
        about: resolve(__dirname, "src/about.html"),
        destinations: resolve(__dirname, "src/destinations.html"),
        destination: resolve(__dirname, "src/destination.html"),


      },
    },
  },
});