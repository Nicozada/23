let ySol;
let yLua;
let mostrandoLua = false;
let tempo = 0;
let peixe;
let xPeixe1;
let xPeixe2;
let barcoX = 0;
let slider;
let imgBarco;

function preload() {
  peixe = loadImage("imagens,gabriel/peixinho.png");
  imgBarco = loadImage("imagens,gabriel/barco2.png");
}

function setup() {

  createCanvas(windowWidth, 810);
  slider = createSlider(1, 20, 10);
  slider.position(20, 20);
  ySol = height + 100;
  yLua = height + 100;
  xPeixe1 = -150;  //peixinho1
  xPeixe2 = width; //peixinho2

}

function draw() {

//céu
  let r;
let g;
let b;

if (!mostrandoLua) {

  r = map(ySol, height + 100, -100, 20, 135);
  g = map(ySol, height + 100, -100, 20, 206);
  b = map(ySol, height + 100, -100, 80, 235);

} else {

  r = 15;
  g = 20;
  b = 50;
}
  background(r, g, b);

//sol
  // SOL
if (!mostrandoLua) {

  fill(255, 255, 0);
  noStroke();
  circle(width / 2, ySol, 100);

  ySol -= 1.5;

  if (ySol < -100) {
    mostrandoLua = true;
    yLua = height + 100;
  }
}

//lua
else {

  fill(230);
  noStroke();
  circle(width / 2, yLua, 80);

  yLua -= 1.5;

  if (yLua < -100) {
    mostrandoLua = false;
    ySol = height + 100;
  }
}

//mar
  fill(0, 100, 200);
  rect(0, height * 0.7, width, height * 0.3);

 
   //peixinho1

  image(peixe, xPeixe1,height * 0.73,120,80);

  xPeixe1 += 2;

  if (xPeixe1 > width + 120) {
    xPeixe1 = -120;
  }

  //peixinho2
  push();

  translate(xPeixe2 + 120, height * 0.82);

  scale(-1, 1);

  image(peixe, 0,0,120,80);

  pop();

  xPeixe2 -= 2;

  if (xPeixe2 < -120) {
    xPeixe2 = width + 120;
  }
 
  let valor = slider.value();  
 
//ondas
  stroke(255);
  strokeWeight(2);

  for (let x = 0; x < width; x += 10) {

    let y1 =
      height * 0.75 +
      valor * sin(x * 0.02 + tempo);
    let y2 =
      height * 0.75 +
      valor * sin((x + 10) * 0.02 + tempo);
    line(x, y1, x + 10, y2);
  }
 
  for (let x = 0; x < width; x += 10) {

  let y1 =
    height * 0.80 +
    valor * sin(x * 0.02 + tempo);

  let y2 =
    height * 0.80 +
    valor * sin((x + 10) * 0.02 + tempo);

  line(x, y1, x + 10, y2);
}

for (let x = 0; x < width; x += 10) {

  let y1 =
    height * 0.85 +
    valor * sin(x * 0.02 + tempo);

  let y2 =
    height * 0.85 +
    valor * sin((x + 10) * 0.02 + tempo);

  line(x, y1, x + 10, y2);
}

for (let x = 0; x < width; x += 10) {

  let y1 =
    height * 0.90 +
    valor * sin(x * 0.02 + tempo);

  let y2 =
    height * 0.90 +
    valor * sin((x + 10) * 0.02 + tempo);

  line(x, y1, x + 10, y2);
}

  tempo += valor * 0.005;
 
  //barco
  image(imgBarco, barcoX, 350, 200, 250);
 
  barcoX += 1;

if (barcoX > width + 10) {
  barcoX = -290;
}

if (barcoX < 0) {
  direcao = 1;
}


}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}

