const path = require("path");
const MiniCssExtractPlugin = require("mini-css-extract-plugin");
const OptimizeCSSAssetsPlugin = require("optimize-css-assets-webpack-plugin");
const UglifyJsPlugin = require("uglifyjs-webpack-plugin");
const CleanWebpackPlugin = require("clean-webpack-plugin");
const BundleAnalyzerPlugin = require("webpack-bundle-analyzer")
  .BundleAnalyzerPlugin;
const merge = require("webpack-merge");
const common = require("./webpack.common.js");
const postcssOptions = require("./globalOptions.js");
const CopyWebpackPlugin = require("copy-webpack-plugin");

// VARS
const appPath = "../app";
const routeCodes = require("../app/src/js/config/routeCodes.js");
const { HOME } = routeCodes;

const getDiff = (string, diffBy) => string.split(diffBy).join("");
const routeDir = Object.keys(routeCodes)
  // get path diff with HOME
  .map(key => key !== "HOME" && getDiff(routeCodes[key], routeCodes["HOME"]))
  // filter false
  .filter(p => p);
// const BASE_ENV = process.env.BASE_ENV;

// const ENV_DEVELOPMENT = BASE_ENV === "development";
// const ENV_PRODUCTION = BASE_ENV === "production";

const config = { output: {}, plugins: [], module: { rules: [] } };

const extractTextConfig = [
  {
    loader: MiniCssExtractPlugin.loader,
    options: {
      // you can specify a publicPath here
      // by default it use publicPath in webpackOptions.output
      fallback: "style-loader",
      publicPath: "../"
    }
  },

  'css-loader?modules,localIdentName="[name]-[local]-[hash:base64:6]"',

  postcssOptions,
  "stylus-loader"
];

const extractTextConfigGlobal = [
  {
    loader: MiniCssExtractPlugin.loader,
    options: {
      // you can specify a publicPath here
      // by default it use publicPath in webpackOptions.output
      fallback: "style-loader",
      publicPath: "../"
    }
  },
  "css-loader",
  postcssOptions,
  "stylus-loader"
];

config.devtool = false;

config.output.filename = "js/[name].[contenthash].js";
config.output.chunkFilename = "js/[name].[contenthash].js";

config.mode = "production";
config.plugins.push(
  new CleanWebpackPlugin(
    [
      `${appPath}${HOME}/static`,
      `${appPath}${HOME}/js`,
      `${appPath}${HOME}/css`,
      `${appPath}/log/*`,
      `${appPath}${HOME}/img`
    ],
    {
      root: path.resolve(__dirname, "../app"),
      verbose: true,
      dry: false
    }
  ),
  new MiniCssExtractPlugin({
    chunkFilename: "css/[name].[contenthash].css"
  }),
  new BundleAnalyzerPlugin({
    analyzerMode: "static",
    reportFilename: "../log/report.html",
    openAnalyzer: false
  })
);

config.optimization = {
  minimizer: [
    new UglifyJsPlugin({
      uglifyOptions: {
        parse: {
          // we want uglify-js to parse ecma 8 code. However we want it to output
          // ecma 5 compliant code, to avoid issues with older browsers, this is
          // whey we put `ecma: 5` to the compress and output section
          // https://github.com/facebook/create-react-app/pull/4234
          ecma: 8
        },
        compress: {
          ecma: 5,
          warnings: false,
          // Disabled because of an issue with Uglify breaking seemingly valid code:
          // https://github.com/facebook/create-react-app/issues/2376
          // Pending further investigation:
          // https://github.com/mishoo/UglifyJS2/issues/2011
          comparisons: false,
          // Don't inline functions with arguments, to avoid name collisions:
          // https://github.com/mishoo/UglifyJS2/issues/2842
          inline: 1
        },
        mangle: {
          safari10: true
        },
        output: {
          ecma: 5,
          comments: false,
          // Turned on because emoji and regex is not minified properly using default
          // https://github.com/facebook/create-react-app/issues/2488
          ascii_only: true
        }
      },
      // Use multi-process parallel running to improve the build speed
      // Default number of concurrent runs: os.cpus().length - 1
      parallel: true,
      // Enable file caching
      cache: true
    }),
    // copy custom static assets
    new CopyWebpackPlugin([
      {
        from: path.resolve(__dirname, "../app/src/static"),
        to: path.resolve(__dirname, `../app/${HOME}/static`),
        ignore: ["node_modules", "projects/**/*", "archive"]
      },
      ...routeDir.map(dir => {
        return {
          from: path.resolve(__dirname, `../app/${HOME}/index.html`),
          to: path.resolve(__dirname, `../app/${HOME}/${dir}`),
          ignore: ["node_modules", "projects/**/*", "archive"]
        };
      })
    ]),
    new OptimizeCSSAssetsPlugin({})
  ]
};

config.module.rules.push({
  test: /\.(styl|css)/,
  include: path.join(__dirname, `${appPath}/src/js`),
  use: extractTextConfig
});

config.module.rules.push({
  test: /\.(styl|css)/,
  include: path.join(__dirname, `${appPath}/src/css`),
  use: extractTextConfigGlobal
});

module.exports = merge(common, config);
