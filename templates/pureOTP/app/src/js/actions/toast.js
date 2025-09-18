import { ADD_TOAST, REMOVE_TOAST } from "./actionTypes";
//import Axios from "../helpers/SetAxios";
// const getStatus = status => ({
//   type: GET_STATUS,
//   status
// });

export const addToast = newToast => ({
  type: ADD_TOAST,
  newToast
});

export const removeToast = () => ({
  type: REMOVE_TOAST
});

// export default function loadDemoStatus() {
//   return async dispatch => {
//     try {
//       const status = "GREAT"; // or await Axios.post(url)
//       dispatch(getStatus(status));
//     } catch (error) {
//       //dispatch(fn(arg))
//     }
//   };
// }
