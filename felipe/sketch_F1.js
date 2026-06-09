let fase = 0;
let velo = 0.04;
let turbo = false;
let fundo;

function preload(){
  
  fundo = loadImage('imagens,felipe/fundo_mar2.jpg');
  casco = loadImage('imagens,felipe/casco.png');
  }


// Vento (usada no turbilhão)
let chuva = [];
let numGotas = 100;

function setup() {
  createCanvas(400, 400);
  for (let i = 0; i < numGotas; i++) {
    chuva[i] = [];
    chuva[i][0] = random(width);
    chuva[i][1] = random(height);
    chuva[i][2] = random(1, 9); // profundidade
  }
}

function draw() {
  background(10, 82, 186);

  let amplitude = 28;
  let frequencia = 0.02;
  fase += velo;
  stroke(0, 180, 0);
  strokeWeight(1.5);

  // Alga da Esquerda
  for (let y = 150; y < 450; y++) {
    let x1 = width / 3 + amplitude * sin(frequencia * y + fase + 100);
    let x2 = width / 4 + amplitude * sin(frequencia * (y + 1) + fase);
    line(x1 - 50, y, x2 - 50, y + 2);
  }

  // Alga do Centro
  for (let y = 150; y < 450; y++) {
    let x1 = width / 3 + amplitude * sin(frequencia * y + fase + 100);
    let x2 = width / 4 + amplitude * sin(frequencia * (y + 1) + fase);
    line(x1 + 100, y, x2 + 100, y + 2);
  }

  // Alga da Direita
  for (let y = 150; y < 450; y++) {
    let x1 = width / 3 + amplitude * sin(frequencia * y + fase + 100);
    let x2 = width / 4 + amplitude * sin(frequencia * (y + 1) + fase);
    line(x1 + 200, y, x2 + 200, y + 2);
  }

  // muda a Opacidade da imagem
  tint(225,100);
  image(fundo, 0,0,400,400);
  noTint();
  
  
  // Base de Areia
  noStroke();
  fill(255, 255, 80);
  circle(320, 550, 400);
  circle(80,  550, 400);
  circle(200, 530, 400);
  
  image(casco,100,320,60,50);
  image(casco,250,320,60,50);

  // Chuva horizontal (só aparece no turbilhão)
  if (turbo) {
    for (let i = 0; i < numGotas; i++) {
      let vel = map(chuva[i][2], 1, 5, 6, 14);
      let tam = map(chuva[i][2], 1, 5, 4, 12);
      let esp = map(chuva[i][2], 1, 5, 0.5, 2);

      stroke(255, 255, 255, 180);
      strokeWeight(esp);

      // Gota horizontal 
      line(chuva[i][0], chuva[i][1], chuva[i][0] - tam, chuva[i][1]);

      chuva[i][0] -= vel;

      // Reset ao sair pela esquerda
      if (chuva[i][0] < 0) {
        chuva[i][0] = random(width, width + 100);
        chuva[i][1] = random(height);
      }
    }
  } else {
    
    // Reseta posição das gotas para quando turbilhão voltar
    for (let i = 0; i < numGotas; i++) {
      chuva[i][0] = random(width, width + 100);
      chuva[i][1] = random(height);
    }
  }

  // Botão
  rect(30, 30, 80, 25, 5);
  fill(0);
  text("Turbilhão", 35, 46);
  
  
}

function mouseClicked() {
  if (mouseX > 30 && mouseX < 110 && mouseY > 30 && mouseY < 55) {
    turbo = !turbo;
    velo = turbo ? 0.15 : 0.04;
  }

  if(mouseX > 100 && mouseX < 150 && mouseY > 330 && mouseY < 380) {
      window.location.href = './index_F2.html';   
     }
  if(mouseX > 250 && mouseX < 310 && mouseY > 330 && mouseY < 380) {
    window.location.href = '../gabriel/index_G1.html';
  }

}

