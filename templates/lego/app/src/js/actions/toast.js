import { ADD_TOAST, REMOVE_TOAST } from "./actionTypes";

export const addToast = newToast => ({
  type: ADD_TOAST,
  newToast
});

export const removeToast = () => ({
  type: REMOVE_TOAST
});
