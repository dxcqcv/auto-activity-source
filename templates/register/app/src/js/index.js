import "../css/index.css";
//import 'until.js'
window.allnum = {
  key: "tme_id",
  value: ""
};

// window.$ = require('./jquery.js');

var Until = require("./until.js");
window.until = Until.Until;

import FingerPrint from "./fingerPrint.js";

import Share from "./share.js";
var shareConfig = {};
shareConfig.title = document
  .getElementById("pafsharmodule")
  .getAttribute("data-shareTitle");
shareConfig.url = document
  .getElementById("pafsharmodule")
  .getAttribute("data-shareUrl");
shareConfig.desc = document
  .getElementById("pafsharmodule")
  .getAttribute("data-shareContent");
shareConfig.image = document
  .getElementById("pafsharmodule")
  .getAttribute("data-sharePicUrl");
var ShareInit = new Share();
ShareInit.single().init(shareConfig);

var otp = require("./otp.js");

// require('./share.js');
// require('./fingerPrint.js');
// require('./tips.js');
//window.until = new Until()
require("./register.js");

const reqImg = require.context("../img", false, /\.(jpg|png)$/);
reqImg.keys().forEach(reqImg);

until.isTme_id();

//设备指纹
var fp = FingerPrint(),
  component,
  device = {},
  fingerPrintNew,
  n = 0;
fp.single().get(function(result, components) {
  config.fingerPrintNew = result;
  component = components;
  component.splice(15, 2);
  component.splice(13, 7);
  component.splice(14, 1);
  component.splice(1, 1);
  component.splice(5, 1);
  component.splice(9, 1);
  component[component.length] = allnum;
  for (i = 0; i < component.length; i++) {
    device[component[i].key] = component[i].value;
  }
});
$("#rulertitle,.bot1").click(function() {
  $(".bot1").css({ transform: "rotate(" + (n += 1) * 180 + "deg)" });
  console.log(n);
  $("#rulerCont").slideToggle();
});

//--------------------------------------------------------------------------------

var callbacka = {
  Topbg_img_src: function Topbg_img_src(data) {
    $("#Topbg").attr("src", data);
  },
  Bdcolor_body_bgColor: function Bdcolor_body_bgColor(data) {
    $("#Bdcolor").css({ "background-color": data });
  },
  QYBicon_img_src: function QYBicon_img_src(data) {
    $("#QYBicon").attr("src", data);
  },
  contP1_p_content: function contP1_p_content(data) {
    $("#contP1").html(data);
  },
  contP1_p_color: function contP1_p_color(data) {
    $("#contP1").css({ color: data });
  },
  contP2_p_content: function contP2_p_content(data) {
    $("#contP2").html(data);
  },
  contP2_p_color: function contP2_p_color(data) {
    $("#contP2").css({ color: data });
  },
  contP3_p_content: function contP3_p_content(data) {
    $("#contP3").html(data);
  },
  contP3_p_color: function contP3_p_color(data) {
    $("#contP3").css({ color: data });
  },
  product_img_src: function product_img_src(data) {
    $("#product").attr("src", data);
  },
  TPchild1_p_content: function TPchild1_p_content(data) {
    $("#TPchild1").html(data);
  },
  TPchild1_p_color: function TPchild1_p_color(data) {
    $("#TPchild1").css({ color: data });
  },
  TPchild2_p_content: function TPchild2_p_content(data) {
    $("#TPchild2").html(data);
  },
  TPchild2_p_color: function TPchild2_p_color(data) {
    $("#TPchild2").css({ color: data });
  },
  Nowprice_span_content: function Nowprice_span_content(data) {
    $("#Nowprice").html(data);
  },
  Nowpricenum_span_content: function Nowpricenum_span_content(data) {
    $("#Nowpricenum").html(data);
  },
  TPchild3_p_color: function TPchild3_p_color(data) {
    $("#TPchild3").css({ color: data });
  },
  registerMods_div_bgColor: function registerMods_div_bgColor(data) {
    $("#registerMods").css({ "background-color": data });
  },
  registerMods_div_boxshadowColor: function registerMods_div_boxshadowColor(
    data
  ) {
    $("#registerMods").css({ "box-shadow": "0 20px 30px -0.325rem " + data });
  },
  otpgetbtn_span_content: function otpgetbtn_span_content(data) {
    $("#otpgetbtn").html(data);
  },
  otpgetbtn_span_color: function otpgetbtn_span_color(data) {
    $("#otpgetbtn").css({ color: data });
  },
  otpticker_span_color: function otpticker_span_color(data) {
    $("#otpticker").css({ color: data });
  },
  reg_div_content: function reg_div_content(data) {
    $("#reg").html(data);
  },
  reg_div_color: function reg_div_color(data) {
    $("#reg").css({ color: data });
  },
  reg_div_bgColor: function reg_div_bgColor(data) {
    $("#reg").css({ "background-color": data });
  },
  waysinfo_img_src: function waysinfo_img_src(data) {
    $("#waysinfo").attr("src", data);
  },
  rulertitle_span_content: function rulertitle_span_content(data) {
    $("#rulertitle").html(data);
  },
  rulertitle_span_color: function rulertitle_span_color(data) {
    $("#rulertitle").css({ color: data });
  },
  ruletitle1_p_content: function ruletitle1_p_content(data) {
    $("#ruletitle1").html(data);
  },
  ruletitle1_p_color: function ruletitle1_p_color(data) {
    $("#ruletitle1").css({ color: data });
  },
  rule1_pre_content: function rule1_pre_content(data) {
    $("#rule1").html(data);
  },
  rule1_pre_color: function rule1_pre_color(data) {
    $("#rule1").css({ color: data });
  },
  ruletitle2_p_content: function ruletitle2_p_content(data) {
    $("#ruletitle2").html(data);
  },
  ruletitle2_p_color: function ruletitle2_p_color(data) {
    $("#ruletitle2").css({ color: data });
  },
  rule2_pre_content: function rule2_pre_content(data) {
    $("#rule2").html(data);
  },
  rule2_pre_color: function rule2_pre_color(data) {
    $("#rule2").css({ color: data });
  },
  QRcode_img_src: function QRcode_img_src(data) {
    $("#QRcode").attr("src", data);
  },
  tipbot_p_content: function tipbot_p_content(data) {
    $("#tipbot").html(data);
  },
  tipbot_p_color: function tipbot_p_color(data) {
    $("#tipbot").css({ color: data });
  },
  pagetitle1_title_content: function pagetitle1_title_content(data) {
    $("#pagetitle1").html(data);
  },
  reg_div_dataEvent: function reg_div_dataEvent(data) {
    $("#reg").attr("data-event", data);
  },
  pafsharmodule_div_dataShareCont: function pafsharmodule_div_dataShareCont(
    data
  ) {
    $("#pafsharmodule").attr("data-shareContent", data);
  },
  pafsharmodule_div_dataShareTitl: function pafsharmodule_div_dataShareTitl(
    data
  ) {
    $("#pafsharmodule").attr("data-shareTitle", data);
  },
  pafsharmodule_div_dataShareUrl: function pafsharmodule_div_dataShareUrl(
    data
  ) {
    $("#pafsharmodule").attr("data-shareUrl", data);
  },
  pafsharmodule_div_dataSharePicUrl: function pafsharmodule_div_dataSharePicUrl(
    data
  ) {},
  pagetitle2_title_content: function pagetitle2_title_content(data) {},
  QYBicons_img_src: function QYBicons_img_src(data) {},
  successBg_img_src: function successBg_img_src(data) {},
  successBC_body_bgColor: function successBC_body_bgColor(data) {},
  downloadYqb_div_bgColor: function downloadYqb_div_bgColor(data) {},
  downloadYqb_div_color: function downloadYqb_div_color(data) {},
  downloadYqb_div_content: function downloadYqb_div_content(data) {},
  downloadYqb_div_dataEvent: function downloadYqb_div_dataEvent(data) {},

  // download
  pagetitle2_title_content: function pagetitle2_title_content(data) {
    $("#pagetitle2").html(data);
  },
  QYBicons_img_src: function QYBicons_img_src(data) {
    $("#QYBicons").attr("src", data);
  },
  successBg_img_src: function successBg_img_src(data) {
    $("#successBg").attr("src", data);
  },
  successBC_body_bgColor: function successBC_body_bgColor(data) {
    $("#successBC").css({ "background-color": data });
  },
  downloadYqb_div_content: function downloadYqb_div_content(data) {
    $("#downloadYqb").html(data);
  },
  downloadYqb_div_color: function downloadYqb_div_color(data) {
    $("#downloadYqb").css({ color: data });
  },
  downloadYqb_div_bgColor: function downloadYqb_div_bgColor(data) {
    $("#downloadYqb").css({ "background-color": data });
  },
  downloadYqb_div_dataEvent: function downloadYqb_div_dataEvent(data) {
    $("#downloadYqb").attr("data-event", data);
  }
};

function receiveMessage(_ref) {
  var data = _ref.data;
  if (
    event.origin == "http://10.59.17.119:4155" ||
    event.origin == "http://10.59.17.119:6155" ||
    event.origin == "http://10.59.17.110:6155" ||
    event.origin == "http://10.59.17.110:4155" ||
    event.origin == "http://localhost:3322" ||
    event.origin == "http://localhost:4155"
  ) {
    Object.keys(data).map(function(key) {
      var name = void 0;
      if (key.indexOf("#") === 0) {
        name = key.substring(1);
      } else {
        console.log("no replacment method in template");
        return;
      }
      console.log(name);
      callbacka[name](data[key]);
      // self[name](data[key])
    });
    //   event.source.postMessage("hi there yourself!  the secret response is: rheeeeet!", event.origin);
  }
}
window.addEventListener("message", receiveMessage, false);
$("input").focus(function() {
  this.parentElement.style = "border:1px solid #0185FE";
});
$("input").blur(function() {
  this.parentElement.style = "border:1px solid #CFD5DB";
});
