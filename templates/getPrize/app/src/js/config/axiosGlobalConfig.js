import env from "../helpers/CheckENV";

let axiosGlobalConfig = {
  withCredentials: true,
  timeout: 5000
};

const testCB = () => {
  Object.assign(axiosGlobalConfig, {timeout: 185000});
}
env({ testCB });

export default axiosGlobalConfig;
