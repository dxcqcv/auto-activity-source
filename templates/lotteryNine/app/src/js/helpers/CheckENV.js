export default function env({ testCB, proCB, mockCB }) {
  const firstWords = window.location.host.split("-")[0];
  switch (firstWords) {
    case "test2":
    case "test3":
    case "test5":
      return testCB();
      break;
    case "127.0.0.1:3000":
    case "192.168.2.5:3000":
    case "localhost:3000":
      return typeof mockCB === "function" ? mockCB() : "";
      break;
    default:
      return typeof proCB === "function" ? proCB() : "";
  }
}
