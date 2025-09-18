export default function addGray(url) {
  if (!/^http/.test(url)) return url;
  const deCodeUrl = decodeURI(url);
  const [hashBefore, hashAfter] = deCodeUrl.split("#");
  const isQuery = hashBefore.indexOf("?") > -1;
  let grayUrl;
  const grayFlag = "canary=gray";

  if (deCodeUrl.indexOf(grayFlag) > -1) {
    return deCodeUrl;
  }
  if (isQuery) {
    grayUrl = `${hashBefore}&${grayFlag}${hashAfter ? "#" + hashAfter : ""}`;
  } else {
    grayUrl = `${hashBefore}?${grayFlag}${hashAfter ? "#" + hashAfter : ""}`;
  }

  return grayUrl;
}
