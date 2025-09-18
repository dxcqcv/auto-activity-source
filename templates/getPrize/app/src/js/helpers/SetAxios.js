import Axios from "axios";
import axiosGlobalConfig from "../config/axiosGlobalConfig";

Object.assign(Axios.defaults, axiosGlobalConfig);

export default Axios;
