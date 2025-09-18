import "../css/index.styl";

import addEruda from "./helpers/AddEruda";
addEruda();
import * as React from "react";
import * as ReactDOM from "react-dom";
import { Provider } from "react-redux";
// import { BrowserRouter as Router } from "react-router-dom";
import { HashRouter as Router } from "react-router-dom";
import { applyMiddleware, createStore } from "redux";
import thunk from "redux-thunk";
import App from "./components/Containers";
import rootReducer from "./reducers";

const store = createStore(rootReducer, applyMiddleware(thunk));
ReactDOM.render(
  <Provider store={store}>
    <Router>
      <App />
    </Router>
  </Provider>,
  document.getElementById("root") as HTMLElement
);

// async function getComponent() {
//   const {
//     default: addEruda
//   } = await import(/*webpackChunkName: "addEruda"*/ "./helpers/AddEruda");
//   addEruda();
// }

// const el = document.createElement("button");
// el.id = "addEruda";
// el.textContent = "Add Eruda";
// document.body.appendChild(el);
// const btn: HTMLElement | null = document.querySelector("#addEruda");
// if (!!btn) {
//   btn.addEventListener("click", getComponent);
// }
