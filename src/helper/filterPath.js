export function filterPath (url) {
  // the url is like /static/projects/lotteryNine-home/list/lotteryNine-97/app/dist/index.html or /static/projects/pureOTP-home/list/pureOTP-100/app/dist/index.html#/
  if (!url) return url
  return url
    .split('/')
    .find((el, index, array) => index ===  5)
}
