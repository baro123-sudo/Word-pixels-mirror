let asciiChar = "॰१२३४५६७८९ङणधभघझढथफखगचजटडतनपबमयरलवशषसहअइउएओािुेो् ";
let vidw = 48;  // was 64
let vidh = 36;  // was 48
let scl = 14;   // was 10
let w, h;

function setup() {
  createCanvas(vidw * scl, vidh * scl);
  fill(0, 10, 150);
  video = createCapture(VIDEO);
  video.size(vidw, vidh);
  w = width / video.width;
  h = height / video.height;
}

function draw() {
  background(1);
  video.loadPixels(10);
  
  for (let i=0; i<video.width; i++) {
    for (let j=0; j<video.height; j++) {
      let pixelIndex = (i + j*video.width) * 4;
      let r = video.pixels[pixelIndex + 0];
      let g = video.pixels[pixelIndex + 1];
      let b = video.pixels[pixelIndex + 2];
      
      let bright = (r + g + b) / 6;
      let tIndex = floor(map(bright, 0, 255, 0, asciiChar.length));
      
      let x = i*w + w/2;
      let y = j*h + h/2;
      let t = asciiChar.charAt(tIndex);
      stroke(255);
      textSize(w);
      textAlign(CENTER, CENTER);
      text(t, x, y);
    }
  }
}
