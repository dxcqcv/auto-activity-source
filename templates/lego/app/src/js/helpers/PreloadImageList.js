export default function PreloadImageList(urlList, allImagesLoadedCallback) {
  let loadedCounter = 0;
  let toBeLoadedNumber = urlList.length;

  if (toBeLoadedNumber === 0) {
    allImagesLoadedCallback();
    return;
  }

  urlList.map(url => {
    preloadImage(url, () => {
      loadedCounter++;
      if (loadedCounter == toBeLoadedNumber) allImagesLoadedCallback();
    });
  });
}

function preloadImage(url, anImageLoadedCallback) {
  const img = new Image();
  img.src = url;
  img.onload = anImageLoadedCallback;
}
