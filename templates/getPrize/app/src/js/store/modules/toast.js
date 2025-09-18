import * as types from "../mutation-types";

// initial state
const state = {
  toastList: []
};

// getters
const getters = {
  toastList: state => state.toastList
};

// actions
const actions = {
  addToast({ commit }, { toast }) {
    commit(types.ADD_TOAST, { toast });
  },
  removeToast({ commit }) {
    commit(types.REMOVE_TOAST);
  }
};

// mutations
const mutations = {
  [types.ADD_TOAST](state, { toast }) {
    state.toastList = [...state.toastList, toast];
  },
  [types.REMOVE_TOAST](state) {
    state.toastList = state.toastList.slice(1);
  }
};

export default {
  state,
  getters,
  actions,
  mutations
};
