import React, { Component } from "react";
import styles from "./toast.styl";
import { connect } from "react-redux";
import CSSModules from "react-css-modules";
import { removeToast } from "../../actions/toast";

class Toast extends Component {
  constructor(porps) {
    super(porps);
    this.state = {
      isShow: false,
      toastWords: ""
    };
  }
  componentDidUpdate(prevProps) {
    const { toastList } = this.props;
    if (
      toastList.length !== prevProps.toastList.length &&
      toastList.length > 0
    ) {
      this.setState({ isShow: true, toastWords: toastList[0] });
      setTimeout(() => {
        this.props.removeToast();
        this.setState({ isShow: false });
      }, 2000);
    }
  }
  render() {
    const { toastWords, isShow } = this.state;
    return (
      <div
        styleName="toast"
        style={isShow ? { display: "block" } : { display: "none" }}
      >
        {toastWords}
      </div>
    );
  }
}

const mapStateToProps = state => ({
  toastList: state.toast.toastList
});

const mapDispatchToProps = dispatch => ({
  removeToast: () => dispatch(removeToast())
});

const ToastCSS = CSSModules(Toast, styles, { allowMultiple: true });

export default connect(
  mapStateToProps,
  mapDispatchToProps
)(ToastCSS);
