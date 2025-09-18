export default function env({ testCB, proCB, mockCB }) {
  let firstWords =
    location.origin === "file://"
      ? sessionStorage.getItem("pluginEnv")
      : window.location.host.split("-")[0];

  const isUat = window.location.host.split(".")[0];
  if (isUat === "d-uat") firstWords = "uat";
  switch (firstWords) {
    case "test2":
    case "test3":
    case "test5":
    case "uat":
      return testCB();
    case "teststable":
      return testCB("teststable");
    case "":
    case "127.0.0.1:3000":
    case "172.20.12.94:3000":
    case "192.168.2.5:3000":
    case "localhost:3000":
      return typeof mockCB === "function" ? mockCB() : "";
    default:
      return typeof proCB === "function" ? proCB() : "";
  }
}
