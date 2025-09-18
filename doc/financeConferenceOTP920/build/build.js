require('./check-versions')()

process.env.NODE_ENV = 'production'

var ora = require('ora')
var fs = require("fs");
var rm = require('rimraf')
var path = require('path')
var chalk = require('chalk')
var webpack = require('webpack')
var config = require('../config')
var webpackConfig = require('./webpack.prod.conf')
var os = require('os')
var archiver = require('archiver');
var archive = archiver('zip', {
    zlib: { level: 9 } // Sets the compression level.
});
var sep = os.platform().indexOf('win32') > -1 ? '\\' : '/'
var projectName = path.resolve(__dirname, '..').split(sep)[path.resolve(__dirname, '..').split(sep).length - 1];
var output = fs.createWriteStream('./'+ projectName +'.izip');

var spinner = ora('building for production...')
spinner.start()

rm(path.join(config.build.assetsRoot, config.build.assetsSubDirectory), err => {
  if (err) throw err
  webpack(webpackConfig, function (err, stats) {
    spinner.stop()
    if (err) throw err

    console.log(output)
    output.on('close', function() {
      console.log(archive.pointer() + ' total bytes');
      console.log('archiver has been finalized and the output file descriptor has closed.');
    });

    archive.pipe(output);
    archive.directory(projectName + '/', projectName);
    archiver.registerFormat('izip', require('../src/lib/izip.js'));
    archive.finalize();
      
    process.stdout.write(stats.toString({
      colors: true,
      modules: false,
      children: false,
      chunks: false,
      chunkModules: false
    }) + '\n\n')

    console.log(chalk.cyan('  Build complete.\n'))
    console.log(chalk.yellow(
      '  Tip: built files are meant to be served over an HTTP server.\n' +
      '  Opening index.html over file:// won\'t work.\n'
    ))
  })
})
