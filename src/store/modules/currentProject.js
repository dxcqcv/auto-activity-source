import * as types from '../mutation-types'

// initial state
const state = {
  currentPid: null,
  currentType: null,
  currentDBid: null
}

// getters
const getters = {
  currentDBid: state => state.currentDBid,
  currentPid: state => state.currentPid,
  currentType: state => state.currentType
}

// actions
const actions = {
  updateCurrentDBid ({commit, state}, {DBid}) {
    commit(types.UPDATE_CURRENT_DBID, {DBid})
  },
  updateCurrentPid ({commit, state}, {pid}) {
    commit(types.UPDATE_CURRENT_PID, {pid})
  },
  updateCurrentType ({commit, state}, {type}) {
    commit(types.UPDATE_CURRENT_TYPE, {type})
  }
}

// mutations
const mutations = {
  [types.UPDATE_CURRENT_DBID] (state, {DBid}) {
    state.currentDBid = DBid
  },
  [types.UPDATE_CURRENT_PID] (state, {pid}) {
    state.currentPid = pid
  },
  [types.UPDATE_CURRENT_TYPE] (state, {type}) {
    state.currentType = type
  },
  [types.INIT_PID] (state) {
      state.currentPid = sessionStorage.getItem('currentPid')
  },
  [types.INIT_TYPE] (state) {
      state.currentType = sessionStorage.getItem('currentType')
  }
}

export default {
  state,
  getters,
  actions,
  mutations
}