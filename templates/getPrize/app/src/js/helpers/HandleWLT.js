export default function HandleWLT() {
  window.successWLT = () => {
    window.location.reload(true);
  };
  window.failWLT = () => {};
  window.YiQianBao.UniversalJSFunction(
    "bindWLT",
    "window.successWLT()",
    "window.failWLT()"
  );
}
