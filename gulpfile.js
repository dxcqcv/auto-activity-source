const fs = require('fs')
const path = require('path')
const gulp = require('gulp')
const unzip = require('gulp-decompress')
const rm = require('del')
const chalk = require('chalk')

const updatePath = './update'

// check
gulp.task('check', (cb) => {
	const [name] = getFolders(`${updatePath}/uncompressed/`)
	if(!name) {
		throw Error(chalk.red.bold('no zip file'))
	}
	cb()
})

gulp.task('clean',['check'], async () => {
	return await Promise.all([
		rm(`${updatePath}/temp/*`),
		rm(`${updatePath}/old/*`),
	])
})

gulp.task('unzip',['clean'], () => 
	gulp.src(`${updatePath}/uncompressed/*.zip`)
		.pipe(unzip())
		.pipe(gulp.dest(`${updatePath}/temp`))
)

gulp.task('replace',['unzip'], async () => {
	const [name] = fs.readdirSync(`${updatePath}/uncompressed/`)
									 .map(n => n.split('.')[0])

	const aaPath = `${updatePath}/temp/${name}`
	const folders = getFolders(aaPath)
	let rmDir,destPath 

	return await Promise.all(
		folders.map(file => {

			const zipPath = `${aaPath}/${file}`

			if(/^dist-frame/.test(file)) {
				destPath = './'
				rmDir = './dist'
				return update({rmDir, zipPath, destPath})

			}
			if(/^dist-lottery/.test(file)) {
				destPath = './templates/lotteryNine/app/'
				rmDir = './templates/lotteryNine/app/dist'
				return update({rmDir, zipPath, destPath})

			}
			if(/^getPrize/.test(file)) {
				destPath = './templates/'
				rmDir = './templates/getPrize'
				return update({rmDir, zipPath, destPath})

			}
			if(/^register/.test(file)) {
				destPath = './templates/'
				rmDir = './templates/register'
				return update({rmDir, zipPath, destPath})

			}
			if(/^server/.test(file)) {
				destPath = './'
				rmDir = './server'
				return update({rmDir, zipPath, destPath})
			}

		})
	)
})

gulp.task('clear', ['replace'], async() => 

	await rm(`${updatePath}/uncompressed/*`)
)

gulp.task('default', ['check','clean','unzip','replace','clear'])

function getFolders(dir) {
	return fs.readdirSync(dir)
	  .filter(file => path.extname(file).toLowerCase() == '.zip')
}

async function update({rmDir, zipPath, destPath}) {
	await rm([`${rmDir}`])
	return new Promise((res, rej) => {
		gulp.src(zipPath)
			.pipe(unzip())
			.on('error', rej)
			.pipe(gulp.dest(destPath))
			.on('end', res)
			
		console.log(chalk.green.bold(`Replaced ${zipPath}`))
	})
}
