import { SHOW_POPUP, CLOSE_POPUP } from "./actionTypes";

export const showPopup = popupInfo => ({
  type: SHOW_POPUP,
  popupInfo
});

export const closePopup = () => ({
  type: CLOSE_POPUP
});
