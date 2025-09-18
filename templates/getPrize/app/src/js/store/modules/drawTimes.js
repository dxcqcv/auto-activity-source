import * as types from "../mutation-types";

// initial state
const state = {
  drawTimes: -9
};

// getters
const getters = {
  drawTimes: state => state.drawTimes
};

// actions
const actions = {
  updateDrawTimes({ commit }, { drawTimes }) {
    console.log('in store actions')
    console.log(drawTimes )
    commit(types.UPDATE_DRAW_TIMES, { drawTimes });
  }
};

// mutations
const mutations = {
  [types.UPDATE_DRAW_TIMES](state, { drawTimes }) {
    state.drawTimes = drawTimes;
  }
};

export default {
  state,
  getters,
  actions,
  mutations
};
