
export default function preloadImage(url) {
  return new Promise((res, rej) => {
    const img = new Image();
    img.src = url;
    img.onload = () => res();
    img.onerror = err => rej(err);
  });
}
