export default function formatAmount(number) {
  var amtArr = new Array();
  if (isNaN(number)) {
    amtArr[0] = "0.";
    amtArr[1] = "00";
    return amtArr;
  }
  number = parseFloat((number + "").replace(/[^\d\.-]/g, "")).toFixed(2) + "";
  var l = number
      .split(".")[0]
      .split("")
      .reverse(),
    r = number.split(".")[1],
    i,
    t = "";
  for (i = 0; i < l.length; i++) {
    t += l[i] + ((i + 1) % 3 == 0 && i + 1 != l.length ? "," : "");
  }
  amtArr = (
    t
      .split("")
      .reverse()
      .join("") +
    "." +
    r
  ).split(".");
  if (amtArr.length > 0) {
    amtArr[0] = amtArr[0] + ".";
  }
  return amtArr.join("");
}
