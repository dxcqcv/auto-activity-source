// // 获取url参数，支持？#
// export default function GetUrlParms() {
//   var args = new Object();
//   var query = location.search.substring(1);
//   if (query == "") {
//     query = location.hash.substring(3);
//   }
//   // console.log(location.hash.substring(3));
//   var pairs = query.split("&");
//   for (var i = 0; i < pairs.length; i++) {
//     var pos = pairs[i].indexOf("=");
//     if (pos == -1) continue;
//     var argname = pairs[i].substring(0, pos);
//     var value = pairs[i].substring(pos + 1);
//     args[argname] = unescape(value);
//   }
//   // console.log(args);
//   return args;
// }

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
      let [key, value] = removeHS.split("=");
      // remove slash
      result[key] = value.split('/')[0];
    }
  });
  return result;
}

// var a =
//   "https://test2-d.stg.1qianbao.com/activity/h5/pureOTP181115/index.html?from=singlemessage#/?activityId=YHGH-0303&businessid=H5JFLMLKQ&channelid=H-100201";
