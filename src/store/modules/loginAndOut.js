import * as types from '../mutation-types'

// initial state
const state = {
  loginStatus: false
}

// getters
const getters = {
  loginStatus: state => state.loginStatus
}

// actions
const actions = {
  loginSuccess ({ commit, state }) {
    commit(types.LOGIN_SUCCESS)
  },
  logout ({ commit }) {
    commit(types.LOGOUT)
    sessionStorage.removeItem('login-token')
  }
}

// mutations
const mutations = {
  [types.LOGIN_SUCCESS] (state) {
    state.loginStatus = true
  },
  [types.LOGOUT] (state) {
    state.loginStatus = false
  },
  [types.INIT_LOGIN] (state) {
      state.loginStatus = sessionStorage.getItem('login-token') ? true : false
  }
}

export default {
  state,
  getters,
  actions,
  mutations
}
