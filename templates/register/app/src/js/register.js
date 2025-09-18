/*
    注册Api接口处理
 */

//全局配置
// window.$ = require('./jquery.js');

// var Until = require('./until.js');
// window.until = Until.Until;
// (function(root, factory) {
//     if (typeof exports === 'object') {
//         factory(exports);
//     } else if (typeof define === 'function' && define.amd) {
//         define(['exports'], factory);
//     } else {
//         factory(root);
//     }
// }(this, function(exports) {
window.config = {
    "businessId": until.GetUrlParms()['businessid'],
    "channelId": until.GetUrlParms()['channelid'],
    "activityId": until.GetUrlParms()['activityId'],
    "mcId": until.GetUrlParms()['mcId'],
    "oldCustomerId": until.GetUrlParms()['newCustomerId'],
    "mobilePhone": '',
    "verifyCode": '',
    "isPassword": $('#pwd-control').data('pwd'),
    "fingerPrintNew": " ",
    "verifyResult": "",
    "verifyType": 2,
    "verifyNo": null,
    "captchaFlag": null,
    "FileUrl": "",
    "nams": "",
    "referee": until.GetUrlParms()["yqb_disambiguity_uid"]||until.GetUrlParms()["yqb_disambiquity_uid"],
    "client": until.isBrowser()
}
    var register = function(option, onSuccess, onFail) {
        this.data = option || {
            activityId: config.activityId,
            mobilePhone: "",
            verifyCode: "",
            appId: until.isBrowser(),
            businessId: "H5JFLMLKQ",
            channelId: "H-100023",
            mcId: "",
            msgId: $('#msgId').val(),
            referee: ""
        }

        this.mtpUrl = until.getMTPURL();
    };

    register.prototype = {
        requestService: function(url, postData, onSuccess, onFail) {
            $.ajax({
                url: url,
                data: JSON.stringify(postData),
                type: 'post',
                dataType: 'json',
                //  async:false,
                contentType: 'application/json',
                xhrFields: {
                    withCredentials: true
                },
                beforeSend: function(xhr) {
                    //xhr.setRequestHeader('devInfo', encodeURIComponent(deviceInfo));
                    //xhr.setRequestHeader('devInfo', JSON.stringify(device));
                },
                success: function(data) {
                    var code = data.resultCode,
                        message = data.resultMsg;
                    if (code == 1000) {
                        onSuccess && onSuccess(data);
                    } else {
                        onFail && onFail(data);
                    }
                },
                error: function(error) {
                    var data = {
                        resultCode: '9999',
                        resultMsg: '系统繁忙，请稍后再试',
                        error: error
                    }
                    onFail && onFail(data);
                }
            })
        },
        requestServices: function(url, postData, onSuccess, onFail) {
            $.ajax({
                url: url,
                data: JSON.stringify(postData),
                type: 'post',
                dataType: 'json',
                //  async:false,
                contentType: 'application/json',
                xhrFields: {
                    withCredentials: true
                },
                beforeSend: function(xhr) {
                    //xhr.setRequestHeader('devInfo', encodeURIComponent(deviceInfo));
                    xhr.setRequestHeader('devInfo', JSON.stringify(device));
                },
                success: function(data) {
                    var code = data.resultCode,
                        message = data.resultMsg;
                    if (code == 1000) {
                        onSuccess && onSuccess(data);
                    } else {
                        onFail && onFail(data);
                    }
                },
                error: function(error) {
                    var data = {
                        resultCode: '9999',
                        resultMsg: '系统繁忙，请稍后再试',
                        error: error
                    }
                    onFail && onFail(data);
                }
            })
        },
        //反作弊
        cheatPolicy: function(onSuccess, onFail) {
            var url = until.getMTPURL() + '/mtp-web/h5/op_query_anti_cheat_policy.json?v=' + Math.random();
            var postData = {
                clientId: "",
                operationType: "op_query_donation_info",
                appId: until.isBrowser()
            };
            this.requestService(url, postData, onSuccess, onFail);
        },
        /*        checkRegister:function(onSuccess, onFail){
                    var url = this.mtpUrl + '/mtp-web/h5/check_if_registered_phone.json?v='+ Math.random();
                    var mobilePhone = $('#mobile-input').val();
                    var postData = {
                        "phoneNum": mobilePhone
                    };
                    this.requestServices(url, postData, onSuccess, onFail);
                },*/
        sendUserInfo: function(onSuccess, onFail) {


            var url = this.mtpUrl + '/mtp-web/h5/op_omp_mgm_draw.json';
            var postData = {
                "clientId": encodeURIComponent(config.fingerPrintNew),
                "operationType": "",
                "appId": until.isBrowser(),
                "mp": $("#mobile-input").val(),
                "smsCode": $('#otp-input').val(),
                "businessId": config.businessId,
                "activityId": config.activityId || null,
                "jsToken": config.verifyNo,
                "jsResult": config.verifyResult,
                "referee":config.referee,
                "channelId": config.channelId,
                "mcId": config.mcId,
                "byPosition": true
            };

            if (this.data.password) {
                postData.password = this.data.password;
                postData.loginPasswdStrength = this.data.pwdStrength;
            }

            this.requestServices(url, postData, onSuccess, onFail);
        },
        checkActivityStatus: function(onSuccess, onFail) {
            var url = this.mtpUrl + '/mtp-web/h5/op_mgm_query_activity.json';
            var postData = {
                "appId": until.isBrowser(),
                "activityId": config.activityId || null
            };
            this.requestService(url, postData, onSuccess, onFail);
        }
    }
//     exports.register = register;
//     return register;
// }));


// 具体业务处理

// 短信发送模块
// (function(root, factory) {
//     if (typeof exports === 'object') {
//         factory(exports);
//     } else if (typeof define === 'function' && define.amd) {
//         define(['exports'], factory);
//     } else {
//         factory(root);
//     }
// }(this, function(exports) {

    var sendSMS = function(element) {
        var self = this;

        $("#otpControl").otpNew({
            "otpService": {
                apiRoot: until.getMTPURL(),
                businessType: true,
                trySendOTPApi: "/mtp-web/h5/op_base_send_sms.json",
                tryRefreshIMG: "/mtp-web/h5/refresh_img_code.json",
                tryVerifyImg: "/mtp-web/h5/cma_verify_img_code.json"
            },

            mobileInputSelector: "#mobile-input",
            //$("图片验证码控件外层")
            captchaControlSelector: "#captcha-control",
            // $("图片验证码输入框")
            captchaInputSelector: "#captcha-input",
            // $("图片Img对象")
            captchaImageSelector: "#captcha-image",
            // $("发送按钮")
            otpGetSelector: "#otpgetbtn",
            // $("短信验证码输入框")
            otpInputSelector: "#otp-input",
            // $("计时器")
            otpTickerSelector: "#otpticker",
            dataCaptchaId: "1122334455",

            // 默认事件侦听器
            eventListener: function(event) {
                var type = event.type;
                var message = event.message;
                switch (type) {
                    case "captchaShow":
                        // 显示图片验证码
                        errorTip('3','需要正确的图片验证码,才能发送短信验证码');
                        break;
                    case "tokenFlushed":
                        break;
                    case "OTPSending":
                        break;
                }
            },
            // 允许OTP 发送成功回调客户端指定的函数
            otpHasPassedCallback: function(result) {
                $('#msgId').val(result.data.msgId);
            },
            // 允许OTP 发送失败回调客户端指定的函数
            otpErrorsCallback: function(code, message) {
                switch (code) {
                    case "captcha_refreshed_failed":
                        break;
                    case "token_flushed_failed":
                        errorTip('3',message);
                        break;
                    case "mobile_invalid":
                        errorTip('1',message);
                        break;
                    case "1026":
                        errorTip('2',message);
                        break;
                    case "1022":
                        errorTip('2',message);
                        break;
                    case "2022":
                        errorTip('2',message);
                        break;
                    case "2025":
                        errorTip('2',message);
                        break;
                    case "1185":
                        errorTip('3','图片验证码已失效,您可以点击刷新');
                        break;
                    case "1361":
                        errorTip('2',message);
                        break;
                }
            },
            getExtraData: function() {
                return {
                    businessId: until.GetUrlParms()['businessid'],
                    channelId: until.GetUrlParms()['channelid'],
                    appId: until.isBrowser()
                }
            }
        });
    }

    sendSMS.prototype = {
        checkMobile: function() {
            var phone = $.trim($('#mobile-input').val());
            var regex = /^(1[^012][0-9]{9})$/i;

            if (phone == '') {
                errorTip('1','请输入手机号');
                return false;
            }

            if (!regex.test(phone)) {
                errorTip('1','手机号码格式错误');
                return false;
            } else {

                return true;
            }

        },
        verifyOtp: function() {
            var otpNum = $.trim($('#otp-input').val());
            if (otpNum == '') {
                errorTip('2','请输入验证码');
                return false;
            } else {
                return true;
            }
        },
        CheckCoupon: function() {
            var Coupon = $.trim($('.coupon').val());
            if (Coupon == '') {
                errorTip('4', '请输入兑换码');
                return false;
            }
            if (Coupon.length != 6) {
                errorTip('4', '请输入正确兑换码');
                return false;
            } else {
                return true;
            }
        }
    }


//     exports.sendSMS = sendSMS;
//     return sendSMS;
// }));

// //---------------------------------

$(".phone").focus(function(){
    $('.errortips').hide();
    $('.form-inline').eq(1).attr('class','form-inline hidden');
});

// // 在有些场景中，活动是永久存在的，无需调接口检查活动是否进行中

var reg = new register(config);

if (config.isPassword == true) {
    // 隐藏设置密码文本框
    $('#pwd-control').show();

    $.ajax({
        contentType: "application/json",
        type: 'post',
        dataType: 'json',
        data: JSON.stringify({
            operationType: 'op_query_public_key'
        }),
        xhrFields: {
            withCredentials: true
        },
        url: until.getMTPURL() + '/mtp-web/h5/op_query_public_key.json',
        success: function(data) {
            if (data.resultCode == '1000') {
                window.PassEncryptor = {
                    getData: function() {
                        return {
                            ts: data.timestamp,
                            aPK: data.controllerPublicKey,
                            hPK: data.securityPublicKey
                        };
                    }
                };
            } else {
                //console.log('公钥在哪呢？' + data.resultMsg); 
            }
        },
        error: function(data) {
            console.log('服务器被您玩坏了！！！');
        }
    });
} else {
    // 此需求不要
    // 活动是否进行中
    if(window.location.origin == 'http://10.59.17.119:4155' ||  window.location.origin == 'http://10.59.17.119:6155' ||  window.location.origin == 'http://10.59.17.110:6155'  ||  window.location.origin == 'http://10.59.17.110:4155' ||window.location.origin == 'http://127.0.0.1:20000' || window.location.origin == 'http://localhost:3322'){
        $('.rDialog-mask').hide();
    }else{
        reg.checkActivityStatus(function(code) {
            if(code.status == 'YJ'){
                $('.rDialog-mask').fadeIn(1000);
            }else if(code.status == 'YS'){
                console.info(code.status);
            }else{
                $('.dialogAct p').eq(0).html('别着急呦');
                $('.dialogAct p').eq(1).html('活动马上开始');
                $('.dialogAct p').eq(2).html('尽情期待');
                $('.rDialog-mask').fadeIn(1000);
            }
        }, function(code) {
            $('.rDialog-mask').fadeIn(1000);
        });
    }
}

// //----------------------------------

var sms = new sendSMS();

// /*
// function toLoginFun(event) {

//     if (until.isBrowser() == "wx") {
//         $(".mask-white").css("display", "none");
//         //WeixinJSBridge.call('closeWindow');
//     } else {
//         window.location.reload();
//     }

//     event.stopPropagation();
//     return false;

// }*/

$('#reg').click(function(){
    
    // 校验表单不为空
    if (!sms.checkMobile()) return;
    if (!sms.verifyOtp()) return;
    // if (!sms.CheckCoupon()) return;

    // 更新手机号&注册码
    config.mobilePhone = $('#mobile-input').val();
    config.verifyCode = $('#otp-input').val();

    if (config.isPassword == true) {
        config.password = encryptorPassword($('#pwd-control').val());
        // 密码强度
        config.pwdStrength = setPwdStrength('#pwd-input');
    }
    //

    //js反作弊
    reg.cheatPolicy(function(response) {
        config.verifyNo = response.verifyNo;
        var fileUrl = window.location.origin + response.fileName;
        //var fileUrl = "http://test5-d2.stg.1qianbao.com" + response.fileName;
        $.getScript(fileUrl, function() {
            config.captchaFlag = 0;
            config.verifyType = 1; //表示风控策略
            config.verifyResult = antiCheat();
            reg.sendUserInfo(function(response) {
                // if(response.oldUser == false && response.silentUser == false || response.oldUser == true && response.silentUser == true){
                if(response.silentUser == true || response.oldUser == false ){
                    var gourl = 'download.html?activityId='+ config.activityId + '&yqb_disambiguity_uid=' + response.uId + '&mcId=' + config.mcId + '&businessid=' + config.businessId + '&channelid=' + config.channelId;
                    window.location.href = gourl;
                }else{
                    $('.error').html('您已经是老用户啦').fadeIn(1000);
                    setTimeout(function(){
                        $('.error').fadeOut(1000);
                    },2500);
                }
                if(response.uId){
                    window.localStorage.setItem('bd_uid',response.uId);
                }
            }, function(response) {
                if(response.resultCode == '1027' || response.resultCode == '1035'){
                    $('.error').html('验证有误，请重新输入。').fadeIn(1000);

                    setTimeout(function(){
                        $('.error').fadeOut(1000);
                    },2500);
                }else if(response.resultCode == '1001' || response.resultCode == '1509' || response.resultCode == '1233' || response.resultCode == '1521' || response.resultCode == '1522'){
                    $('.error').html('哎呦，活动太火爆了，过一会再来吧！').fadeIn(1000);

                    setTimeout(function(){
                        $('.error').fadeOut(1000);
                    },2500);
                }else if(response.resultCode == '1504'){
                    $('.error').html('您已经是注册用户啦~').fadeIn(1000);

                    setTimeout(function(){
                        $('.error').fadeOut(1000);
                    },2500);
                }else if(response.resultCode == '1505'){
                    $('.error').html('活动正在准备中~请逛逛其它的吧！').fadeIn(1000);
                    setTimeout(function(){
                        $('.error').fadeOut(1000);
                    },2500);
                }else if(response.resultCode == '1506'){
                    $('.error').html('活动太火爆了！奖品发光咯，下次赶早！~').fadeIn(1000);

                    setTimeout(function(){
                        $('.error').fadeOut(1000);
                    },2500);
                }else if(response.resultCode == '1520'){
                    $('.error').html('好遗憾，这个活动已结束啦~').fadeIn(1000);

                    setTimeout(function(){
                        $('.error').fadeOut(1000);
                    },2500);
                }else if(response.resultCode == '1080'){
                    $('.error').html('短信验证码已失效，请重新获取~').fadeIn(1000);

                    setTimeout(function(){
                        $('.error').fadeOut(1000);
                    },2500);
                }else{
                    $('.error').html('矮油，网络好像去火星了呢，刷新一下试试吧！').fadeIn(1000);

                    setTimeout(function(){
                        $('.error').fadeOut(1000);
                    },2500);
                }

            });
        }, function() {
            config.verifyType = 2; //表示校验图片验证码

            config.captchaFlag = 1;
            alert('antiCheat:Fail');
        });
    }, function(response) {
        config.verifyType = 2; //表示校验图片验证码
        config.captchaFlag = 1;
    });
});

// -------------------------------

function setPwdStrength(element) {
    var $element = $(element);
    var value = $element.val();
    var strength = 0;

    if (/\d/.exec(value)) {
        strength++;
    }
    if (/[a-z]/.exec(value)) {
        strength++;
    }
    if (/[A-Z]/.exec(value)) {
        strength++;
    }
    if (/[-`=\\\[\];',.\/~!@#$%^&*()_+|{}:"<>?]+/.exec(value)) {
        strength++;
    }

    // if($element.length < 6) {
    //     strength--;
    // }

    switch (strength) {
        case 0:
        case 1:
            return "C";
        case 2:
            return "B";
        case 3:
        case 4:
            return "A";
    }
}
function errorTip(type,cont){
    if(type == '1'){
        $('.mobilecontrol').html(cont).fadeIn(1000);
    }else if(type == '2'){
        $('.otpcontrol').html(cont).fadeIn(1000);
    }else if(type == '3'){
        $('.captchacontrol').html(cont).fadeIn(1000);
    }else if(type == '4'){
        $('.couponcontrol').html(cont).fadeIn(1000);
    }
    setTimeout(function(){
        $('.errortips').fadeOut(1000);
    },3000);
}
/*function getJsonOBjLength(jsonObj) {
    var Length = 0;
    for (var item in jsonObj) {
        Length++;
    }
    return Length;
}*/