export default function SmoothScroll (h, end, ref){
  let i = h || 0;
  if (i < end) {
    setTimeout(() => {
      window.scrollTo(0, i);
      SmoothScroll(i + 10, end, ref);
    }, 1);
  } else {
    if( ref && end != ref.offsetTop) {
      SmoothScroll(end, ref.offsetTop , ref);
    }
  }
}
