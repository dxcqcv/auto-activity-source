import React, { Component } from "react";
import Axios from "../../helpers/SetAxios";
import { directive } from "babel-types";
import Share from "../../helpers/Share";
import sourceUrl from "../../helpers/SourceUrl";
import checkEmpty from "../../helpers/CheckEmpty";
import receiveMessage from "../../helpers/ReceiveMessage";
import ConvertPicPath from "../../helpers/ConvertPicPath";
import { Helmet } from "react-helmet";

class Result extends Component {
  constructor(props) {
    super(props);
    this.state = {
      source: {}
    };
    this.handleClick = this.handleClick.bind(this);
    this.handleKeyPress = this.handleKeyPress.bind(this);
  }

  async componentDidMount() {
    try {
      const sourceAndWeixin = [sourceUrl];

      const [{ data: otpData }] = await Promise.all(
        sourceAndWeixin.map(url => Axios.get(url))
      );
      this.setState({ source: otpData });

      // const appEl = document.getElementById("root");
      // if (appEl.style.display === "none") {
      //   // preload all images
      //   PreloadImageList(GetImgSrcList(otpData), EndLoading);
      // }

      let { shareTitle, shareUrl, shareContent, sharePicUrl } = otpData;

      const shareConfig = {
        title: shareTitle,
        url: shareUrl,
        desc: shareContent,
        image: ConvertPicPath(sharePicUrl)[0]
      };

      var ShareInit = new Share();
      ShareInit.single().init(shareConfig);

      window.addEventListener(
        "message",
        receiveMessage.bind(this, this),
        false
      );
    } catch (error) {
      console.log(error);
    }
  }
  handleKeyPress() {
    return;
  }
  handleClick() {
    location.href =
      "https://d.1qianbao.com/activity/h5/evokeapp/index.html?callType=native&module=home&action=index";
  }
  render() {
    let { source } = this.state;
    if (typeof source === "string") source = JSON.parse(source);
    const sourceVal = Object.values(source);
    if (sourceVal.length < 1 || sourceVal.some(checkEmpty)) return null;
    const { resultBg, pureOTPTitle, resultBgColor } = source;

    return (
      <section
        onClick={this.handleClick}
        role="button"
        tabIndex="0"
        onKeyPress={this.handleKeyPress}
      >
        <Helmet
          bodyAttributes={{ style: `background-color : ${resultBgColor}` }}
        >
          <title>{pureOTPTitle}</title>
        </Helmet>
        <img src={ConvertPicPath(resultBg)} alt="pureOTP" />
      </section>
    );
  }
}

export default Result;
