const MonacoWebpackPlugin = require("monaco-editor-webpack-plugin");
const ForkTsCheckerWebpackPlugin = require("react-dev-utils/ForkTsCheckerWebpackPlugin");

module.exports = function override(config, env) {
  if (process.env.CLOUDFLARE_BUILD === "1") {
    // The Cloudflare build runs tsc directly. CRA's checker uses an older TypeScript profiling API.
    config.plugins = config.plugins.filter((plugin) => !(plugin instanceof ForkTsCheckerWebpackPlugin));
  }
  config.plugins = [
    ...config.plugins,
    new MonacoWebpackPlugin({
      languages: ["javascript", "typescript"],
    }),
  ];

  return config;
};
