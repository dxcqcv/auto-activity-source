import env from "./CheckENV";
export default function addEruda() {
  // console in mobile
  const testCB = () => {
    var src = "//cdn.jsdelivr.net/npm/eruda";
    const script = document.createElement("script");
    document.body.appendChild(script);
    script.onerror = err => console.log(err);
    script.onload = () => eruda.init();
    script.src = src;
  };
  const proCB = () => "";
  const mockCB = () => "";
  env({ testCB, proCB, mockCB });
}
