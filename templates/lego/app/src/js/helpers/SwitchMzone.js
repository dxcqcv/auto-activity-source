import env from "./CheckENV";
const testENV =
  location.origin === "file://"
    ? sessionStorage.getItem("pluginEnv")
    : location.host.split("-")[0];
const mzone = {
  mock: ["https://test2-mzone.stg.yqb.com/mzone-http"],
  test2: ["https://test2-mzone.stg.yqb.com/mzone-http"],
  test3: ["https://test3-mzone.stg.yqb.com/mzone-http"],
  test5: ["https://test5-mzone.stg.yqb.com/mzone-http"],
  teststable: ["https://teststable-mzone.stg.yqb.com/mzone-http"],
  pro: ["https://mzone.yqb.com/mzone-http"]
};

function handleMzoneURL() {
  const testCB = () => mzone[testENV][0];
  const proCB = () => mzone["pro"][0];
  const mockCB = () => {
    window.YiQianBao = { mock: 1 };
    return mzone["mock"][0];
  };
  return env({ testCB, proCB, mockCB });
}

const Mzone = {
  Domain: handleMzoneURL()
};

export default Mzone;
