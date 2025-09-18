import Vue from 'vue'
import Vuex from 'vuex'
import * as actions from './actions'
import * as getters from './getters'
import loginAndOut from './modules/loginAndOut'
import snackbar from './modules/snackbar'
import currentProject from './modules/currentProject'
import updateSubstituteData from './modules/updateSubstituteData'
import changeResultStatus from './modules/changeResultStatus'

Vue.use(Vuex)

export default new Vuex.Store({
  actions,
  getters,
  modules: {
    loginAndOut,
    snackbar,
    currentProject,
    updateSubstituteData,
    changeResultStatus
  }
})
