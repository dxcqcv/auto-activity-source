const { HOME } = require("../config/routeCodes");

export default function convertPicPath(name = "") {
  if (name === "") return "";
  const nameArr = name.split(",");
  return nameArr.map(v => {
    if (/^https?/.test(v)) return v;
    else return `${location.origin}${HOME}img/${v}`;
  });
}
