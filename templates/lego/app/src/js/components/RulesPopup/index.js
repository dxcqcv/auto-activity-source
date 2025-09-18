import React, { Component } from "react";
import { connect } from "react-redux";
import CSSModules from "react-css-modules";
import styles from "./rulesBtn.styl";
import { closePopup } from "../../actions/popup";
import receiveMessage from "../../helpers/ReceiveMessage";
import GraysSource from "../../helpers/GraysSource";
import checkEmpty from "../../helpers/CheckEmpty";

export class RulesBtn extends Component {
  state = {
    source: {}
  };
  async componentDidMount() {
    try {
      // const { data: otpData } = await Axios.get(sourceUrl);

      const { data: rulesSource } = await GraysSource();
      this.setState({ source: rulesSource });

      window.addEventListener(
        "message",
        receiveMessage.bind(this, this),
        false
      );
    } catch (error) {
      console.log(error);
    }
  }
  handleClose = () => {
    this.props.closePopup();
  };
  render() {
    let { source } = this.state;
    if (typeof source === "string") source = JSON.parse(source);
    const sourceVal = Object.values(source);
    if (sourceVal.length < 1 || sourceVal.some(checkEmpty)) return null;
    let {
      rulesTitle,
      rulesTitleColor,
      rulesContent,
      rulesContentColor
    } = this.state.source;
    // convert \n to newline
    rulesContent = rulesContent.split("\\n").join("\n");
    return (
      <div>
        <p style={{ color: `${rulesTitleColor}` }}>{rulesTitle}</p>
        <pre style={{ color: `${rulesContentColor}` }}>{rulesContent}</pre>
        <button onClick={this.handleClose}>close</button>
      </div>
    );
  }
}

const RulesBtnCSS = CSSModules(RulesBtn, styles, { allowMultiple: true });

const mapDispatchToProps = dispatch => ({
  closePopup: () => dispatch(closePopup())
});

export default connect(
  null,
  mapDispatchToProps
)(RulesBtnCSS);
