export default function bindWLT(failCB) {
  window.successWLT = function() {
    window.location.reload(true);
  };
  window.failWLT = () => {
    failCB()
    // if (this.isDown === true) this.isDown = false;
  };

  window.YiQianBao.UniversalJSFunction(
    "bindWLT",
    "window.successWLT()",
    "window.failWLT()"
  );
}

