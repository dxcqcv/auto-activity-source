import env from "./CheckENV";

const testENV =
  location.origin === "file://"
    ? sessionStorage.getItem("pluginEnv")
    : location.host.split("-")[0];
const mtp = {
  mock: ["https://test2-d2.stg.1qianbao.com"],
  test2: ["https://test2-d2.stg.1qianbao.com"],
  test3: ["https://test3-d2.stg.1qianbao.com"],
  test5: ["https://test5-d2.stg.1qianbao.com"],
  teststable: ["https://teststable-d2.stg.1qianbao.com"],
  pro: ["https://p1.yqbimg.net"]
};

function handleStaticURL() {
  const testCB = () => mtp[testENV][0];
  const proCB = () => mtp["pro"][0];
  const mockCB = () => {
    window.YiQianBao = { mock: 1 };
    return mtp["mock"][0];
  };
  return env({ testCB, proCB, mockCB });
}

const StaticResources = {
  Domain: handleStaticURL()
};

export default StaticResources;
