let bolhas = [];
let aguaviva = [];
let corais = [];
//peixes
let peixeX = 0;
let predadorX = -150;
let pirarucuX = 500;
let peixegatoX = 400;
let espadaX = 10;
let atumX = 100;
let tubaraoX = -130;
let amarelinhoX = 90;

//imagens
let imgPeixe;
let imgPredador;
let imgCoral;
let imgPirarucu;
let imgPeixegato;
let imgEspada;
let imgAtum;
let imgTubarao;
let imgAmarelinho;
let imgAguaviva;


function preload() {
  imgPeixe = loadImage("imagens,gabriel/peixe.png");
  imgPredador = loadImage("imagens,gabriel/predador.png");
  imgCoral = loadImage("imagens,gabriel/coral.png");
  imgPirarucu = loadImage("imagens,gabriel/pirarucu.png");
  imgPeixegato = loadImage("imagens,gabriel/peixegato.png");
  imgEspada = loadImage("imagens,gabriel/espada.png");
  imgAtum = loadImage("imagens,gabriel/atum.png");
  imgTubarao = loadImage("imagens,gabriel/tubarao.png");
  imgAmarelinho = loadImage("imagens,gabriel/peixeamarelo.png");
  imgAguaviva = loadImage("imagens,gabriel/aguaviva.png");
}

function setup() {
  createCanvas(windowWidth, windowHeight);
//cria aguas vivas
  for (let i = 0; i < 5; i++) {
    aguaviva.push({
      x: random(width),
      y: random(height)
    });
  }
  
//corais
  for (let i = 0; i < 8; i++) {
  corais.push({
    x: random(width),
    tamanho: random(60, 140)
  });
}
  
// Cria bolhas
for (let i = 0; i < 30; i++) {
  bolhas.push({
    x: random(width),
    y: random(height),
    tamanho: random(5, 15)
  });
}
}

function draw() {
  //fundo do mar
  background(0, 100, 200);
  
  //areia
  noStroke();
  fill(194, 178, 128);
  rect(0, height - 100, width, 100);
  
  //corais espalhados
  for (let c of corais) {
    
    image(imgCoral, c.x, height - c.tamanho, c.tamanho, c.tamanho);
    
  }
  
  //bolhas
  fill(200, 220, 255, 150);
  stroke(255);
  
  for (let b of bolhas) {
    ellipse(b.x, b.y, b.tamanho, b.tamanho);

    b.y -= 1;
    
    if (b.y < 0) {
      b.y = height;
      b.x = random(width);
    }
  }
  
  //aguas vivas
  
  for (let a of aguaviva) {
    
    image(imgAguaviva, a.x, a.y, 60, 60);
    
    a.y -= 0.5;
    
    if (a.y < -120) {
      a.y = height;
      a.x = random(width);
    }
  }
  
  
  //peixe
  image(imgPeixe, peixeX, height / 2, 55, 50);
  
  peixeX += 2;
  
  if (peixeX > width + 100) {
    peixeX = -100;
  }
  
  //predador
  image(imgPredador, predadorX, height / 2 + 80, 250, 220);
  
  predadorX += 3;
  
  if (predadorX > width + 150) {
    predadorX = -290;
  }
  
  //pirarucu
  image(imgPirarucu, pirarucuX, height / 2 - 125, 200, 230);
  
  pirarucuX+= 2;
  
  if (pirarucuX > width + 90) {
    pirarucuX = -260;
  }
  
  //peixe gato
  image(imgPeixegato, peixegatoX, height / 2 - 50, 200, 290);
  
  peixegatoX+= 3;
  
  if (peixegatoX > width + 100) {
    peixegatoX = -260;
  }
  
//atum 
image (imgAtum, atumX, height / 2 - 200, 275, 250);

atumX+= 7;

if (atumX > width + 100) {
  atumX = -290;
}

//espada
image (imgEspada, espadaX, height / 2 - 320, 385, 350);

espadaX+= 6;

if(espadaX > width + 80) {
  espadaX = -290;
}

//tubarão
image (imgTubarao, tubaraoX, height / 2 - 500, 400, 400);

tubaraoX+=1;

if (tubaraoX > width + 250) {
  tubaraoX = -390;
}

//Peixe Amarelo
image (imgAmarelinho, amarelinhoX, height / 2 -10, 160, 170);

amarelinhoX+= 3;

if (amarelinhoX > width + 100) {
  amarelinhoX = -290;
}

// Botão
fill(120,210,255);
strokeWeight(1);
stroke(0);
rect(8, 0, 129, 30, 5);

fill(0);
text("VOLTE PARA O INICIO", 10, 20);
}  

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}  




function mouseClicked(){
  if (mouseX > 8 && mouseX < 137 && mouseY > 0 && mouseY < 30){
    window.location.href = '../nicolas/index.html'; 
  }
}