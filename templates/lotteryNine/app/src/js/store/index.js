import Vue from "vue";
import Vuex from "vuex";
import callMask from "./modules/callMask";

Vue.use(Vuex);

export default new Vuex.Store({
  modules: {
    callMask,
  }
});
