//"alvos"
let x1;
let angulo = 0;
let y1;

//"alvos"
let x = 0;
let y = 0;

//imagem
let arpao;
let peixe;
let douradin;
let arpaosom;

//bolhas
bolhas=[];
qtdbolhas = 30;
contador = 0;
let bolhassom;

//correnteza
let correnteza = [];
let qtdgotas = 10;

//tiro de arpao 
let tiroX = 222220;
let tiroY =  2222222220;
let velocidadeTiro = 12;
let peixeVivo = true;
let douradinVivo = true;
let raioPeixe = 50;


function preload(){
  arpao = loadImage('imagens,nico/arpao.png');
  peixe = loadImage('imagens,nico/peixe3.png');
  fundo = loadImage('imagens,nico/fundo.png');
  baleia = loadImage('imagens,nico/baleia.png');
  douradin = loadImage('imagens,nico/douradin.png');
  arpaosom = loadSound('sons,nico/arpao.m4a');
  bolhassom = loadSound('sons,nico/bolhas.m4a');

}
function setup(){
  createCanvas(800, 800);
  bolhassom.play();
  bolhassom.setVolume(0.01);
  bolhassom.loop(); 
  background(220);

 //correntesa!!!!!!!!!!!!!!
  for(let i = 0; i < 50; i++){
    correnteza[i] = [];
    correnteza[i][0] = random(2000);// x peixe
    correnteza[i][1] = random(0,750);//y   
    correnteza[i][2] = random(3,5) 
  }
}


function draw(){
  image(arpao,0,0,800,800);
  


//bolhas 
  if(frameCount % 10 == 0 && contador < qtdbolhas){
    bolhas[contador] = [];
    bolhas[contador][0] = 160;//x
    bolhas[contador][1] = 205;//y
    contador++;
  }
  for(let i = 0; i < contador; i++){
    noStroke();
  fill(255,255,255,90)
    circle(bolhas[i][0], bolhas[i][1],15);
    bolhas[i][1] -= 2;

if(bolhas[i][1] <= -800){
      bolhas[i][1] = 205; 
} 
}
//correnteza  

  for(let i = 0; i < qtdgotas; i++){
    let vel = map(correnteza[i][2], 1, 5, 3, 0.5); 
    let larg = map(correnteza[i][2], 1, 5, 10, 80); 
    let alt = larg / 2; 

    
    image(baleia,correnteza[i][0]-50, correnteza[i][1], alt, larg)
    image(fundo, correnteza[i][0]+100, correnteza[i][1]+100, alt, larg);
    correnteza[i][0] += vel;  

    
    if(correnteza[i][0] > width+200){
      correnteza[i][0] = random(-900);
      correnteza[i][1] = random(0, 800);
    }
  }

//tiros arpao

    stroke(255, 255,255);   
    strokeWeight(3)

//linha da seta de cima literalmente
    line(tiroX - 30, tiroY - 30, tiroX, tiroY);
//linha da seta de baixo
    line(tiroX, tiroY, tiroX - 15, tiroY - 2);
//linha
    line(tiroX, tiroY, tiroX - 2, tiroY - 15);
    
    tiroX += velocidadeTiro;
    tiroY += velocidadeTiro;
    
    
    if (tiroX > width || tiroY > height) {
      tiroAtivo = false;
    }
 


//peixes

//dourado
x = 40 * cos(angulo) + 650;
y = 40 * sin(angulo) + 610;
//piranha /peixe
x1 = -0 * cos(angulo) + 600;
y1 = -50 * sin(angulo) + 610;

angulo += 0.05;


if(douradinVivo){
  image(douradin, x, y, 100, 100);
}

if(peixeVivo){
  image(peixe, x1, y1, 100, 100);
}


if(douradinVivo &&tiroX >= x &&tiroX <= x + 100 &&tiroY >= y &&tiroY <= y + 100){
  douradinVivo = false;
  window.location.href ='../gabriel/index_G2.html';   
}

if(peixeVivo &&tiroX >= x1 &&tiroX <= x1 + 100 &&tiroY >= y1 &&tiroY <= y1 + 100){
  peixeVivo = false;
  window.location.href = '../gabriel/index_G3.html';
}
}
  
function mouseClicked() {
    soundFormats('mp3');
    arpaosom.play();
    arpaosom.setVolume(0.1);
    tiroX = 430; 
    tiroY = 380;    

}

