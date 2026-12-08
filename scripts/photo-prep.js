// Run by sips (macOS): sips -Z 1200 -j scripts/photo-prep.js photo.jpg -o outdir
// Redraws each photo on a blank canvas, so EXIF (GPS, camera info) is left behind.
// Bakes in the phone's rotation, since the Orientation tag is dropped too.
const maxEdge = sips.longestEdge || 1200;
for (const img of sips.images) {
  const o = img.getProperty('Orientation') || 1;
  const fit = img.sizeToFitLongestEdge(Math.min(maxEdge, Math.max(img.size.width, img.size.height)));
  const swap = o >= 5;
  const W = swap ? fit.height : fit.width, H = swap ? fit.width : fit.height;
  const c = new Canvas(W, H);
  // EXIF orientation transforms
  const t = {1:[1,0,0,1,0,0],2:[-1,0,0,1,W,0],3:[-1,0,0,-1,W,H],4:[1,0,0,-1,0,H],
             5:[0,1,1,0,0,0],6:[0,1,-1,0,W,0],7:[0,-1,-1,0,W,H],8:[0,-1,1,0,0,H]}[o];
  c.setTransform(...t);
  c.drawImage(img, 0, 0, fit.width, fit.height);
  new Output(c, sips.outputPath + '/' + img.name.replace(/\.[^.]+$/, '') + '.jpg', 'public.jpeg').addToQueue();
}
