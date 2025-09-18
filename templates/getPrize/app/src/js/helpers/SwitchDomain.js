import env from "./CheckENV";
const testENV = location.host.split("-")[0];
const isOneqianbao =
  location.host === "localhost:3000"
    ? true
    : location.host.split(".").indexOf("1qianbao") !== -1;
const yqbTest = "mobile.stg.yqb";
const oneqianbaoTest = "mobile.stg.1qianbao";
const mockApi = "5c0dd689a361b05e30224505/getPrize";
const mtp = {
  mock: [
    `http://172.20.1.187:7300/mock/${mockApi}`,
    `http://172.20.1.187:7300/mock/${mockApi}`
  ],
  // mock: [`${getTestDomain(2)}`, "https://test2-d2.stg.1qianbao.com"],
  test2: [`${getTestDomain(2)}`, "https://test2-d2.stg.1qianbao.com"],
  test3: [`${getTestDomain(3)}`, "https://test3-d2.stg.1qianbao.com"],
  test5: [`${getTestDomain(5)}`, "https://test5-d2.stg.1qianbao.com"],
  teststable: [
    `${getTestDomain("stable")}`,
    "https://teststable-d2.stg.1qianbao.com"
  ],
  pro: [
    `https://mobile.${isOneqianbao ? "1qianbao" : "yqb"}.com`,
    "https://d.1qianbao.com"
  ]
};

function handleMTPURLmobile() {
  const testCB = () => mtp[testENV][0];
  const proCB = () => mtp["pro"][0];
  const mockCB = () => {
    window.antiCheat = () => 1;
    window.YiQianBao = { mock: 1 };
    return mtp["mock"][0];
  };
  return env({ testCB, proCB, mockCB });
}
function handleMTPURLd2() {
  const testCB = () => mtp[testENV][1];
  const proCB = () => mtp["pro"][1];
  const mockCB = () => mtp["mock"][0];
  return env({ testCB, proCB, mockCB });
}

const Domain = {
  MTPURLmobile: handleMTPURLmobile(),
  MTPURLd2: handleMTPURLd2(),
  isOneqianbao
};

// check host then use 1qianbao or yqb
function getTestDomain(env) {
  return `https://test${env}-${isOneqianbao ? oneqianbaoTest : yqbTest}.com`;
}

export default Domain;
