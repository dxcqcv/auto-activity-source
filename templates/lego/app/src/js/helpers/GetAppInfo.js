/*得到壹钱包客户端系统和版本号---start---*/
export default function getAppInfo() {
  let ua = window.YqbNativeUserAgentForTest || window.navigator.userAgent,
    //let ua = "1qianbao-android-5.1.9.0",
    androidRegExp = /1qianbao-android-(\d+)(\.\d+)+/,
    iosRegExp = /1qianbao-ios-(\d+)(\.\d+)+/,
    version = "",
    systemName = "";
  if (androidRegExp.test(ua)) {
    version = ua.match(androidRegExp)[0].replace(/1qianbao-android-/, "");
    systemName = "android";
  } else if (iosRegExp.test(ua)) {
    version = ua.match(iosRegExp)[0].replace(/1qianbao-ios-/, "");
    systemName = "ios";
  } else {
    return false;
  }
  return {
    system: systemName,
    version: version
  };
}
