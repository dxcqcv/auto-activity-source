let nativeInject = null;

export default function setLoginCookies(failTimes = 3) {
  if (nativeInject) {
    return nativeInject;
  } else {
    return (nativeInject = new Promise((resolve, reject) => {
      window.appLoginTimeoutSuc = function() {
        nativeInject = null;
        resolve();
      };
      window.appLoginTimeoutFai = function() {
        nativeInject = null;
        while (failTimes--) {
          // setTimeout(window.appLoginTimeoutFai, 1000);
          window.YiQianBao.UniversalJSFunction(
            "setInternalCookie",
            "window.appLoginTimeoutSuc()",
            "window.appLoginTimeoutFai()"
          );
          return;
        }
        reject("注入登陆态失败");
      };

      // setTimeout(window.appLoginTimeoutFai, 1000);
      window.YiQianBao.UniversalJSFunction(
        "setInternalCookie",
        "window.appLoginTimeoutSuc()",
        "window.appLoginTimeoutFai()"
      );
    }));
  }
}
