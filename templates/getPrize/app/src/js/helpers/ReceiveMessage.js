export default function receiveMessage(vue, { data, origin }) {
  if (
    origin === "http://localhost:3322" ||
    origin === "http://localhost:4155" ||
    origin === "http://localhost:6155" ||
    origin === "http://10.59.17.110:6155" ||
    origin === "http://10.59.17.110:4155" ||
    origin === "http://10.59.17.119:4155" ||
    origin === "http://10.59.17.119:6155"
  ) {
    Object.keys(data).map(key => {
      switch(key) {
        case "descPathList":
        case "topPathList":
          if(typeof data[key] === "string") data[key] = data[key].split(",")
          break
        case "rulesGather":
        case "cardListGather":
        case "APrizeGather":
        case "BPrizeGather":
        case "CPrizeGather":
        case "DPrizeGather":
        case "EPrizeGather":
        case "FPrizeGather":
        case "GPrizeGather":
        case "HPrizeGather":
        case "IPrizeGather":
        case "JPrizeGather":
          if(typeof data[key] === "string") data[key] = JSON.parse(data[key])
          break
        case "showResultPopup":
          if(data[key] !=="" && data[key] !=="Rule" && typeof vue.handleShowPopup === 'function') vue.handleShowPopup(data[key])
          if(data[key] === "Rule" ) window.ShowRules()
          if(data[key] ==="" && typeof vue.handleShowPopup === 'function')vue.closePopup({isShowedPopup:false})
          break
      }
      vue.$set(vue.source, `${key}`, data[key])
    });
  } else {
    window.removeEventListener("message", receiveMessage, false);
  }
}
