import Axios from "./SetAxios";
import GetDeviceInfo from "./GetDeviceInfo";
// import FingerPrint from "./FingerPrint";

export default function getClientId({ outsideTag } = { outsideTag: "inner" }) {
  if (outsideTag === "outside") {
    // let f = FingerPrint();
    let fingerprint = new f();
    // console.log(getState().globalData.outsideTag);
    // console.log(fingerprint.getFPInfo());
    Axios.interceptors.request.use(
      config => {
        config.headers.common["devInfo"] = encodeURIComponent(
          fingerprint.getFPInfo().device
        );
        return config;
      },
      err => {
        return Promise.reject(err);
      }
    );
    return fingerprint.getFPInfo().fingerPrintNew;
  } else {
    let deviceInfo = GetDeviceInfo();
    // send deviceInfo before ajax
    Axios.interceptors.request.use(
      config => {
        config.headers.common["devInfo"] = encodeURIComponent(deviceInfo);
        return config;
      },
      err => {
        return Promise.reject(err);
      }
    );
    // real

    // let appVersion = GetAppVersion();
    if (window.YiQianBao && window.YiQianBao.mock !== 1) {
      var { token_no } = JSON.parse(deviceInfo);
    } else {
      var token_no = 1;
    }
    return token_no;
  }
}
