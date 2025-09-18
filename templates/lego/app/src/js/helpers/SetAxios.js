import Axios from "axios";
import axiosGlobalConfig from "../config/axiosGlobalConfig";
import env from "./CheckENV";
import SetLoginCookies from "./SetLoginCookies";

// Add a response interceptor
Axios.interceptors.response.use(
  function(response) {
    return new Promise((resolve, reject) => {
      const { data } = response;
      const { resultCode } = data;

      if (
        // resultCode === "1024"
        resultCode === "1024" &&
        !!window.YiQianBao &&
        !!window.YiQianBao.UniversalJSFunction
      ) {
        SetLoginCookies()
          .then(() => {
            Axios(response.config).then(data => {
              resolve(data);
            });
          })
          .catch(reason => {
            reject(reason);
          });
      } else {
        resolve(response);
      }
    });
  },
  function(error) {
    // Do something with response error
    return Promise.reject(error);
  }
);

const testCB = isStable => {
  if (isStable === "teststable") {
    Object.assign(Axios.defaults, axiosGlobalConfig, {
      headers: {
        common: {
          groupid: "1000711"
        }
      }
    });
  } else {
    Object.assign(Axios.defaults, axiosGlobalConfig);
  }
};
const proCB = () => Object.assign(Axios.defaults, axiosGlobalConfig);
const mockCB = () =>
  Object.assign(Axios.defaults, axiosGlobalConfig, {
    withCredentials: false
  });

env({ testCB, proCB, mockCB });

export default Axios;
