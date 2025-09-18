export default function receiveMessage(react, { data, origin }) {
  if (
    origin === "http://localhost:3322" ||
    origin === "http://localhost:4155" ||
    origin === "http://localhost:6155" ||
    origin === "http://10.59.17.110:6155" ||
    origin === "http://10.59.17.110:4155" ||
    origin === "http://10.59.17.119:4155" ||
    origin === "http://10.59.17.119:6155"
  ) {
    // const reqImg = require.context("../../img", false, /\.(jpg|png)$/);
    // reqImg.keys().forEach(reqImg);
    Object.keys(data).map(key => {
      react.setState(state => ({
        source: Object.assign({}, state.source, { [key]: data[key] })
      }));
    });
  } else {
    window.removeEventListener("message", receiveMessage, false);
  }
}
