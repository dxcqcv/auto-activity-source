export default function MobileDetect(ua) {
  let type, num;
  const md =
    ua.match(/Android (\d+(?:\.\d+){1,2})/) || ua.match(/OS ((\d+_?){2,3})\s/);
  if (md === null) return { type: "other", num: 0 };
  const version = md[0];
  type = version.match(/Android/) ? "Android" : "iOS";
  num = version.split(" ")[1];
  if (type === "Android")
    num = parseFloat(`${num.split(".")[0]}.${num.split(".")[1]}`);
  else num = +num.split("_")[0];
  return { type, num };
}
