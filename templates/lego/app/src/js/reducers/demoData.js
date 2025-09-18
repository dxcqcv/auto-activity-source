import {
  GET_STATUS
} from "../actions/actionTypes";
const demoData = (
	state = {
		status: ""
	},
	action
) => {
	switch(action.type) {
		case GET_STATUS:
			return Object.assign({}, state, {status: action.status})
		default:
			return state
	}
}
export default demoData 