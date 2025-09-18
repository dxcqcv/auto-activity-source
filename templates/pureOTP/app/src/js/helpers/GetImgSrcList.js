import ConvertPicPath from "./ConvertPicPath";

export default function GetImgSrcList(obj) {
  const imgSrcList = [];

  if (typeof obj === "string") {
    var obj = JSON.parse(obj);
  }
  Object.values(obj).map(function loop(v) {
    if (v.constructor === Array) {
      return v.map(loop);
    }
    if (/\.(jpe?g|png|gif|svg)$/.test(v)) imgSrcList.push(ConvertPicPath(v));
  });
  return imgSrcList;
}
