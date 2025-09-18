import { SHOW_POPUP, CLOSE_POPUP } from "../actions/actionTypes";

const popup = (
  state = {
    isShow: false,
    isAnimate: true
  },
  // action
  { type, popupInfo = state }
) => {
  // switch(action.type) {
  switch (type) {
    case SHOW_POPUP:
      return Object.assign({}, state, popupInfo, { isShow: true });
    case CLOSE_POPUP:
      return Object.assign({}, state, { isShow: false });
    default:
      return state;
  }
};

export default popup;
