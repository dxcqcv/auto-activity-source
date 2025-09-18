import * as types from '../mutation-types'

// initial state
const state = {
  notifications: []
}

// getters
const getters = {
  notifications: state => state.notifications
}

// actions
const actions = {
  addNotification ({ commit }, {msg, context}) {
    commit(types.SNACK_ADD, {msg, context})
  },
  removeNotification ({ commit }) {
    commit(types.SNACK_REMOVE)
  }
}

// mutations
const mutations = {
  [types.SNACK_ADD] (state, {msg, context}) {
    state.notifications.push({text: msg, context})
  },
  [types.SNACK_REMOVE] (state) {
    state.notifications.shift()
  }
}

export default {
  state,
  getters,
  actions,
  mutations
}
