// export default async function PreloadImageList(
//   urlList,
//   allImagesLoadedCallback
// ) {
// let loadedCounter = 0;
// let toBeLoadedNumber = urlList.length;
// urlList.map(url => {
//   preloadImage(url, () => {
//     loadedCounter++;
//     if (loadedCounter == toBeLoadedNumber) allImagesLoadedCallback();
//   });
// });

//   return await Promise.all(urlList.map(preloadImage));
// }

export default function preloadImage(url) {
  return new Promise((res, rej) => {
    const img = new Image();
    img.src = url;
    img.onload = () => res();
    img.onerror = err => rej(err);
  });
}
