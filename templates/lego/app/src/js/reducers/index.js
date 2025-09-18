import { combineReducers } from "redux";
// import demoData from "./demoData";
import popup from "./popup";
import toast from "./toast";

export default combineReducers({
  popup,
  toast
});
