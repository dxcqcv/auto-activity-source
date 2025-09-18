import env from "./CheckENV";
export default function handleWebCollection({ customizeEvent }) {
  const testCB = () => {
    var params = new HashMap();
    Agent.customizeEvent(customizeEvent, params, "");
  };
  const proCB = () => {
    testCB();
  };
  const mockCB = () => {};
  env({ testCB, proCB, mockCB });
}
