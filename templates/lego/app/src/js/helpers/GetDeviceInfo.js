import Domain from "./SwitchDomain";
import GetAppVersion from "./GetAppVersion";

export default function getDeviceInfo() {
  let deviceInfo;
  // let appVersion = window.YiQianBao.getAppVersion().split("_")[1];
  let appVersion = GetAppVersion();
  if (appVersion >= 5.9) {
    if (window.YiQianBao && window.YiQianBao.mock !== 1) {
      let deviceInfoStr = window.YiQianBao.UniversalJSFunction(
        "getDeviceInfoWithSpartaId"
      );
      let devInfo = JSON.parse(deviceInfoStr).devInfo;
      if (devInfo) {
        devInfo = decodeURIComponent(devInfo);
        // deviceInfo = JSON.parse(devInfo);
        deviceInfo = devInfo;
      } else {
        deviceInfo = deviceInfoStr;
      }
    } else {
      deviceInfo = null;
    }
  } else {
    deviceInfo =
      window.YiQianBao.mock !== 1
        ? window.YiQianBao.UniversalJSFunction("getDeviceInfo")
        : null;
  }
  return deviceInfo;
}
