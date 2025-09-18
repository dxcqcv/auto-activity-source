const path = require("path");
const merge = require("webpack-merge");
const common = require("./webpack.common.js");
const postcssOptions = require("./globalOptions.js");
const express = require("express");

const HOST = "localhost";
const PORT = "9988";
const appPath = "../app/";

const config = { output: {}, module: { rules: [] } };

const rules = {
  localcss: {
    test: /\.(styl|css)/,
    include: path.join(__dirname, `${appPath}src/js`),
    use: [
      "style-loader",
      // "vue-style-loader",
      "css-loader",
      // 'css-loader?modules,localIdentName="[name]-[local]-[hash:base64:6]"',
      postcssOptions,
      "stylus-loader"
    ]
  },

  globalcss: {
    test: /\.(styl|css)/,
    include: path.join(__dirname, `${appPath}src/css`),
    use: [
      "style-loader",
      // "vue-style-loader",
      "css-loader",
      postcssOptions,
      "stylus-loader"
    ]
  }
};

config.devtool = "cheap-module-source-map";

config.mode = "development";

config.output.chunkFilename = "js/[name].js";

config.module.rules.push(rules.localcss);

config.module.rules.push(rules.globalcss);

config.devServer = {
  contentBase: path.resolve(__dirname, `${appPath}dist`),
  historyApiFallback: true,
  inline: true,
  host: HOST,
  port: PORT,
  before(app) {
    app.use(
      "/static/",
      express.static(path.join(__dirname, "../app/src/static"))
    );
  },
  stats: {
    cached: true,
    cachedAssets: true,
    chunks: true,
    chunkModules: false,
    colors: true,
    hash: false,
    reasons: true,
    timings: true,
    version: false
  }
};

module.exports = merge(common, config);
