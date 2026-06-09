let peixes = [];
let imagensPeixes = [];

let estrelas = [];
let bolhas = [];

let imgKraken;
let imgBau;
let imgBarco;

function preload() {

  imagensPeixes.push(loadImage("imagens,gabriel/peixe1.png"));
  imagensPeixes.push(loadImage("imagens,gabriel/peixe2.png"));
  imagensPeixes.push(loadImage("imagens,gabriel/peixe3.png"));
  imagensPeixes.push(loadImage("imagens,gabriel/peixe4.png"));
  imagensPeixes.push(loadImage("imagens,gabriel/peixe5.png"));
  imagensPeixes.push(loadImage("imagens,gabriel/peixe6.png"));
  imagensPeixes.push(loadImage("imagens,gabriel/peixe7.png"));
  imgKraken = loadImage("imagens,gabriel/kraken.png");
  imgBau = loadImage("imagens,gabriel/bau.png");
  imgBarco = loadImage("imagens,gabriel/barco.png");
}




function setup() {

  createCanvas(windowWidth, windowHeight);

//estrelas
  for (let i = 0; i < 120; i++) {

    estrelas.push({ 
      x: random(width), 
      y: random(height / 2),
      
      tamanho: random(2, 5)
    });

  }

//bolhas
  for (let i = 0; i < 40; i++) {

    bolhas.push({
      x: random(width),
      y: random(height / 2, height),
     
      tamanho: random(5, 15)
    });

  }

//posição de todos animais
  peixes.push({img: imagensPeixes[0], x: width*0.05, y: height*0.65, fase:0});
  
  peixes.push({img: imagensPeixes[1], x: width*0.18, y: height*0.78, fase:40});
  
  peixes.push({img: imagensPeixes[2], x: width*0.31, y: height*0.60, fase:80});
  
  peixes.push({img: imagensPeixes[3], x: width*0.44, y: height*0.59, fase:120});
  
  peixes.push({img: imagensPeixes[4], x: width*0.57, y: height*0.66, fase:160});
  
  peixes.push({img: imagensPeixes[5], x: width*0.70, y: height*0.49, fase:200});
  
  peixes.push({img: imagensPeixes[6], x: width*0.73, y: height*0.70, fase:240});

}

function draw() {

//ceu
  background(10, 15, 40);

//estrelas
  fill(255);
  noStroke();

  for (let e of estrelas) {

    circle(e.x, e.y, e.tamanho);

  }

//lua
  fill(240);

  circle(width - 150, 120,100);

//oceano
  fill(0, 70, 170);

  rect(0, height / 2,width,height / 2);

//superfície
  stroke(255);
  strokeWeight(2);

  for (let x = 0; x < width; x += 10) {

    let y1 = height / 2 + 10 * sin(frameCount * 0.03 + x * 0.02);
    let y2 = height / 2 +10 * sin(frameCount * 0.03 + (x + 10) * 0.02);
    line(x, y1, x + 10, y2);
  }

//barco
  image(imgBarco, width / 2 - 150, height / 2 - 150, 300, 220);

  //kraken
  image(imgKraken, width / 2 - 250, height - 450, 500, 450);

  
//areia
  noStroke();

  fill(194, 178, 128);

  rect(0, height - 80,width,80);

//bau
  image(imgBau, width / 2 - 80, height - 170, 160, 120);

//bolhas
  fill(255, 255, 255, 150);

  for (let b of bolhas) {
    circle( b.x, b.y, b.tamanho);

    b.y -= 1;

    if (b.y < height / 2) {

      b.y = height;
      b.x = random(width);
    }
  }

//tubarões
  for (let p of peixes) {

    let flutuar =
      sin(frameCount * 0.03 + p.fase) * 10;
      image(p.img, p.x, p.y + flutuar, 180, 120);
  }
  // Botão
  fill(120,210,255);
  strokeWeight(1);
  stroke(0);
  rect(8, 0, 139, 30, 5);
  
  fill(0);
  text("VOLTE PARA O INICIO", 10, 20);
}

function windowResized() {

  resizeCanvas(
    windowWidth,
    windowHeight
  );
}

function mouseClicked(){
  if (mouseX > 8 && mouseX < 137 && mouseY > 0 && mouseY < 30){
    window.location.href = '../nicolas/index.html'; 
  }
}