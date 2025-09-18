import {
	GET_STATUS
} from "./actionTypes";
//import Axios from "../helpers/SetAxios";
const getStatus = status => ({
	type: GET_STATUS,
	status 
})
export default function loadDemoStatus() {
  return async dispatch => {
  	try {
  		const status = "GREAT"// or await Axios.post(url)
  		dispatch(getStatus(status))
  	} catch(error) {
  		//dispatch(fn(arg)) 
  	}
  }
} 