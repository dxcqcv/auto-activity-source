import { ADD_TOAST, REMOVE_TOAST } from "../actions/actionTypes";
const toast = (
  state = {
    toastList: []
  },
  action
) => {
  switch (action.type) {
    case ADD_TOAST:
      return Object.assign({}, state, {
        toastList: [...state.toastList, action.newToast]
      });
    case REMOVE_TOAST:
      return Object.assign({}, state, {
        toastList: state.toastList.slice(1)
      });
    default:
      return state;
  }
};
export default toast;
