export default function EndLoading() {
  // close loding after js done
  const preloading = document.getElementById("preloading");
  const appEl = document.getElementById("root");
  preloading.style.display = "none";
  appEl.style.display = "block";
}
