// const { HOME } = require("../config/routeCodes");
// const sourceUrl = `${location.origin}${HOME}static/json/config.json`;
// // const sourceUrl = `${location.origin}/${HOME}static/json/config.json`;
// export default sourceUrl;

const sourceUrl = `${location.origin}${location.pathname.replace(
  /index.html/,
  ""
)}static/json/config.json`;
export default sourceUrl;
