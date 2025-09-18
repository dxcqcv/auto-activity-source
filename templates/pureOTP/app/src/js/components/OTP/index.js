import React, { Component } from "react";
import styles from "./otp.styl";
import { connect } from "react-redux";
import CSSModules from "react-css-modules";
import Axios from "../../helpers/SetAxios";
import Domain from "../../helpers/SwitchDomain";
import FingerPrint from "../../helpers/FingerPrint";
import isBrowserClient from "../../helpers/IsBrowserClient";
import GetUrlParms from "../../helpers/GetUrlParms";
import HandleWebCollection from "../../helpers/HandleWebCollection";
import { addToast } from "../../actions/toast";
import { withRouter } from "react-router-dom";
import sourceUrl from "../../helpers/SourceUrl";
import checkEmpty from "../../helpers/CheckEmpty";
import receiveMessage from "../../helpers/ReceiveMessage";

class OTP extends Component {
  constructor(props) {
    super(props);
    this.SMS_WORDS = "获取验证码";
    this.counterNum = 60;
    this.state = {
      source: {},
      isRightPhone: true,
      isRightPicCode: true,
      isRightSmsCode: true,
      phoneNumVal: "",
      picCodeVal: "",
      picCodeImgSrc: "",
      picCodeImgId: "",
      picCaptchaToken: "",
      isRegistering: false,
      smsCodeVal: "",
      showPicCode: false,
      // isFoucs: false,
      // isNumber`

      isNumberFocus: false,
      isSMSFocus: false,
      isPicCodeFocus: false,

      // showPicCode: true,
      smsCounter: this.counterNum,
      smsInit: this.SMS_WORDS,
      smsCountStart: false
    };

    this.fp = "";
    this.dv = "";
    this.ad = "";
    this.smsCountDownId = null;
    this.aId = "";
    this.aId2 = "";
    this.mId = "";
    this.referee = "";
    this.bId = "H5JFLMLKQ";
    this.cId = "";

    this.handleSubmit = this.handleSubmit.bind(this);
    this.handleSmsCode = this.handleSmsCode.bind(this);
    this.handleKeyPress = this.handleKeyPress.bind(this);
    this.refreshPicCodeImg = this.refreshPicCodeImg.bind(this);
    this.handleFormValChange = this.handleFormValChange.bind(this);
    this.checkInput = this.checkInput.bind(this);
    this.handleFocus = this.handleFocus.bind(this);
  }
  handleFocus({ type, value, validate }) {
    // const { isRightPhone } = this.state;
    // if (!isRightPhone) return;

    if (!this.state[`${validate}`]) return;
    // this.setState({ isFoucs: true });

    this.setState({ [`${type}`]: value });
  }
  handleKeyPress() {
    return;
  }
  async refreshPicCodeImg() {
    try {
      let {
        status: refreshStatus,
        data: {
          resultCode: refreshResultCode,
          captchaUrl: refreshCaptchaUrl,
          resultMsg: refreshResultMsg,
          captchaId: refreshCaptchaId
        }
      } = await Axios.post(
        `${Domain.MTPURLmobile}/mtp-web/h5/refresh_img_code.json`
      );
      if (refreshResultCode === "1000") {
        this.setState({
          picCodeImgSrc: refreshCaptchaUrl,
          picCodeImgId: refreshCaptchaId
        });
      } else {
        this.props.addToast(refreshResultMsg);
      }
    } catch (error) {
      this.props.addToast("活动太火爆啦～稍后再试下吧！");
      // this.props.addToast(error);
    }
  }
  checkInput(type) {
    // this.setState({ isFoucs: false });
    const { phoneNumVal, picCodeVal, smsCodeVal } = this.state;
    switch (type) {
      case "phoneNumVal":
        this.setState({ isNumberFocus: false });
        if (verifyPhone(phoneNumVal)) this.setState({ isRightPhone: false });
        else this.setState({ isRightPhone: true });
        break;
      case "picCodeVal":
        this.setState({ isPicCodeFocus: false });
        if (isEmpty(picCodeVal)) this.setState({ isRightPicCode: false });
        else this.setState({ isRightPicCode: true });
        break;
      case "smsCodeVal":
        this.setState({ isSMSFocus: false });
        if (isEmpty(smsCodeVal)) this.setState({ isRightSmsCode: false });
        else this.setState({ isRightSmsCode: true });
        break;
    }
  }
  handleFormValChange(
    type,
    {
      target: { value }
    }
  ) {
    this.setState({ [`${type}`]: value });
  }
  async componentDidUpdate(prevProps, prevState) {
    try {
      const { picCodeVal } = this.state;
      if (picCodeVal !== prevState.picCodeVal) {
        if (picCodeVal.length === 4) {
          const { phoneNumVal, isRightPhone, picCodeImgId } = this.state;
          if (!isRightPhone || phoneNumVal === "") {
            this.setState({ isRightPhone: false, isRightPicCode: false });
            return;
          }
          const verifyImgData = {
            captchaInput: picCodeVal,
            captchaId: picCodeImgId,
            // mp: phoneNumVal,
            businessId: this.bId,
            clientId: this.fp,
            appId: this.ad
          };
          let {
            status: verifyImgStatus,
            data: {
              captchaToken: verifyImgCaptchaToken,
              resultCode: verifyImgResultCode,
              resultMsg: verifyImgResultMsg
            }
          } = await Axios.post(
            `${Domain.MTPURLmobile}/mtp-web/h5/cma_verify_img_code.json`,

            verifyImgData
          );
          if (verifyImgResultCode === "1000")
            // update captchaToken
            this.setState({
              isRightPicCode: true,
              picCaptchaToken: verifyImgCaptchaToken
            });
          else {
            this.props.addToast(verifyImgResultMsg);
            this.setState({ isRightPicCode: false });
          }
        } else {
          this.setState({ isRightPicCode: false });
        }
      }
    } catch (error) {
      this.props.addToast("活动太火爆啦～稍后再试下吧！");
      // this.props.addToast(error);
    }
  }
  async componentDidMount() {
    try {
      const { data: otpData } = await Axios.get(sourceUrl);
      this.setState({ source: otpData });

      window.addEventListener(
        "message",
        receiveMessage.bind(this, this),
        false
      );

      const f = FingerPrint();
      const fingerprint = new f();
      const { fingerPrintNew, device } = fingerprint.getFPInfo();

      const urlParms = GetUrlParms();

      this.fp = fingerPrintNew;
      this.dv = device;
      this.ad = isBrowserClient();

      this.aId = urlParms["activityId"];
      this.aId2 = urlParms["activityId2"];
      this.bId = urlParms["businessid"];
      this.cId = urlParms["channelid"];
      this.mId = urlParms["mcId"];
      this.referee =
        urlParms["yqb_disambiguity_uid"] || urlParms["yqb_disambiquity_uid"];
    } catch (error) {
      console.log(error);
    }
  }
  async handleSmsCode() {
    try {
      const {
        isRightPhone,
        smsCountStart,
        phoneNumVal,
        picCaptchaToken,
        smsCodeVal
      } = this.state;
      if (phoneNumVal === "" || !isRightPhone) {
        this.setState({ isRightPhone: false });
        return;
      }
      if (smsCountStart === true) return;
      const smsData = {
        mp: phoneNumVal,
        clientId: this.fp,
        appId: this.ad,
        captchaToken: picCaptchaToken,
        businessId: this.bId
      };
      const self = this;
      const speed = 1000;
      this.setState({ smsCodeVal: "" });
      let {
        status: smsCodeStatus,
        data: {
          resultCode: smsCodeResultCode,
          resultMsg: smsResultMsg,
          captchaUrl: smsCaptchaUrl,
          captchaId: smsCaptchaId
        }
      } = await Axios.post(
        `${Domain.MTPURLmobile}/mtp-web/h5/op_base_send_sms.json`,
        smsData
      );
      if (smsCodeResultCode === "1184") {
        this.setState({
          showPicCode: true,
          picCodeImgSrc: smsCaptchaUrl,
          picCodeImgId: smsCaptchaId,
          smsCodeVal: ""
        });
      }

      // switch (smsCodeResultCode) {
      //   case "1000":
      //     break;
      //   case "1184":
      //     this.props.addToast("请输入图形验证码");
      //     break;
      //   case "1185":
      //     this.props.addToast("请重新输入图形验证码");
      //     break;
      //   case "1026":
      //     this.props.addToast("您已经是老用户啦！");
      //     break;
      //   default:
      //     this.props.addToast("活动太火爆啦～稍后再试下吧！");
      //     break;
      // }
      if (smsCodeResultCode !== "1000") {
        this.props.addToast(smsResultMsg);
        // this.props.addToast("活动太火爆啦～稍后再试下吧！");
      }
      if (smsCodeResultCode === "1000") {
        this.smsCountDownId = setTimeout(function loop() {
          if (self.state.smsCounter === 0) {
            clearTimeout(self.smsCountDownId);
            self.setState({
              smsCountStart: false,
              smsCounter: self.counterNum
            });
            // self.props.history.push("/result");
          } else {
            self.setState(state => ({
              smsCounter: state.smsCounter - 1,
              smsCountStart: true
            }));
            self.smsCountDownId = setTimeout(loop, speed);
          }
        }, speed);
      }
    } catch (error) {
      console.log(error);
      // this.props.addToast(error);
      this.props.addToast("活动太火爆啦～稍后再试下吧！");
    }
  }

  async handleSubmit() {
    try {
      let {
        showPicCode,
        smsCodeVal,
        picCodeVal,
        isRightPhone,
        isRightPicCode,
        isRightSmsCode,
        isRegistering,
        source,
        picCaptchaToken,
        phoneNumVal
      } = this.state;

      if (typeof source === "string") source = JSON.parse(source);
      const { submitEventData } = source;

      if (phoneNumVal === "") {
        this.props.addToast("请填写正确手机号码");
        this.setState({
          isRightPhone: false
        });
        return;
      }

      if (smsCodeVal === "") {
        this.props.addToast("请填写正确验证码");
        this.setState({
          isRightSmsCode: false
        });
        return;
      }

      if (showPicCode) {
        if (picCodeVal === "") {
          this.props.addToast("请填写正确图形验证码");
          this.setState({
            isRightPicCode: false
          });
          return;
        }
      }

      // check validate
      if (!isRightPhone || !isRightPicCode || !isRightSmsCode) return;

      if (isRegistering) return;
      this.setState({
        isRegistering: true
      });

      const validateAndAnti = ["h5/op_query_anti_cheat_policy.json"];

      const antiData = {
        clientId: this.fp,
        operationType: "op_query_donation_info",
        appId: this.ad
      };

      var [
        {
          status: antiCheatStatus,
          data: {
            resultCode: antiCheatResultCode,
            resultMsg: antiCheatResultMsg,
            fileName: antiCheatFileName,
            traceNo: antiCheatTraceNo,
            verifyNo: antiCheatVerifyNo
          }
        }
      ] = await Promise.all(
        validateAndAnti.map(url => {
          switch (url) {
            case "h5/op_query_anti_cheat_policy.json":
              return handleMTPRequest({ url, data: antiData });
          }
        })
      );

      if (antiCheatStatus !== 200 || antiCheatResultCode !== "1000") {
        // this.props.addToast(antiCheatResultMsg);
        this.props.addToast("活动太火爆啦～稍后再试下吧！");
        return;
      }

      // HandleWebCollection({ customizeEvent: "xpsuzwm7" });
      HandleWebCollection({ customizeEvent: `${submitEventData}` });
      // validateResultCode
      // if(validateResultCode)
      const drawTimesAndCreateAnti = ["createAnti"];
      await Promise.all(
        drawTimesAndCreateAnti.map(url => {
          switch (url) {
            case "createAnti":
              return promiseCreateElement({
                tag: "script",
                type: "text/javascript",
                src: `${Domain.MTPURLd2}${antiCheatFileName}`
              });
          }
        })
      );
      const antiCheatVerifyResult = window.antiCheat();

      const mgmDrawData = {
        mp: phoneNumVal,
        smsCode: smsCodeVal,
        businessId: this.bId,
        channelId: this.cId,
        activityId: this.aId,
        referee: this.referee,
        mcId: this.mId,
        jsToken: antiCheatVerifyNo,
        jsResult: antiCheatVerifyResult,
        appId: this.ad,
        byPosition: true,
        clientId: this.fp
      };

      var {
        status: mgmDrawStatus,
        data: {
          uId: mgmDrawUId,
          resultCode: mgmDrawResultCode,
          resultMsg: mgmDrawResultMsg,
          silentUser: mgmDrawSilentUser,
          oldUser: mgmDrawOldUser
        }
      } = await Axios.post(
        `${Domain.MTPURLmobile}/mtp-web/h5/op_omp_mgm_draw.json`,
        mgmDrawData
      );

      switch (mgmDrawResultCode) {
        case "1001":
        case "1509":
        case "1233":
        case "1022":
        case "1024":
        case "1509":
        case "1510":
        case "1521":
        case "1522":
          this.props.addToast("活动太火爆啦～稍后再试下吧！");
          return;

        case "1506":
          this.props.addToast("活动太火爆！奖品发光咯，下次赶早！");
          return;
        case "1027":
        case "1035":
          this.props.addToast("验证有误，请重新输入");
          return;
        case "1504":
          this.props.addToast("你已经是注册用户啦");
          return;
        case "1080":
          this.props.addToast("短信验证码已失效，请重新获取~");
          return;
        case "1505":
          this.props.addToast("活动正在准备中~请逛逛其它的吧！");
          return;
        case "1520":
          this.props.addToast("来晚了，活动已结束哦");
          return;
      }

      if (mgmDrawResultCode !== "1000") {
        // this.props.addToast(mgmDrawResultMsg);
        this.props.addToast("活动太火爆啦～稍后再试下吧！");
        return;
      }

      if (
        mgmDrawResultCode === "1000" &&
        (mgmDrawSilentUser == true || mgmDrawOldUser == false)
      ) {
        localStorage.setItem("bd_uid", mgmDrawUId);
        this.props.history.push("/result");
      } else {
        this.props.addToast("你已经是老用户啦");
      }
    } catch (error) {
      console.log(error);
      this.props.addToast("活动太火爆啦～稍后再试下吧！");
      this.setState({
        isRegistering: false
      });
    } finally {
      if (
        mgmDrawStatus == 200 &&
        antiCheatStatus == 200 &&
        this.props.history.location.pathname === "/"
      ) {
        this.setState({
          isRegistering: false
        });
      }
    }
  }
  render() {
    let {
      isRightPhone,
      isRightPicCode,
      isRightSmsCode,
      phoneNumVal,
      picCodeVal,
      picCodeImgSrc,
      isRegistering,
      smsCountStart,
      smsInit,
      smsCounter,
      // isFoucs,

      isNumberFocus,
      isSMSFocus,
      isPicCodeFocus,

      source,
      showPicCode,
      smsCodeVal
    } = this.state;

    if (typeof source === "string") source = JSON.parse(source);
    const sourceVal = Object.values(source);
    if (sourceVal.length < 1 || sourceVal.some(checkEmpty)) return;
    const {
      inputFocusColor,
      smsColor,
      OTPBgColor,
      agreeColor,
      licenceColor,
      licenceLink,
      regBtnWords,
      regBtnColor,
      regBtnBgColor
    } = source;

    // console.log("in OTP page");
    // console.log(location);
    // console.log(typeof sessionStorage.getItem("isResultPage"));

    // only work in platform
    // if (
    //   location.origin === "http://localhost:3322" ||
    //   location.origin === "http://localhost:4155" ||
    //   location.origin === "http://localhost:6155" ||
    //   location.origin === "http://10.59.17.110:6155" ||
    //   location.origin === "http://10.59.17.110:4155" ||
    //   location.origin === "http://10.59.17.119:4155" ||
    //   location.origin === "http://10.59.17.119:6155"
    // ) {
    //   if (sessionStorage.getItem("isResultPage") !== "false")
    //     this.props.history.push("/result");
    // }

    return (
      <section
        styleName="otp-wrap"
        style={{
          backgroundColor: `${OTPBgColor}`
        }}
      >
        <p styleName="otp-input">
          <input
            styleName={
              isRightPhone ? "normal-input-status" : "err-input-status"
            }
            style={isNumberFocus ? { borderColor: `${inputFocusColor}` } : {}}
            placeholder="请输入手机号"
            maxLength="11"
            value={phoneNumVal}
            onFocus={this.handleFocus.bind(this, {
              type: "isNumberFocus",
              value: true,
              validate: "isRightPhone"
            })}
            onChange={this.handleFormValChange.bind(this, "phoneNumVal")}
            onBlur={this.checkInput.bind(this, "phoneNumVal")}
          />
          <span styleName={isRightPhone ? "hide" : "err-tips"}>
            请输入正确手机号码
          </span>
        </p>
        <p styleName={showPicCode ? "otp-input" : "hide"}>
          <input
            styleName={
              isRightPicCode ? "normal-input-status" : "err-input-status"
            }
            style={isPicCodeFocus ? { borderColor: `${inputFocusColor}` } : {}}
            placeholder="请输入图片校验码"
            maxLength="4"
            value={picCodeVal}
            onFocus={this.handleFocus.bind(this, {
              type: "isPicCodeFocus",
              value: true,
              validate: "isRightPicCode"
            })}
            onChange={this.handleFormValChange.bind(this, "picCodeVal")}
            onBlur={this.checkInput.bind(this, "picCodeVal")}
          />
          <img
            styleName="pic-id-code"
            src={picCodeImgSrc}
            alt="pic id code"
            onClick={this.refreshPicCodeImg}
            onKeyPress={this.handleKeyPress}
            role="button"
            tabIndex="0"
          />
          <span styleName={isRightPicCode ? "hide" : "err-tips"}>
            请输入正确图形验证码
          </span>
        </p>
        <p styleName="otp-input">
          <input
            styleName={
              isRightSmsCode ? "normal-input-status" : "err-input-status"
            }
            style={isSMSFocus ? { borderColor: `${inputFocusColor}` } : {}}
            placeholder="请输入验证码"
            maxLength="8"
            value={smsCodeVal}
            onFocus={this.handleFocus.bind(this, {
              type: "isSMSFocus",
              value: true,
              validate: "isRightSmsCode"
            })}
            onChange={this.handleFormValChange.bind(this, "smsCodeVal")}
            onBlur={this.checkInput.bind(this, "smsCodeVal")}
          />
          <span
            styleName="otp-id-code"
            style={{ color: `${smsColor}` }}
            onClick={this.handleSmsCode}
            onKeyPress={this.handleKeyPress}
            role="button"
            tabIndex="0"
          >
            {smsCountStart ? smsCounter : smsInit}
          </span>
          <span styleName={isRightSmsCode ? "hide" : "err-tips"}>
            请输入正确验证码
          </span>
        </p>
        <button
          styleName="register-btn"
          style={{
            color: `${regBtnColor}`,
            backgroundColor: `${regBtnBgColor}`
          }}
          onClick={this.handleSubmit}
        >
          {isRegistering ? "注册中" : `${regBtnWords}`}
        </button>
        <p styleName="licence">
          <span style={{ color: `${agreeColor}` }}>同意</span>
          <a style={{ color: `${licenceColor}` }} href={`${licenceLink}`}>
            《壹钱包用户服务协议》
          </a>
        </p>
      </section>
    );
  }
}
const mapDispatchToProps = dispatch => ({
  addToast: newToast => dispatch(addToast(newToast))
});

const OTPCSS = CSSModules(OTP, styles, { allowMultiple: true });

const OTPRouter = withRouter(OTPCSS);

export default connect(
  null,
  mapDispatchToProps
)(OTPRouter);

function verifyPhone(phoneNum) {
  return !/^1[^0-2][0-9]{9}$/.test(phoneNum);
  // return phoneNum.length < 11 || isEmpty(phoneNum) || !isNumber(phoneNum);
}

function isNumber(n) {
  return !isNaN(parseFloat(n)) && isFinite(n);
}

function isEmpty(n) {
  return n === "";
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

function handleMTPRequest({ url, data }) {
  return Axios.post(`${Domain.MTPURLmobile}/mtp-web/${url}`, data);
}
