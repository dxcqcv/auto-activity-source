const path = require("path");
const HtmlWebpackPlugin = require("html-webpack-plugin");
const webpack = require("webpack");
const fs = require("fs");
// const babelConfig = JSON.parse(fs.readFileSync(".babelrc"));

const HtmlWebpackHarddiskPlugin = require("html-webpack-harddisk-plugin");
const BrowserSyncPlugin = require("browser-sync-webpack-plugin");

const appPath = "../app/";
// LOADERS
const rules = {
  js: {
    test: /\.js?$/,
    use: {
      loader: "babel-loader",
      options: {
        presets: [
          [
            require.resolve("@babel/preset-env"),
            {
              targets: {
                browsers: ["last 2 versions", "ie 9", "safari >= 7"],
                ios: "8",
                android: "4.4"
              },
              useBuiltIns: "entry",
              include: [],
              exclude: []
            }
          ],
          require.resolve("@babel/preset-react")
        ],
        plugins: [
          require.resolve("babel-plugin-syntax-dynamic-import"),
          require.resolve("@babel/plugin-transform-runtime")
        ]
      }
      // options: {
      //   presets: babelConfig.presets.map(preset => [
      //     require.resolve(`${preset}`),
      //     {
      //       targets: {
      //         browsers: ["last 2 versions", "ie 9", "safari >= 7"],
      //         ios: "8",
      //         android: "4.4"
      //       },
      //       useBuiltIns: "entry",
      //       include: [],
      //       exclude: []
      //     }
      //   ]),
      //   plugins: babelConfig.plugins.map(plugin => require.resolve(`${plugin}`))
      // }
    },
    exclude: /node_modules/
  },
  html: {
    test: /\.pug$/,
    use: ["pug-loader"],
    exclude: /node_modules/
  },

  ts: {
    test: /\.tsx?$/,
    include: path.resolve(__dirname, `${appPath}src/js/`),
    use: ["ts-loader"],
    exclude: /node_modules/
  },

  img: {
    test: /\.(png|jpe?g|gif|svg)(\?.*)?$/,
    loader: "url-loader",
    options: {
      limit: 1000,
      name: "img/[name].[ext]"
    }
  },
  fonts: {
    test: /\.(woff2?|eot|ttf|otf)(\?.*)?$/,
    loader: "url-loader",
    options: {
      limit: 1000,
      name: "fonts/[name].[hash:7].[ext]"
    }
  }
};

// CONFIG

const config = (module.exports = {});

// console.log("dir");
// console.log(path.resolve(__dirname, "../../../pureOTP-loaders/node_modules"));

config.resolve = {
  // modules: [
  //   path.resolve(__dirname, "../../../pureOTP-loaders/node_modules"),
  //   "node_modules"
  // ],

  // modules: ["../../../pureOTP-loaders"],
  // modules: [path.resolve(__dirname, "../../../pureOTP-loaders/node_modules")],
  extensions: [".tsx", ".ts", ".js", ".css", ".styl", ".pug", ".json"],
  mainFields: ["browser", "module", "main"]
};

// config.resolveLoader = {
//   root: path.resolve(__dirname, "../../../pureOTP-loaders/node_modules")
// };

config.module = {
  rules: [rules.ts, rules.js, rules.html, rules.img, rules.fonts]
};

config.plugins = [
  new HtmlWebpackPlugin({
    title: "index",
    hash: false,
    minify: {
      removeComments: true,
      collapseWhitespace: true,
      removeRedundantAttributes: true,
      useShortDoctype: true,
      removeEmptyAttributes: true,
      removeStyleLinkTypeAttributes: true,
      keepClosingSlash: true,
      minifyJS: true,
      minifyCSS: true,
      minifyURLs: true
    },
    // necessary to consistently work with multiple chunks via CommonsChunkPlugin
    chunksSortMode: "dependency",
    filename: path.resolve(__dirname, `${appPath}dist/index.html`),
    alwaysWriteToDisk: true,
    inject: true,
    template: path.resolve(__dirname, `${appPath}src/index.pug`)
  }),
  new HtmlWebpackHarddiskPlugin(),
  new webpack.HashedModuleIdsPlugin(),
  new BrowserSyncPlugin({
    host: "localhost",
    port: 3000,
    proxy: "http://localhost:9988/"
  })
];

config.context = path.resolve(__dirname, "./");
// config.context = path.resolve(__dirname, "../../../pureOTP-loaders/");
config.entry = {
  index: [
    // require.resolve("../app/src/js/config/polyfills"),
    // require.resolve("ts-polyfill"),
    require.resolve("babel-polyfill"),
    path.resolve(__dirname, `${appPath}src/js/index.tsx`)
  ]
};

config.output = {
  path: path.join(__dirname, `${appPath}dist`),
  chunkFilename: "js/[name].[contenthash].js"
};

config.optimization = {
  runtimeChunk: "single",
  splitChunks: {
    maxSize: 200000,
    minSize: 100000,
    cacheGroups: {
      vendor: {
        test: /[\\/]node_modules[\\/]/,
        name: "vendors",
        chunks: "all"
      }
    }
  }
};

// Some libraries import Node modules but don't use them in the browser.
// Tell Webpack to provide empty mocks for them so importing them works.
config.node = {
  dgram: "empty",
  fs: "empty",
  net: "empty",
  tls: "empty",
  child_process: "empty"
};
