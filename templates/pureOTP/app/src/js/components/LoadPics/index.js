import React, { Component } from "react";
import ConvertPicPath from "../../helpers/ConvertPicPath";
const LoadPics = ({ path, css }) =>
  /\.(jpe?g|png|gif|svg)$/.test(path) && (
    // <img src={require(`../../../img/${path}`)} alt="pureOTP" />
    <img src={ConvertPicPath(path)} className={css} alt="pureOTP" />
  );

export default LoadPics;
