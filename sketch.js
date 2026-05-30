let asciiChar = "॰१२३४५६७८९ङणधभघझढथफखगचजटडतनपबमयरलवशषसहअइउएओािुेो् ";
let video;
let vidw, vidh;
let scl = 10;
let w, h;

function setup() {
  vidw = floor(windowWidth / scl);
  vidh = floor(windowHeight / scl);

  createCanvas(windowWidth, windowHeight);
  fill(0, 10, 150);
  video = createCapture(VIDEO);
  video.size(vidw, vidh);
  video.hide();
  w = width / vidw;
  h = height / vidh;
}

function draw() {
  background(1);
  video.loadPixels();

  for (let i = 0; i < vidw; i++) {
    for (let j = 0; j < vidh; j++) {
      let pixelIndex = (i + j * vidw) * 4;
      let r = video.pixels[pixelIndex + 0];
      let g = video.pixels[pixelIndex + 1];
      let b = video.pixels[pixelIndex + 2];

      let bright = (r + g + b) / 6;
      let tIndex = floor(map(bright, 0, 255, 0, asciiChar.length));

      let x = i * w + w / 2;
      let y = j * h + h / 2;
      stroke(255);
      textSize(w);
      textAlign(CENTER, CENTER);
      text(asciiChar.charAt(tIndex), x, y);
    }
  }
}

function windowResized() {
  vidw = floor(windowWidth / scl);
  vidh = floor(windowHeight / scl);
  resizeCanvas(windowWidth, windowHeight);
  video.size(vidw, vidh);
  w = width / vidw;
  h = height / vidh;
}
