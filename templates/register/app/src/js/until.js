// window.$ = require('./jquery.js');

// var Until = require('./until.js');
// window.until = Until.Until;

exports.Until = {
        // 环境变量
        envir: function() {
            var tag = {
                //pro
                "d.1qianbao.com": "https://mobile.1qianbao.com",
                "ms.1qianbao.com": "https://mobile.1qianbao.com",
                "static.1qianbao.com": "https://mobile.1qianbao.com",
                "ms2.1qianbao.com": "https://mobile.1qianbao.com",
                "p1.jkimg.net": "https://mobile.1qianbao.com",
                // uat
                "d-uat.1qianbao.com": "https://mobile-uat.1qianbao.com",
                "ms-uat.1qianbao.com": "https://mobile.uat.1qianbao.com",
                "static-uat.1qianbao.com": "https://mobile-uat.1qianbao.com",
                "ms2-uat.1qianbao.com": "https://mobile-uat.1qianbao.com",
                "p1-uat.jkimg.net": "https://mobile-uat.1qianbao.com",
                // stg1
                "test-d2.stg.1qianbao.com": "https://test-mobile.stg.1qianbao.com",
                "test-ms.stg.1qianbao.com:1443": "https://test-ms.stg.1qianbao.com:8443",
                "test-ms2.stg.1qianbao.com:1443": "https://test-ms.stg.1qianbao.com:8443",
                "test-ms2.stg.1qianbao.com:1080": "https://test-ms.stg.1qianbao.com:8443",
                // stg2
                "test2-d.stg.1qianbao.com": "https://test2-mobile.stg.1qianbao.com",
                "test2-d2.stg.1qianbao.com": "https://test2-mobile.stg.1qianbao.com",
                "test2-ms.stg.1qianbao.com:2080": "https://test2-ms.stg.1qianbao.com:6443",
                "test2-ms.stg.1qianbao.com:2443": "https://test2-ms.stg.1qianbao.com:6443",
                "test2-ms2.stg.1qianbao.com:2443": "https://test2-ms.stg.1qianbao.com:6443",
                "test2-ms2.stg.1qianbao.com:2080": "https://test2-ms.stg.1qianbao.com:6443",
                // stg3
                "test3-d2.stg.1qianbao.com": "https://test3-mobile.stg.1qianbao.com",
                "test3-d.stg.1qianbao.com:8092": "https://test3-mobile.stg.1qianbao.com:8449",
                "test3-d.stg.1qianbao.com:8451": "https://test3-mobile.stg.1qianbao.com:8449",
                "test3-static.stg.1qianbao.com:8092": "https://test3-mobile.stg.1qianbao.com:8449",
                "test3-static.stg.1qianbao.com:8451": "https://test3-mobile.stg.1qianbao.com:8449",
                "test3-ms.stg.1qianbao.com:8451": "https://test3-mobile.stg.1qianbao.com:8449",
                "test3-ms2.stg.1qianbao.com:8451": "https://test3-mobile.stg.1qianbao.com:8449",
                "test3-ms2.stg.1qianbao.com:8092": "https://test3-mobile.stg.1qianbao.com:8449",
                // stg5
                "test5-d2.stg.1qianbao.com": "https://test5-mobile.stg.1qianbao.com",
                "test-ms.stg.1qianbao.com:48080": "https://test-ms.stg.1qianbao.com:11380",
                "test-ms.stg.1qianbao.com:48443": "https://test-ms.stg.1qianbao.com:11380",
                "test-ms2.stg.1qianbao.com:48443": "https://test-ms.stg.1qianbao.com:11380",
                "test-ms2.stg.1qianbao.com:48080": "https://test-ms.stg.1qianbao.com:11380",
                // dev
                
                "127.0.0.1:20000": "https://test5-mobile.stg.1qianbao.com",
                "localhost:3000": "https://test2-mobile.stg.1qianbao.com"
            };

            this.mpt = tag;
            return this.mpt[window.location.host];
        },
        getMTPURL: function() {
            return this.envir();
        },
        // 获取url参数，支持？#
        GetUrlParms: function() {
            var args = new Object();
            var query = location.search.substring(1);
            if (query == "") {
                query = location.hash.substring(1);
            }
            var pairs = query.split("&");
            for (var i = 0; i < pairs.length; i++) {
                var pos = pairs[i].indexOf('=');
                if (pos == -1) continue;
                var argname = pairs[i].substring(0, pos);
                var value = pairs[i].substring(pos + 1);
                args[argname] = unescape(value);
            }

            return args;
        },
        isBrowser: function(){
            var ua = navigator.userAgent.toLowerCase();

            if (/1qianbao/i.test(ua)) {
                return 'M-100001';
            } else if (/micromessenger/i.test(ua)) {
                return 'wechat';
            } else if (/mqqbrowser/i.test(ua)) {
                return 'qqbrowser';
            } else if (/qzone/i.test(ua)) {
                return 'qzone';
            } else if (/qq/i.test(ua)) {
                return 'qq';
            } else if (/ucbrowser/i.test(ua)) {
                return 'uc';
            } else if (/weibo/i.test(ua)) {
                return 'weibo';
            } else if (/firefox/i.test(ua)) {
                return 'FF';
            } else if (/chrome/i.test(ua)) {
                return 'chrome';
            } else if (/msie/i.test(ua)) {
                return 'IE';
            } else if (/safari/i.test(ua)) {
                return 'safari';
            } else if (/metasr/i.test(ua)) {
                return 'sogo';
            } else if (/android/i.test(ua)) {
                return 'android';
            } else if (/ios/i.test(ua)) {
                return 'ios';
            } else {
                return 'h5';
            }                 
        },
        randomString: function(t) {
            t = t || 32;
            var s = "ABCDEFGHJKMNPQRSTWXYZabcdefhijkmnprstwxyz2345678",
                o = s.length,
                a = "";
            for (i = 0; t > i; i++)
                a += s.charAt(Math.floor(Math.random() * o));
            return a
        },
        isTme_id:function(){
            var local = window.localStorage,
            randomStr,
            ua = navigator.userAgent.toLowerCase(),
            randomStr = this.randomString();
            if(/1qianbao/i.test(ua)){
                if(local.getItem('bd_device_id') == undefined){
                    var deviceInfo = window.YiQianBao.UniversalJSFunction('getDeviceInfo');
                    var dInfoObject = JSON.parse(deviceInfo);
                    local.setItem('bd_device_id',dInfoObject.token_no);
                }
                if(local.getItem('db_uid') == undefined){
                    var encryptString = window.YiQianBao.UniversalJSFunction('getUserTracker');
                    local.setItem('bd_uid',encryptString);
                }
            }else{
                if(local.getItem('tme_id') == undefined){
                    allnum.value = randomStr;
                    local.setItem('tme_id',randomStr);
                }else{
                    allnum.value = local.getItem('tme_id');
                }
            }
        }
    }
