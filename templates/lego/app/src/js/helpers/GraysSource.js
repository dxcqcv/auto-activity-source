import sourceUrl from "./SourceUrl";
import Axios from "./SetAxios";
import GetUrlParms from "./GetUrlParms";
import AddGray from "./AddGray";

export default function GraysSource() {
  return new Promise(async (res, rej) => {
    try {
      // const { data: mainSource } = await Axios.get(sourceUrl);
      const data = await Axios.get(sourceUrl);

      const urlParms = GetUrlParms();
      const canary = urlParms["canary"];
      const isGray = !!canary;
      if (isGray) res(getJsonVal(data));
      else res(data);
    } catch (error) {
      rej(error);
    }
  });
}

function getJsonVal(json) {
  const kvArr = Object.entries(json);
  kvArr.map(([key, val]) => (json[key] = handleJsonUrl(val)));
  return json;
}

function handleJsonUrl(url) {
  if (url === undefined) return url;
  if (url.constructor === Array) {
    return url.map(u => handleJsonUrl(u));
  }
  if (Object.prototype.toString.call(url).slice(8, -1) === "Object") {
    // open obj and change url first
    // then rebuild an obj with new url
    return Object.entries(url)
      .map(([k, v]) => ({ [k]: handleJsonUrl(v) }))
      .reduce((acc, cur) => {
        acc[Object.keys(cur)] = Object.values(cur).shift();
        return acc;
      }, {});
  }
  if (/^http/.test(url)) {
    return AddGray(url);
  }

  return url;
}
