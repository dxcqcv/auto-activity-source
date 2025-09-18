import React, { Component } from "react";
import { connect } from "react-redux";
import CSSModules from "react-css-modules";
import styles from "./popupBox.styl";
import { closePopup } from "../../actions/popup";
import ConvertPicPath from "../../helpers/ConvertPicPath";
import { withRouter } from "react-router-dom";
// import { Helmet } from "react-helmet";
// import BindWLT from "../../helpers/BindWLT";
// import SetLoginCookies from "../../helpers/SetLoginCookies";
import { TransitionGroup, CSSTransition } from "react-transition-group";
import routeCodes from "../../config/routeCodes";

import HandleLinks from "../../helpers/HandleLinks";

class PopupBox extends Component {
  top = 0;

  handleClose = () => {
    // smoothScroll(0, this.top)
    this.props.closePopup();
  };

  handleTouchMove = e => {
    e.preventDefault();
    e.stopPropagation();
  };

  render() {
    let wrapCss;
    const {
      popupInfo: { isShow, isAnimate }
    } = this.props;

    // if (isShow) {
    //   this.top = window.scrollY;
    // }

    wrapCss = isAnimate ? "popup-wrap" : "popup-wrap popup-wrap-center";

    let transitionOptions = isAnimate
      ? {
          in: isShow,
          classNames: "popup",
          timeout: { enter: 500, exit: 500 }
        }
      : {
          timeout: 0
        };

    return (
      <div
        styleName="mask"
        style={isShow ? { display: "block" } : { display: "none" }}
        onTouchMove={this.handleTouchMove}
      >
        {/* <Helmet
          bodyAttributes={{
            style: `position: fixed; top: -${this.top}px`
          }}
        /> */}
        <CSSTransition {...transitionOptions}>
          <div styleName={wrapCss}>
            <div styleName="popup-inner">{this.props.children}</div>
          </div>
        </CSSTransition>
      </div>
    );
  }
}

const mapStateToProps = state => ({
  popupInfo: state.popup
});

const mapDispatchToProps = dispatch => ({
  closePopup: () => dispatch(closePopup())
});

const PopupCSS = CSSModules(PopupBox, styles, { allowMultiple: true });

// const PopupCSSWithRouter = withRouter(PopupCSS);

export default connect(
  mapStateToProps,
  mapDispatchToProps
)(PopupCSS );
// )(PopupCSSWithRouter);

function smoothScroll(h, end) {
  let i = h || 0;
  if (i < end) {
    setTimeout(() => {
      window.scrollTo(0, i);
      smoothScroll(i + 50, end);
    }, 0);
  }
}
