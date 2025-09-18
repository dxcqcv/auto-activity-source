// import Demo from "../Demo"
import Loadable from "react-loadable";
import MyLoadingComponent from "../MyLoadingComponent";
import React, { Component } from "react";
import { Route, Switch, Redirect } from "react-router-dom";
import Axios from "../../helpers/SetAxios";
import EndLoading from "../../helpers/EndLoading";
import PreloadImageList from "../../helpers/PreloadImageList";
import GetImgSrcList from "../../helpers/GetImgSrcList";
import sourceUrl from "../../helpers/SourceUrl";
import routeCodes from "../../config/routeCodes";

import Toast from "../Toast";

// const AsyncDemo = Loadable({
//   loader: () => import("../Demo"),
//   loading: MyLoadingComponent
// });

const AsyncPlayground = Loadable({
  loader: () => import("../Playground"),
  loading: MyLoadingComponent
});

// const AsyncHappy = Loadable({
//   loader: () => import("../Happy"),
//   loading: MyLoadingComponent
// });

export default class App extends Component {
  componentDidMount() {
    EndLoading();
  }
  // async componentDidMount() {
  //   const { data: mainSource } = await Axios.get(sourceUrl);
  //   // preload all images
  //   PreloadImageList(GetImgSrcList(mainSource), EndLoading);
  // }
  render() {
    const reqImg = require.context(
      "../../../img",
      false,
      /\.(jpe?g|png|gif|svg)$/
    );
    const { HOME, SEARCH } = routeCodes;
    reqImg.keys().forEach(reqImg);
    return (
      <div>
        <Toast />
        <AsyncPlayground />
        {/* <Switch>
          <Route path={HOME} exact component={AsyncPlayground} />
          <Route path={SEARCH} component={AsyncHappy} />
          <Redirect to={HOME} />
        </Switch> */}
      </div>
    );
  }
}
