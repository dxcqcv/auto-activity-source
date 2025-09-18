import React, { Component } from "react";
import { Route, Switch } from "react-router-dom";
import Main from "../Main";
import Result from "../Result";
import Axios from "../../helpers/SetAxios";
import sourceUrl from "../../helpers/SourceUrl";
import EndLoading from "../../helpers/EndLoading";
import PreloadImageList from "../../helpers/PreloadImageList";
import GetImgSrcList from "../../helpers/GetImgSrcList";

export default class App extends Component {
  async componentDidMount() {
    const { data: mainSource } = await Axios.get(sourceUrl);
    // preload all images
    PreloadImageList(GetImgSrcList(mainSource), EndLoading);
  }
  render() {
    const reqImg = require.context(
      "../../../img",
      false,
      /\.(jpe?g|png|gif|svg)$/
    );
    reqImg.keys().forEach(reqImg);
    return (
      <Switch>
        <Route path="/" exact component={Main} />
        <Route path="/result" component={Result} />
      </Switch>
    );
  }
}
