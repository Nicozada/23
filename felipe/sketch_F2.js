let fase = 0;

let aguaVivas = [
  { cx: 80,  cy: 100, fase: 0.0 },
  { cx: 200, cy: 60,  fase: 1.0 },
  { cx: 320, cy: 130, fase: 2.0 },
  { cx: 130, cy: 280, fase: 3.0 },
  { cx: 300, cy: 300, fase: 4.5 },
];


function preload(){
  
  fundo = loadImage('imagens,felipe/fundo_mar2.jpg');
  }

function setup() {
  createCanvas(400, 400);
  
}

function draw() {
  background(10, 82, 186);
  fase += 0.02;
  
  tint(255,150);
  image(fundo,0,0,400,400);
  
  for (let a = 0; a < aguaVivas.length; a++) {
    let av = aguaVivas[a];
    desenhaAguaViva(av.cx, av.cy + 10 * cos(fase + av.fase));
  }
}

function desenhaAguaViva(cx, cy) {
  let numTent = 3;

  // Tentáculos internos (atrás)
  stroke(110, 130, 255, 200);
  strokeWeight(1.5);
  for (let t = 0; t < numTent; t++) {
    let tx = map(t, 0, numTent - 1, cx - 10, cx + 20);
    for (let i = 0; i < 15; i++) {
      let y1 = cy + 1 + i * 5;
      let y2 = cy + 1 + (i + 1) * 5;
      let x1 = tx + 4 * cos(fase + t * 0.7 + i * 0.4);
      let x2 = tx + 4 * cos(fase + t * 0.7 + (i + 1) * 0.4);
      line(x1, y1, x2, y2);
    }
  }

  
  // Tentáculos externos (na frente)
  stroke(110, 130, 255, 200);
  strokeWeight(1.5);
  for (let t = 0; t < numTent; t++) {
    let tx = map(t, 0, numTent - 1, cx - 10, cx + 20);
    for (let i = 0; i < 15; i++) {
      let y1 = cy + 3 + i * 5;
      let y2 = cy + 3 + (i + 1) * 5;
      let x1 = tx + 8 * cos(fase + t * 0.7 + i * 0.4);
      let x2 = tx + 8 * cos(fase + t * 0.7 + (i + 1) * 0.4);
      line(x1, y1, x2, y2);
    }
  }
  
  // Corpo
  fill(210, 130, 255,200);
  ellipse(cx, cy, 60, 30,);
  
  
  
// Botão
fill(120,210,255);
strokeWeight(1);
stroke(0);
rect(8, 0, 129, 30, 5);

fill(0);
text("VOLTE PARA O INICIO", 10, 20);
}

function mouseClicked(){
  if (mouseX > 8 && mouseX < 137 && mouseY > 0 && mouseY < 30){
    window.location.href = '../nicolas/index.html'; 
  }
}
