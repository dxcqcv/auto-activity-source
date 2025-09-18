(function() {
  init();

  function init() {
    if (window.YiQianBao == undefined) {
      setTimeout(init, 200);
      return;
    }
    let appVersion = GetAppVersion();
    //app670版本以下不做
    if (appVersion < 6.7) return;

    const wh = Math.max(
      document.documentElement.clientHeight,
      window.innerHeight || 0
    );

    window.addEventListener("beforeunload", function(e) {
      // Cancel the event
      e.preventDefault();
      // Chrome requires returnValue to be set
      e.returnValue = "";
      getView();
    });

    function getView() {
      const page = Math.floor(this.scrollY / wh);

      //是否有app 智能弹窗
      try {
        const hasAppPop = window.YiQianBao.UniversalJSFunction(
          "showPageName",
          location.href
        );
        if (hasAppPop === "true") {
          window.YiQianBao.UniversalJSFunction(
            "showPageNumber",
            location.href,
            page
          );
        }
      } catch (error) {
        console.log(error);
      }
    }

    window.addEventListener("scroll", debounce(getView, 10));

    function debounce(func, wait = 50, immediate = true) {
      var timeout;
      return function() {
        var context = this,
          args = arguments;
        var later = function() {
          timeout = null;
          if (!immediate) func.apply(context, args);
        };
        var callNow = immediate && !timeout;
        // console.log(timeout);
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
        if (callNow) func.apply(context, args);
      };
    }
  }
  function GetAppVersion() {
    return parseFloat(getAppInfo().version, 10);
  }
  function getAppInfo() {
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
})();
