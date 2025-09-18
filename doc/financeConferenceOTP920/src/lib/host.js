let _Single = null

export default function() {
	return class Util {
		constructor() {
			this.tag = {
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
                "test-ms.stg.1qianbao.com:1443": "https://test-mobile.stg.1qianbao.com",
                "test-ms2.stg.1qianbao.com:1443": "https://test-mobile.stg.1qianbao.com",
                "test-ms2.stg.1qianbao.com:1080": "https://test-mobile.stg.1qianbao.com",
                // stg2
                "test2-d2.stg.1qianbao.com": "https://test2-mobile.stg.1qianbao.com",
                "test2-d.stg.1qianbao.com": "https://test2-mobile.stg.1qianbao.com",
                "test2-ms.stg.1qianbao.com:2080": "https://test2-mobile.stg.1qianbao.com",
                "test2-ms.stg.1qianbao.com:2443": "https://test2-mobile.stg.1qianbao.com",
                "test2-ms2.stg.1qianbao.com:2443": "https://test2-mobile.stg.1qianbao.com",
                "test2-ms2.stg.1qianbao.com:2080": "https://test2-mobile.stg.1qianbao.com",
                // stg3
                "test3-d2.stg.1qianbao.com": "https://test3-mobile.stg.1qianbao.com",
                "test3-d.stg.1qianbao.com": "https://test3-mobile.stg.1qianbao.com",
                "test3-d.stg.1qianbao.com:8451": "https://test3-mobile.stg.1qianbao.com",
                "test3-static.stg.1qianbao.com:8092": "https://test3-mobile.stg.1qianbao.com",
                "test3-static.stg.1qianbao.com:8451": "https://test3-mobile.stg.1qianbao.com",
                "test3-ms.stg.1qianbao.com:8451": "https://test3-mobile.stg.1qianbao.com",
                "test3-ms2.stg.1qianbao.com:8451": "https://test3-mobile.stg.1qianbao.com",
                "test3-ms2.stg.1qianbao.com:8092": "https://test3-mobile.stg.1qianbao.com",
                // stg5
                "test5-d2.stg.1qianbao.com": "https://test5-mobile.stg.1qianbao.com",
                "test-ms.stg.1qianbao.com:48080": "https://test5-mobile.stg.1qianbao.com",
                "test-ms.stg.1qianbao.com:48443": "https://test5-mobile.stg.1qianbao.com",
                "test-ms2.stg.1qianbao.com:48443": "https://test5-mobile.stg.1qianbao.com",
                "test-ms2.stg.1qianbao.com:48080": "https://test5-mobile.stg.1qianbao.com",
                // dev

                "localhost:8088": "https://test2-mobile.stg.1qianbao.com"
            };
            this.mallTag = {
                "d.1qianbao.com": "https://mobile.1qianbao.com",

                "d.1qianbao.com": "https://m.yqb.com",
                "p2.jkimg.net": "https://m.yqb.com",//备用域名
                "p3.jkimg.net": "https://m.yqb.com",//备用域名
                "p4.jkimg.net": "https://m.yqb.com",//备用域名
                "d2.1qianbao.com": "https://m.yqb.com",//备用域名
                "d3.1qianbao.com": "https://m.yqb.com",//备用域名

                "d-uat.1qianbao.com": "https://m.yqb.com",
                "test-d2.stg.1qianbao.com": "https://test1-h5.stg.wanlitong.com",//new stg1
                "test2-d2.stg.1qianbao.com": "https://test2-m.stg.yqb.com",//new stg2
                "test2-d.stg.1qianbao.com": "https://test2-m.stg.yqb.com",//new stg2
                "test3-d2.stg.1qianbao.com": "https://test3-m.stg.yqb.com",
                "test3-d.stg.1qianbao.com": "https://test3-m.stg.yqb.com",
                "test5-d2.stg.1qianbao.com": "https://test5-m.stg.yqb.com",
                "test5-d.stg.1qianbao.com": "https://test5-m.stg.yqb.com",


                "default": "https://m.yqb.com"

            };
		}

		static single() {
			if (!_Single) {
				_Single = new Util()
			}
			return _Single
		}

		getMTPURL() {
			return !this.tag[window.location.host] ? "https://mobile.1qianbao.com" : this.tag[window.location.host];
        }

        getMallHost() {
            return !this.mallTag[window.location.host] ? "https://m.yqb.com" : this.mallTag[window.location.host];
        }
	}
}