//fontes hidro
let bolhas = [];
let qtdbolhas = 400;
let fonteON = false;

//fundo peixes
let peixe,fundo,baleia,
bob,patrick,fenda,barco, geisersom;
let tocar = false;

//correnteza
let correnteza=[];
let qtdpeixes = 5;


function preload(){
  baleia = loadImage('imagens,nico/baleia.png');
  fundo = loadImage('imagens,nico/fundo.png');
  peixe = loadImage('imagens,nico/peixe.png')  
  bob = loadImage('imagens,nico/bob.png');
  patrick = loadImage('imagens,nico/patrick.png');
  fenda = loadImage('imagens,nico/fenda.png');
  barco = loadImage('imagens,nico/barco.png');
  rojao = loadSound('sons,nico/kkk.m4a');
}

function setup() {
  createCanvas(800, 800);
   for (let i = 0; i < qtdbolhas; i++) {
    bolhas[i] = [];

    bolhas[i][0] = random(680, 760);//x
    bolhas[i][1] = random(720, 790);//y
    bolhas[i][2] = random(-2, 2);//espalha em cima para esquerda
    bolhas[i][3] = random(8, 25);//especura das bolhas mt engracado mexer nisso
  }
for(let i = 0; i < 50; i++){
    correnteza[i] = [];
    correnteza[i][0] = random(-700);// x peixe
    correnteza[i][1] = random(0,480);//y   
    correnteza[i][2] = random(3,5) 
  }

}

function draw(){
  background(0, 90, 255);
  noStroke();
  fill(213,189,147);
  rect(0,700,600,700);

  //linha do mar!!!!!!!!!
   for(let x = 0; x < 300; x += 0.3){  
    let y= 25 *sin(x / 20 ) + 700;
    strokeWeight(90);
    line(x, y, x, y);
    x+=1;
  }
for(let x = 0; x < 550; x += 0.3){  
    let y= 30 *sin(x / 55 ) + 700;
    strokeWeight(90);
    stroke(213,189,147); 
    line(x, y, x, y);
    x+=1;
}


//geiser
if(fonteON == true){
for (let i = 0; i < qtdbolhas; i++) {
    fill(200, 230, 255);
    noStroke()
    circle(bolhas[i][0],bolhas[i][1],bolhas[i][3]);
    bolhas[i][1] -= bolhas[i][3];
    bolhas[i][0] += bolhas[i][2];
    bolhas[i][0] += random(-2, 2);
    bolhas[i][3] *= 0.995;
  
if (bolhas[i][1] < -50 ){//2222222222
      bolhas[i][0] = random(680, 760);
      bolhas[i][1] = random(720, 790);
      bolhas[i][2] = random(-2, 2);
      bolhas[i][3] = random(8, 25);
  }
}
}


//
if(fonteON == true){
strokeWeight(20)
stroke(215, 235, 241);
line(800,700,770,680);
line(590,700,660,670);
}
else{
strokeWeight(20)
stroke(215, 235, 241);
line(800,690,595,690);
}


fill(205, 230, 255);
noStroke();
rect(590,700,800,700);





//peixes de fundo
  for(let i = 0; i < qtdpeixes; i++){
    let vel = map(correnteza[i][2], 1, 5, 3, 0.5); 
    let larg = map(correnteza[i][2], 1, 5, 10, 80); 
    let alt = larg / 2; 
    image(peixe,correnteza[i][0]-50, correnteza[i][1]-200, alt, larg-45)
    image(baleia,correnteza[i][0]-50, correnteza[i][1], alt+30, larg)
    image(fundo, correnteza[i][0]+100, correnteza[i][1]+100, alt, larg-20);
    correnteza[i][0] += vel;  
if(fonteON == true){
  if(correnteza[i][0] >= 520){
    correnteza[i][1] -=10;
  }
}   
    if(correnteza[i][0] > width+200){
      correnteza[i][0] = random(-900);
      correnteza[i][1] = random(0, 480);
    }
  }
  // Botão
  fill(255);
  strokeWeight(2);
  stroke(0)
  rect(30, 30, 220, 30, 5);
  text("ATIVE AS FONTES HIDROTERMAIS", 38, 50);

//no monte
image(bob,10,605,100,100);
image(patrick,-12,625,50,50);
image(fenda,280,585,300,200);
image(barco,190,590,90,90);

}

function mouseClicked(){
  if (mouseX > 30 && mouseX < 250 && mouseY > 30 && mouseY < 60){
    fonteON = true;
 }
 else{
  fonteON = false;
 }

if(mouseX > 190 && mouseX < 280 && mouseY > 590 && mouseY < 680 ){
    window.location.href = '../felipe/index_F1.html';
  }
if(mouseX > 340 && mouseX < 580 && mouseY > 585 && mouseY < 685){
    window.location.href = 'index_N2.html'; 
}

}

