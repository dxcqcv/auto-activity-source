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
// document.querySelector("#addEruda").addEventListener("click", getComponent);

import addEruda from "./helpers/AddEruda";
addEruda();
import "../css/index.styl";
import Vue from "vue";
import App from "./App.vue";
import router from "./router";
import store from "./store";

new Vue({
  el: "#root",
  router,
  store,
  components: { App },
  template: "<App/>"
});
