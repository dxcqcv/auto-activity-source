import Axios from "./SetAxios";
import Domain from "./SwitchDomain";
const CallAPI = ({ url, data }) => {
  return Axios.post(
    // `${Domain.MTPURLmobile}/mtp-web/h5/${url}.json`,
    `${Domain.MTPURLmobile}/${url}.json`,
    data
  );
};

export default CallAPI;
