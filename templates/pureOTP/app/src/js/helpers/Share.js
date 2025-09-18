import jsonp from "jsonp";
var wx = require("weixin-js-sdk");

// console.log("in share js");
// console.log(wx);
let _Single = null;
// console.log("wechat");
// console.log(wx);
export default function() {
  return class ShareInstance {
    constructor() {
      if (!_Single) {
        _Single = this;
        return _Single;
      }
    }

    static single() {
      if (!_Single) _Single = new ShareInstance();
      return _Single;
    }

    isBrowserClient() {
      var ua = navigator.userAgent.toLowerCase();
      if (/micromessenger/i.test(ua)) {
        return "wechat";
      } else if (/1qianbao/i.test(ua)) {
        return "YQB";
      } else if (/mqqbrowser/i.test(ua)) {
        return "qq";
      } else if (/weibo/i.test(ua)) {
        return "weibo";
      } else {
        return "h5";
      }
    }

    // 微信分享设置
    _setWeixinSDK(config) {
      let self = this;
      let isWeixin = /micromessenger/i.test(navigator.userAgent.toLowerCase());
      if (!isWeixin) return;
      let url =
        "https://mobile.1qianbao.com/mtp-web/h5/op_wechat_generateJsTicket.jsonp?url=" +
        encodeURIComponent(window.location.href.split("#")[0]);
      // console.log("in _setWeixinSDK");
      // console.log(url);
      // console.log(window.location.href.split("#")[0]);
      let isDomain =
        /1qianbao.com/i.test(location.href) || /jkimg.net/i.test(location.href);

      jsonp(url, null, (err, data) => {
        if (err) {
          console.log(err);
          console.log(
            "\\u670D\\u52A1\\u5668\\u751F\\u6C14\\u4E86\\uFF0C\\u4E0D\\u548C\\u5FAE\\u4FE1\\u73A9\\u800D\\u4E86\\21"
          );
        } else {
          // console.log("after jsonp");
          // console.log(data);
          // console.log(config);
          // console.log(wx);
          // 通过config接口注入权限验证配置
          wx.config({
            debug: false, // 开启调试模式,调用的所有api的返回值会在客户端alert出来，若要查看传入的参数，可以在pc端打开，参数信息会通过log打出，仅在pc端时才会打印。
            appId: data.appid, // 必填，公众号的唯一标识
            timestamp: data.timestamp, // 必填，生成签名的时间戳
            nonceStr: data.nonceStr, // 必填，生成签名的随机串
            signature: data.signature, // 必填，签名
            jsApiList: [
              "onMenuShareTimeline",
              "onMenuShareAppMessage",
              "onMenuShareQQ",
              "onMenuShareWeibo"
            ] // 必填，需要使用的JS接口列表
          });

          wx.ready(() => {
            // 分享到朋友圈
            self._getWeixinSDK(0, config);
            // 分享给朋友
            self._getWeixinSDK(1, config);
            // 分享到腾讯微博
            self._getWeixinSDK(2, config);
            // 分享到QQ空间
            self._getWeixinSDK(3, config);
            // 分享到QQ
            self._getWeixinSDK(4, config);
          });

          wx.error(() => {
            console.log(
              "\\u5FAE\\u4FE1\\u4E0D\\u548C\\u6211\\u4EEC\\u73A9\\u4E86\\uFF0C\\u600E\\u4E48\\u529E\\3F"
            );
          });
        }
      });

      // $.ajax({
      //   url: url,
      //   dataType: "jsonp",
      //   contentType: "application/json",
      //   success(data) {},
      //   error(data) {}
      // });
    }
    // 微信分享设置
    _getWeixinSDK(type, config) {
      //var wxUrl = 'https://open.weixin.qq.com/connect/oauth2/authorize?appid=wx82353e46bbf1df7c&redirect_uri='+encodeURIComponent(config.url)+'&response_type=code&scope=snsapi_base&state=1234&connect_redirect=1#wechat_redirect';
      var self = this;
      console.log("in _getWeixinSDK");
      console.log(type);
      console.log(config);
      console.log(wx);

      switch (type) {
        case 0:
          // 获取“分享到朋友圈”按钮点击状态及自定义分享内容接口
          wx.onMenuShareTimeline({
            title: config.title, // 分享标题
            link: config.url, // 分享链接
            imgUrl: config.image, // 分享图标
            success: function() {
              //Agent.customizeEvent('sucWechat', paramsHashMap, '');
            },
            cancel: function() {
              //Agent.customizeEvent('failWechat', paramsHashMap, '');
            }
          });
          break;
        case 1:
          // 获取“分享给朋友”按钮点击状态及自定义分享内容接口
          wx.onMenuShareAppMessage({
            title: config.title, // 分享标题
            desc: config.desc, // 分享描述
            link: config.url, // 分享链接
            imgUrl: config.image, // 分享图标
            type: "", // 分享类型,music、video或link，不填默认为link
            dataUrl: "", // 如果type是music或video，则要提供数据链接，默认为空
            success: function() {
              //Agent.customizeEvent('sucWechatFriend', paramsHashMap, '');
            },
            cancel: function() {
              //Agent.customizeEvent('failWechatFriend', paramsHashMap, '');
            }
          });
          break;
        case 2:
          // 获取“分享到腾讯微博”按钮点击状态及自定义分享内容接口
          wx.onMenuShareWeibo({
            title: config.title, // 分享标题
            desc: config.desc, // 分享描述
            link: config.url, // 分享链接
            imgUrl: config.image, // 分享图标
            success: function() {
              //Agent.customizeEvent('sucQQWeibo', paramsHashMap, '');
            },
            cancel: function() {
              //Agent.customizeEvent('failQQWeibo', paramsHashMap, '');
            }
          });
          break;
        case 3:
          // 获取“分享到QQ空间”按钮点击状态及自定义分享内容接口
          wx.onMenuShareQZone({
            title: config.title, // 分享标题
            desc: config.desc, // 分享描述
            link: config.url, // 分享链接
            imgUrl: config.image, // 分享图标
            success: function() {
              // 用户确认分享后执行的回调函数
            },
            cancel: function() {
              // 用户取消分享后执行的回调函数
            }
          });
          break;
        case 4:
          // 获取“分享到QQ”按钮点击状态及自定义分享内容接口
          wx.onMenuShareQQ({
            title: config.title, // 分享标题
            desc: config.desc, // 分享描述
            link: config.url, // 分享链接
            imgUrl: config.image, // 分享图标
            success: function() {
              //Agent.customizeEvent('sucQQ', paramsHashMap, '');
            },
            cancel: function() {
              //Agent.customizeEvent('failQQ', paramsHashMap, '');
            }
          });
          break;
        default:
          break;
      }
    }
    // 壹钱包分享设置 | 1：分享给朋友 2：分享到腾讯微博 3: 分享到QQ空间
    _getYiQianBaoSDK(type, config) {
      var self = this;
      var url = "ewap://1qianbao/share";

      var locationUrl = window.location.href;
      var redirect_url = encodeURIComponent(window.location.href);
      // if (locationUrl.indexOf("type=shareSuccess") != -1) {
      // 	var redirect_url = encodeURIComponent(window.location.href);
      // } else {
      // 	var redirect_url = encodeURIComponent(window.location.href + "&type=shareSuccess");
      // }
      console.log("???imgShare:" + config.image);
      switch (type) {
        case 0:
        case 1:
          url =
            url +
            "?to=" +
            type +
            "&wx_url=" +
            encodeURIComponent(config.url) +
            "&wx_title=" +
            config.title +
            "&wx_desc=" +
            config.desc +
            "&wx_icon=" +
            config.image +
            "&redirect_url=" +
            redirect_url;
          break;
        case 2:
          url =
            url +
            "?to=" +
            type +
            "&wb_content=" +
            config.desc +
            encodeURIComponent(config.url) +
            "&wb_img=" +
            config.image +
            "&redirect_url=" +
            redirect_url;
          break;
        case 3:
          url =
            url +
            "?to=" +
            type +
            "&qzone_url=" +
            encodeURIComponent(config.url) +
            "&qzone_title=" +
            config.title +
            "&qzone_summary=" +
            config.desc +
            "&qzone_img=" +
            config.image +
            "&redirect_url=" +
            redirect_url;
          break;
        case 4:
          url = type;
          break;
      }
      window.location.href = url;
    }
    // 浏览器分享设置
    _getOtherSDK(type, config) {
      var self = this;
      var url = type;

      switch (type) {
        case 0:
        case 1:
          break;
        case 2:
          url = "http://service.weibo.com/share/share.php?url=";
          url += encodeURIComponent(config.url) + "&title=";
          url += encodeURIComponent(config.desc) + "&pic=";
          url += config.image;
          url += "&appkey=2992571369";

          break;
        case 3:
          url =
            "http://sns.qzone.qq.com/cgi-bin/qzshare/cgi_qzshare_onekey?url=";
          url += encodeURIComponent(config.url) + "&title=";
          url += encodeURIComponent(config.title) + "&desc=";
          url += encodeURIComponent(config.desc) + "&pics=";
          url += config.image;
          break;
        case 4:
          url = "http://connect.qq.com/widget/shareqq/index.html?url=";
          url += encodeURIComponent(config.url) + "&title=";
          url += encodeURIComponent(config.title) + "&source=";
          url += encodeURIComponent(config.desc) + "&desc=";
          url += encodeURIComponent(config.desc);
          break;
      }
      if (url.toString().indexOf("http") > -1) {
        window.location.href = url;
      }
    }

    init(config) {
      _Single._setWeixinSDK(config);
    }

    triggerShare(type, config) {
      switch (_Single.isBrowserClient()) {
        case "YQB":
          _Single._getYiQianBaoSDK(type, config);
          break;
        case "wechat":
          break;
        default:
          _Single._getOtherSDK(type, config);
          break;
      }
    }
  };
}
