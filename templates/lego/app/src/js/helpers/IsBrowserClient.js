export default function isBrowserClient() {
  var ua = navigator.userAgent.toLowerCase();

  if (/1qianbao/i.test(ua)) {
    return "M-100001";
  } else if (/micromessenger/i.test(ua)) {
    return "wechat";
  } else if (/mqqbrowser/i.test(ua)) {
    return "qqbrowser";
  } else if (/qzone/i.test(ua)) {
    return "qzone";
  } else if (/qq/i.test(ua)) {
    return "qq";
  } else if (/ucbrowser/i.test(ua)) {
    return "uc";
  } else if (/weibo/i.test(ua)) {
    return "weibo";
  } else if (/firefox/i.test(ua)) {
    return "FF";
  } else if (/chrome/i.test(ua)) {
    return "chrome";
  } else if (/msie/i.test(ua)) {
    return "IE";
  } else if (/safari/i.test(ua)) {
    return "safari";
  } else if (/metasr/i.test(ua)) {
    return "sogo";
  } else if (/android/i.test(ua)) {
    return "android";
  } else if (/ios/i.test(ua)) {
    return "ios";
  } else {
    return "h5";
  }
}
