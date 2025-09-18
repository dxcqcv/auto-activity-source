import React, { Component } from "react";
import { connect } from "react-redux";
import LoadPics from "../LoadPics";
import Toast from "../Toast";
import CSSModules from "react-css-modules";
import GetUrlParms from "../../helpers/GetUrlParms";
import isBrowserClient from "../../helpers/IsBrowserClient";
import Domain from "../../helpers/SwitchDomain";
import styles from "./main.styl";
import OTP from "../OTP";
import Axios from "../../helpers/SetAxios";
import { addToast } from "../../actions/toast";
import MobileDetect from "../../helpers/MobileDetect";
import sourceUrl from "../../helpers/SourceUrl";
import checkEmpty from "../../helpers/CheckEmpty";
import receiveMessage from "../../helpers/ReceiveMessage";
import Share from "../../helpers/Share";
import ConvertPicPath from "../../helpers/ConvertPicPath";
import { Helmet } from "react-helmet";

class Main extends Component {
  constructor(props) {
    super(props);
    this.state = {
      source: {},
      showEnd: false
    };
  }
  async componentDidMount() {
    try {
      const { data: mainSource } = await Axios.get(sourceUrl);
      this.setState({ source: mainSource });

      window.addEventListener(
        "message",
        receiveMessage.bind(this, this),
        false
      );

      const md = MobileDetect(window.navigator.userAgent);

      if (md.type === "Android" && md.num < 5.0) {
        alert("你的安卓版本太低，请升级至安卓5.0及以上，谢谢");
      }
      if (md.type === "iOS" && md.num < 8) {
        alert("你的IOS版本太低，请升级至IOS8及以上，谢谢");
      }

      const queryActivityData = {
        appId: isBrowserClient(),
        activityId: GetUrlParms()["activityId"]
      };
      let {
        status: queryActivityStatus,
        data: {
          resultCode: queryActivityResultCode,
          resultMsg: queryActivityResultMsg,
          status: queryActivityDataStatus
        }
      } = await Axios.post(
        // `${Domain.MTPURLmobile}/mtp-web/h5/op_omp_query_activity.json`,
        `${Domain.MTPURLmobile}/mtp-web/activity/info@m`,
        queryActivityData
      );
      if (queryActivityResultCode !== "1000") {
        this.props.addToast("活动太火爆啦～稍后再试下吧！");
        return;
      }
      // DA:待审核 DS:待上线 YJ:已结束 CG：草稿 YF:已作废 ZT:暂停 DJ:审核拒绝
      if (queryActivityDataStatus === "YS") return;

      if (queryActivityDataStatus === "YJ") {
        this.setState({ showEnd: true });
        // this.props.addToast("来晚了，活动已经结束啦～");
      } else {
        this.props.addToast("活动准备中，先去逛逛别的吧");
      }
    } catch (error) {
      console.log(error);
      this.props.addToast("活动太火爆啦～稍后再试下吧！");
      // this.props.addToast(error);
    }
  }
  render() {
    try {
      let { source, showEnd } = this.state;
      if (typeof source === "string") source = JSON.parse(source);
      const sourceVal = Object.values(source);
      if (sourceVal.length < 1 || sourceVal.some(checkEmpty)) return null;
      let {
        pureOTPTitle,
        topPathList,
        descPathList,
        pageBgImg,
        popupEnd,
        pageBgColor,
        ruleTitleColor,
        qrImg,
        qrWords,
        qrColor,
        showQrCode,
        ruleWords,
        ruleColor
      } = source;

      // convert \n to newline
      ruleWords = ruleWords.split("\\n").join("\n");

      // convert string to array
      if (typeof topPathList === "string") topPathList = topPathList.split(",");
      if (typeof descPathList === "string")
        descPathList = descPathList.split(",");

      // covert showQrCode to beloon
      showQrCode = showQrCode === "true" ? true : false;

      return (
        <section
          style={{
            // backgroundImage: `url(${require(`../../../img/${pageBgImg}`)})`,
            // backgroundImage: `url(http://localhost:3322/static/projects/pureOTP-39/app/dist/img/default_top01.jpg)`,
            backgroundImage: `url(${ConvertPicPath(pageBgImg)})`
          }}
          styleName="bg"
        >
          <Helmet
            bodyAttributes={{ style: `background-color : ${pageBgColor}` }}
          >
            <title>{pureOTPTitle}</title>
          </Helmet>
          <div
            className="mask"
            style={showEnd ? { display: "block" } : { display: "none" }}
          >
            <img
              className="center"
              // src={require(`../../../img/${popupEnd}`)}
              src={ConvertPicPath(popupEnd)}
              alt="end"
            />
          </div>
          <Toast />
          <header>
            {topPathList.map((path, i) => (
              <LoadPics path={path} key={i} />
            ))}
          </header>
          <OTP />
          <footer>
            <section>
              {descPathList.map((path, i) => (
                <LoadPics path={path} key={i} />
              ))}
            </section>
            <section>
              <p styleName="rule-title" style={{ color: `${ruleTitleColor}` }}>
                活动规则
              </p>
              <pre styleName="rule-content" style={{ color: `${ruleColor}` }}>
                {ruleWords}
              </pre>
            </section>

            <section
              styleName="qr-wrap"
              style={showQrCode ? { display: "block" } : { display: "none" }}
            >
              <img
                src={ConvertPicPath(qrImg)}
                styleName="qr-img"
                alt="pureOTP"
              />
              <p styleName="qr-words" style={{ color: `${qrColor}` }}>
                {qrWords}
              </p>
            </section>
          </footer>
        </section>
      );
    } catch (error) {
      console.log(error);
    }
  }
}

const mapDispatchToProps = dispatch => ({
  addToast: newToast => dispatch(addToast(newToast))
});

const MainCSS = CSSModules(Main, styles, { allowMultiple: true });

export default connect(
  null,
  mapDispatchToProps
)(MainCSS);
