import env from "./CheckENV";
const testENV = location.host.split("-")[0];
const isUat = window.location.host.split(".")[0];
const isOneqianbao =
  location.host === "localhost:3000"
    ? true
    : location.host.split(".").indexOf("1qianbao") !== -1;
const yqbTest = "mobile.stg.yqb";
const oneqianbaoTest = "mobile.stg.1qianbao";
const mtp = {
  mock: [
    // "http://test-mock.stg.yqb.com/financingScene19520/api",
    "http://test-mock.stg.yqb.com/api/5d21da7e3278b83f5cb48fb7",
    "https://d.1qianbao.com"
    // "http://172.20.1.187:7300/mock/5c3bf6f6a361b05e3022c8c3/felicityOTP"
  ],
  // mock: [`${getTestDomain(2)}`, "https://test2-d2.stg.1qianbao.com"],
  test2: [`${getTestDomain(2)}`, "https://test2-d2.stg.1qianbao.com"],
  test3: [`${getTestDomain(3)}`, "https://test3-d2.stg.1qianbao.com"],
  test5: [`${getTestDomain(5)}`, "https://test5-d2.stg.1qianbao.com"],
  teststable: [
    `${getTestDomain("stable")}`,
    "https://teststable-d2.stg.1qianbao.com"
  ],
  uat: ["https://mobile-uat.1qianbao.com", "http://d-uat.1qianbao.com"],
  pro: [
    `https://mobile.${isOneqianbao ? "1qianbao" : "yqb"}.com`,
    "https://d.1qianbao.com"
  ]
};

function handleMTPURLmobile() {
  const testCB = () => (isUat === "d-uat" ? mtp["uat"][0] : mtp[testENV][0]);
  const proCB = () => mtp["pro"][0];
  const mockCB = () => {
    window.antiCheat = () => 1;
    if (!window.YiQianBao) {
      window.YiQianBao = { mock: 1 };
    }
    return mtp["mock"][0];
  };
  return env({ testCB, proCB, mockCB });
}
function handleMTPURLd2() {
  const testCB = () => (isUat === "d-uat" ? mtp["uat"][1] : mtp[testENV][1]);
  const proCB = () => mtp["pro"][1];
  const mockCB = () => mtp["mock"][1];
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
