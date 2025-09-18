export default function GetUrlParms() {
  const result = {};
  const pretreatingUrl = location.href.split("?").map(v => v.split("&"));
  pretreatingUrl.map(function loop(val) {
    if (val.constructor === Array) {
      val.map(loop);
      return;
    }
    if (val.indexOf("=") !== -1) {
      // remove hash
      let [removeHS] = val.split("#/");

      // avoid multi = in removeHS
      let removeHSIndex = removeHS.indexOf("=");
      let removeHSSplit = [
        removeHS.slice(0, removeHSIndex),
        removeHS.slice(removeHSIndex + 1)
      ];
      let [key, value] = removeHSSplit;

      // let [key, value] = removeHS.split("=");
      // remove slash
      result[key] = value.split("/")[0];
    }
  });
  return result;
}
