import Vue from "vue";
import Vuex from "vuex";
import toast from "./modules/toast";
import drawTimes from "./modules/drawTimes";
import popup from "./modules/popup";

Vue.use(Vuex);

export default new Vuex.Store({
  modules: {
    toast,
    popup,
    drawTimes
  }
});
