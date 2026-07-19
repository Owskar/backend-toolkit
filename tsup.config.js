const { defineConfig } = require("tsup");

module.exports = defineConfig({
  entry: ["src/index.js"],
  format: ["cjs"],
  outDir: "dist",
  target: "node18",
  splitting: false,
  sourcemap: true,
  clean: true,
  minify: false,
  dts: false,
});
