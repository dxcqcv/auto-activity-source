
import Domain from "./SwitchDomain";
import Axios from "./SetAxios";
import isBrowserClient from "./IsBrowserClient";
import getDeviceInfo from "./GetDeviceInfo";
import GetClientId from "./GetClientId";

const appId = isBrowserClient();
export default async function callActivityDraw({
  activityId,
  context,
  succFn,
  failFn,
  outsideTag
}) {
  try {
    // console.log(112121)
    // await ConvertState({ outsideTag });
    const antiData = {
      clientId: "",
      operationType: "op_query_donation_info",
      appId
    };
    // 风控之反作弊
    const {
      status: antiCheatStatus,
      data: {
        resultCode: antiCheatResultCode,
        resultMsg: antiCheatResultMsg,
        fileName: antiCheatFileName,
        traceNo: antiCheatTraceNo,
        verifyNo: antiCheatVerifyNo
      }
    } = await Axios.post(
      `${Domain.MTPURLmobile}/mtp-web/h5/op_query_anti_cheat_policy.json`,
      antiData
    );

    // antiCheatFileName is false when use mock server
    if (antiCheatFileName) {
      await promiseCreateElement({
        tag: "script",
        type: "text/javascript",
        src: `${Domain.MTPURLd2}${antiCheatFileName}`
      });
    }

    if (antiCheatStatus !== 200 || antiCheatResultCode !== "1000") {
      // this.context.getScratchCardStatus("fail");
      failFn(context, 'antiErr', antiCheatResultMsg);
      return;
    }

    const antiCheatVerifyResult = antiCheatFileName ? window.antiCheat() : null;

    let clientId = GetClientId({ outsideTag });

    let integralDrawData = {
      appId,
      activityId,
      jsToken: antiCheatVerifyNo,
      jsResult: antiCheatVerifyResult,
      clientId,
      byPosition: true
    };


    let {
      status: integralDrawResultStatus,
      data: {
        resultCode: integralDrawResultResultCode,
        resultMsg: integralDrawResultResultMsg,
        position: ompDrawPosition
      }
    } = await Axios.post(
      // 接口活动
      `${Domain.MTPURLmobile}/mtp-web/activity/draw@m`,
      integralDrawData
    );

    if (integralDrawResultResultCode !== "1000") {
      failFn(context, integralDrawResultResultCode, integralDrawResultResultMsg);
      return;
    }

    if (integralDrawResultResultCode === "1000") {
      succFn(context, ompDrawPosition);
      return;
    }

  } catch (error) {
    failFn(context, 'fail', error);
    console.log("fail");
    console.log(error);
  }
}

function promiseCreateElement({ tag, type, src }) {
  return new Promise((res, rej) => {
    const el = document.createElement(tag);
    document.body.appendChild(el);
    el.onload = () => res();
    el.onerror = err => rej(err);
    if (type !== undefined) {
      el.type = type;
      el.src = src;
    }
  });
}
