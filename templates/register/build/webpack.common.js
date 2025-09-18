const path = require("path");
const HtmlWebpackPlugin = require("html-webpack-plugin");
const webpack = require("webpack");

const { VueLoaderPlugin } = require("vue-loader");

const HtmlWebpackHarddiskPlugin = require("html-webpack-harddisk-plugin");
const BrowserSyncPlugin = require("browser-sync-webpack-plugin");

const appPath = "../app/";
// LOADERS
const rules = {
  js: {
    test: /\.js?$/,
    use: ["babel-loader"],
    exclude: /node_modules/
  },
  html: {
    test: /\.pug$/,
    use: ["pug-loader"],
    exclude: /node_modules/
  },

  vue: {
    test: /\.vue$/,
    use: ["vue-loader"],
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

config.resolve = {
  alias: {
    vue$: "vue/dist/vue.esm.js"
  },

  extensions: [".vue", ".js", ".css", ".styl", ".pug", ".json"],
  mainFields: ["browser", "module", "main"]
};

config.module = {
  rules: [rules.vue, rules.js, rules.html, rules.img, rules.fonts]
};

config.plugins = [
  new VueLoaderPlugin(),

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
    template: path.resolve(__dirname, `${appPath}src/index.html`)
  }),
  new HtmlWebpackPlugin({
    title: "download",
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
    filename: path.resolve(__dirname, `${appPath}dist/download.html`),
    alwaysWriteToDisk: true,
    inject: true,
    template: path.resolve(__dirname, `${appPath}src/download.html`)
  }),
  new HtmlWebpackHarddiskPlugin(),
  new webpack.HashedModuleIdsPlugin(),
  new BrowserSyncPlugin({
    host: "localhost",
    port: 3000,
    proxy: "http://localhost:9988/"
  })
];

config.entry = {
  index: [path.resolve(__dirname, `${appPath}src/js/index.js`)],

  download: [path.resolve(__dirname, `${appPath}src/js/download.js`)]
};

config.output = {
  path: path.join(__dirname, `${appPath}dist`),
  chunkFilename: "js/[name].[contenthash].js"
};

config.optimization = {
  runtimeChunk: "single",
  splitChunks: {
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
