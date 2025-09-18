const autoprefixer = require("autoprefixer");
const px2viewport = require("postcss-px-to-viewport");
const aspectRatio = require("postcss-aspect-ratio-mini");
const writeSvg = require("postcss-write-svg");

const postcssOptions = {
  loader: "postcss-loader",
  options: {
    plugins: [
      require("postcss-flexbugs-fixes"),
      autoprefixer({
        browsers: [
          ">1%",
          "last 4 versions",
          "Firefox ESR",
          "Android 4.4",
          "ios 8",
          "not ie < 9" // React doesn't support IE8 anyway
        ],
        flexbox: "no-2009"
      }),
      px2viewport({
        viewportWidth: 750,
        viewportHeight: 1670,
        unitPrecision: 5,
        viewportUnit: "vw",
        selectorBlackList: [],
        minPixelValue: 1,
        mediaQuery: false
      }),
      writeSvg({ utf8: false }),
      aspectRatio()
    ]
  }
};

module.exports = postcssOptions;
