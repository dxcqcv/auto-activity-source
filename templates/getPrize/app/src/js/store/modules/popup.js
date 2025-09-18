import * as types from "../mutation-types";

// initial state
const state = {
  needStripe: false,
  isShowedPopup: false,
  popupTitle: "",
  popupTitleColor: "",
  popupContent: "",
  popupContentColor: "",
  popupBtnWords: "",
  popupBtnLinks: "",
  popupBtnWordsColor: "",
  popupBtnBgColor: "",
  needCloseBtn: true
};

// getters
const getters = {
  needStripe: state => state.needStripe,
  isShowedPopup: state => state.isShowedPopup,
  popupTitle: state => state.popupTitle,
  popupContent: state => state.popupContent,
  popupContentColor: state => state.popupContentColor,
  popupTitleColor: state => state.popupTitleColor,
  popupBtnWords: state => state.popupBtnWords,
  popupBtnLinks: state => state.popupBtnLinks,
  popupBtnWordsColor: state => state.popupBtnWordsColor,
  popupBtnBgColor: state => state.popupBtnBgColor,
  needCloseBtn: state =>  state.needCloseBtn
};

// actions
const actions = {
  showPopup({ commit }, obj) {
    commit(types.SHOW_POPUP, obj);
  },
  closePopup({ commit }, { isShowedPopup }) {
    commit(types.CLOSE_POPUP, { isShowedPopup });
  }
};

// mutations
const mutations = {
  [types.SHOW_POPUP](
    state,
    {
      needStripe,
      isShowedPopup,
      popupTitle,
      popupContent,
      popupContentColor,
      popupTitleColor,
      popupBtnWords,
      popupBtnLinks,
      popupBtnWordsColor,
      popupBtnBgColor,
      needCloseBtn = true
    }
  ) {
    state.needStripe = needStripe;
    state.isShowedPopup = isShowedPopup;
    state.popupTitle = popupTitle;
    state.popupTitleColor = popupTitleColor;
    state.popupContent = popupContent;
    state.popupContentColor = popupContentColor;
    state.popupBtnWords = popupBtnWords;
    state.popupBtnLinks = popupBtnLinks;
    state.popupBtnWordsColor = popupBtnWordsColor;
    state.popupBtnBgColor = popupBtnBgColor;
    state.needCloseBtn = needCloseBtn
  },
  [types.CLOSE_POPUP](state, { isShowedPopup }) {
    state.isShowedPopup = isShowedPopup;
  }
};

export default {
  state,
  getters,
  actions,
  mutations
};
