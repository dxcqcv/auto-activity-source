import Domain from "./SwitchDomain";
import Mzone from "./SwitchMzone";
import Axios from "./SetAxios";
import isBrowserClient from "./IsBrowserClient";
export default async function convertState({ outsideTag }) {
  try {
    const appId = isBrowserClient();

    const isWx = /\bMicroMessenger\b/.test(window.navigator.userAgent);
    const isAlipay = /\bAlipayClient\b/.test(window.navigator.userAgent);

    // 联登
    if (
      outsideTag === "outside" &&
      location.origin !== "file://" &&
      !isWx &&
      !isAlipay
    ) {
      const mzoneUrl = `${Mzone.Domain}/token/yqb.json`;
      const mzoneData = {
        deviceId: randomString(),
        appId: "100001"
      };
      const { data: { data: { token } } } = await Axios.post(
        mzoneUrl,
        mzoneData
      );

      const cookieUrl = "op_apply_internal_h5_cookie_by_token";
      const cookieData = {
        appId,
        token,
        domainType: `${Domain.isOneqianbao ? 1 : 2}`
      };
      await Axios.post(
        `${Domain.MTPURLmobile}/mtp-web/h5/${cookieUrl}.json`,
        cookieData
      );
    }
  } catch (error) {
    console.log(error);
  }
}
function randomString(t) {
  t = t || 32;
  var s = "ABCDEFGHJKMNPQRSTWXYZabcdefhijkmnprstwxyz2345678",
    o = s.length,
    a = "";
  for (let i = 0; t > i; i++) a += s.charAt(Math.floor(Math.random() * o));
  return a;
}
