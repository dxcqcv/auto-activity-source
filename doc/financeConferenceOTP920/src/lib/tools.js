let _Single = null;
let ajaxList = null;
/*获取登录态成功回调---start---*/
window._getLogStateSuc = function(){
    window.location.reload();
}
/*获取登录态失败回调---start---*/
window._getLogStateFailed = function(){
    if(sessionStorage.getLogTimes){
        if(sessionStorage.getLogTimes <= 0){
            sessionStorage.removeItem("getLogTimes");
            window.location.href = "ewap://1qianbao/merchant/action_finish";
        }
    }else{
        sessionStorage.setItem("getLogTimes",0);
        _Single.getLogState();
    }
}

window.goBackCallBackEval = function(){
    if(_Single.getUrlParam('fromApp')) {
        window.location.href = "ewap://1qianbao/merchant/action_finish";
    } else {
        if(document.referrer && document.referrer != window.location.href) {
            history.go(-1);
            // window.location.href = document.referrer;
        } else {
            window.location.href = "ewap://1qianbao/merchant/action_finish";
        }
    }
}
export default function() {
    return class toolInstance {
        constructor() {
            if (!_Single) {
                _Single = this;
            }
            return _Single;
        }

        static single() {
            if (!_Single) _Single = new toolInstance();
            return _Single;
        }
        /*得到壹钱包客户端系统和版本号---start---*/
        _getYQBNativeVesion() {
            let ua =  window.YqbNativeUserAgentForTest || window.navigator.userAgent,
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
            }else{
                return false;
            }
            return {
                system: systemName,
                version: version
            };
        }
        /*大于壹钱包App版本 4.4.0 return true---start---*/
        _compareVersion(version,baseVersion) {
            let versionNumArray = version.split('.');
            let baseVersionNumArray = baseVersion.split('.');
            let versionNum = parseInt(versionNumArray[0] + versionNumArray[1] +(versionNumArray[2]||"0")+(versionNumArray[3]||"0"));
            let baseVertion = parseInt(baseVersionNumArray[0] + baseVersionNumArray[1] +(baseVersionNumArray[2]||"0")+(baseVersionNumArray[3]||"0"));
            if (versionNum >= baseVertion){
                return true
            } else {

                return false;
            }
        }
        checkAppVersion(ver){
            let appInfo = _Single._getYQBNativeVesion();
            let isYQB = !!appInfo;
            let version = isYQB && appInfo.version;
            let isVersion = isYQB && _Single._compareVersion(version,ver);
            if(isVersion){
                return true;
            } else {
                return false;
            }
        }

        getLogState(){
            let wait;
            if (navigator.userAgent.toLowerCase().match(/1qianbao/i) == '1qianbao') {
                if(window.YiQianBao == undefined){
                    wait = setTimeout(_Single.getLogState,200);
                }else{
                    if(wait != undefined){
                        clearTimeout(wait);
                    }
                    window.YiQianBao.UniversalJSFunction("setInternalCookie", 'window._getLogStateSuc()','window._getLogStateFailed()');
                }
            }
        }

        /*判断当前所在场景环境*/
        isBrowserClient(){
            var ua = navigator.userAgent.toLowerCase();
            if (/micromessenger/i.test(ua)) {
                return 'wechat';
            } else if (/1qianbao/i.test(ua)) {
                return 'YQB';
            }else if (/mqqbrowser/i.test(ua)) {
                return 'qq';
            }  else if (/weibo/i.test(ua)) {
                return 'weibo';
            } else {
                return 'h5';
            }
        }

        isOSClient() {
            var ua = navigator.userAgent.toLowerCase();
            if (/android/i.test(ua)) {
                return 'android';
            } else if (/ipad|ipod|iphone/i.test(ua)) {
                return 'ios';
            } else {
                return 'others';
            }
        }

        riskClient() {
            var ua = navigator.userAgent.toLowerCase();

            if (/micromessenger/i.test(ua)) {
                return 'wechat';
            } else if (/1qianbao/i.test(ua)) {
                return 'M-100001';
            } else if (/android/i.test(ua)) {
                return 'android';
            } else if (/ucbrowser/i.test(ua)) {
                return 'uc';
            }  else if (/mqqbrowser/i.test(ua)) {
                return 'qq';
            }  else if (/weibo/i.test(ua)) {
                return 'weibo';
            }  else if (/firefox/i.test(ua)) {
                return 'FF';
            }  else if (/chrome/i.test(ua)) {
                return 'chrome';
            }  else if (/msie/i.test(ua)) {
                return 'IE';
            }    else if (/safari/i.test(ua)) {
                return 'safari';
            }  else if (/MetaSr/i.test(ua)) {
                return 'sogo';
            }   else {
                return 'h5';
            }
        }

        getUrlParam(name, url){
            if(!name){
                return '';
            }
            url = url || location.search;
            name = name.replace(/(?=[\\^$*+?.():|{}])/, '\\');
            var reg = new RegExp('(?:[?&]|^)' + name + '=([^?&#]*)', 'i');
            var match = url.match(reg);
            return !match ? '' : match[1];
        }

        handlerYqbEvent(share, callback, trynum) {
            trynum = trynum || 1;
            if (window.YiQianBao) {
                _Single.callNativeHeader(share);
                setTimeout(function() {
                    callback && callback();
                }, 100);
            } else if (trynum <= 20) {
                setTimeout(function() {
                    trynum ++;
                    _Single.handlerYqbEvent(share, callback, trynum);
                }, 100);
            }
        }


        /*配置native头部*/
        callNativeHeader(share){
            let configJson = {};
            if (share) {
                let shareContent = {
                    type:"OnlyImage",
                    imageURL:"https://d.1qianbao.com/activity/h5/xbx/app/images/720btn.png",
                    onClickCallBackEval:'('+ share +')()'
                };
               configJson = {
                    title:{
                        value:document.title,
                        type:'TitleNormal'
                    },
                    left:{
                        isShow:'show',
                        isEscapeContainerShow:"hide",
                        canDoubleClickGoBack:false,
                        goBackCallBackEval: 'goBackCallBackEval()'
                    },
                    right: [shareContent]
                };
            } else {
                configJson = {
                    title:{
                        value:document.title,
                        type:'TitleNormal'
                    },
                    left:{
                        isShow:'show',
                        isEscapeContainerShow:"hide",
                        canDoubleClickGoBack:false,
                        goBackCallBackEval: 'goBackCallBackEval()'
                    },
                    right: []
                };
            }
            window.YiQianBao.UniversalJSFunction("getNavigationConfig", JSON.stringify(configJson));
        }

        isSupportWebp(url) {
            if(_Single.riskClient() == 'M-100001') {
                let os = _Single.isOSClient();
                if( url.indexOf(';base64,') == -1 &&
                    (os == 'ios' && _Single.checkAppVersion('5.3.0')) ||
                    (os == 'android' && _Single.checkAppVersion('4.2.1'))
                ) {
                    return url + '.webp';
                }
                return url;
            } else {
                if (document.createElement('canvas').toDataURL('image/webp').indexOf('data:image/webp') == 0 && url.indexOf(';base64,') == -1) {
                    return url + '.webp';
            }
                return url;
            }
        }
    }
}
