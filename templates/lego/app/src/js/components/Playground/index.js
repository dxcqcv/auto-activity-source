import React, { Component } from "react";
import { connect } from "react-redux";
import CSSModules from "react-css-modules";
import styles from "./playground.styl";
import { showPopup, closePopup } from "../../actions/popup";
import { addToast } from "../../actions/toast";
import PopupBox from "../PopupBox";
import RulesPopup from "../RulesPopup";

export class Playground extends Component {
  state = {
    showDemo: false,
    showRuelsPopup: false
  };

  // const {

  //   popupInfo: { isShow, isAnimate }
  // } = this.props;

  componentDidUpdate(prevProps, prevState) {
    const {
      popupInfo: { isShow }
    } = this.props;
    const {
      popupInfo: { isShow: prevPropsIsShow }
    } = prevProps;
    if (isShow !== prevPropsIsShow && !isShow) {
      this.setState({ showDemo: false, showRuelsPopup: false });
    }
  }
  handlePopup = () => {
    this.setState({ showDemo: true });
    this.props.showPopup({ isAnimate: false });
  };
  handleOK = () => {
    this.props.closePopup();
    this.setState({ showDemo: false, showRuelsPopup: false });
  };
  handleRules = () => {
    this.setState({ showRuelsPopup: true });
    this.props.showPopup({ isAnimate: false });
  };
  render() {
    const { showDemo, showRuelsPopup } = this.state;
    return (
      <div>
        <h2>弹框组件demo</h2>
        <button onClick={this.handlePopup}>点击弹框</button>
        <hr></hr>
        <h2>规则弹框demo</h2>
        <button onClick={this.handleRules}>规则弹框</button>

        <PopupBox>
          <div style={showDemo ? { dispaly: "block" } : { display: "none" }}>
            <p styleName="popup-top">good</p>
            <p styleName="popup-title">title</p>
            <p>subTitle</p>
            <button onClick={this.handleOK}>ok</button>
            <button styleName="popup-bottom" onClick={this.handleOK}>
              close
            </button>
          </div>
          <div
            style={showRuelsPopup ? { dispaly: "block" } : { display: "none" }}
          >
            <RulesPopup />
          </div>
        </PopupBox>
      </div>
    );
  }
}

const PlaygroundCSS = CSSModules(Playground, styles, { allowMultiple: true });

const mapStateToProps = state => ({
  popupInfo: state.popup
});
const mapDispatchToProps = dispatch => ({
  closePopup: () => dispatch(closePopup()),
  addToast: newToast => dispatch(addToast(newToast)),
  showPopup: popupInfo => dispatch(showPopup(popupInfo))
});

export default connect(
  mapStateToProps,
  mapDispatchToProps
)(PlaygroundCSS);
