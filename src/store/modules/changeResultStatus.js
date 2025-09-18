/**
 * Created by cyb on 2018/7/17.
 */

import * as types from '../mutation-types';

const state = {
  resultStatus: false
}

const getters = {
  resultStatus: (state) => state.resultStatus
}


const actions = {
  changeResultStatus(context, previewResult){
    context.commit(types.CHANGE_RESULT_STATUS, previewResult.resultStatus);
  }
}

const mutations = {
  [types.CHANGE_RESULT_STATUS](state, status){
    state.resultStatus = status;
  }
}

export default {
  state,
  getters,
  actions,
  mutations
}