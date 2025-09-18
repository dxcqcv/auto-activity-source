import getAppInfo from "./GetAppInfo";
export default function GetAppVersion() {
  return parseFloat(getAppInfo().version, 10);
}
