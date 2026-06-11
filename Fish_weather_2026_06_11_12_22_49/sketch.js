let faseCrescimento = 0; // Controla o tamanho da planta
let aguaDisponivel = 5;  // Quantidade de água que o jogador tem
let mensagem = "Clique na terra para regar a semente!";

function setup() {
  createCanvas(600, 400);
}

function draw() {
  // Céu azul
  background(135, 206, 235);
  
  // Sol
  fill(255, 204, 0);
  noStroke();
  ellipse(520, 80, 80, 80);
  
  // Solo (Terra)
  fill(139, 69, 19);
  rect(0, 300, 600, 100);
  
  // Desenho da Planta de acordo com a fase de crescimento
  push();
  stroke(34, 139, 34); // Cor verde para o caule/folhas
  strokeWeight(6);
  
  if (faseCrescimento >= 1) {
    // Broto inicial
    line(300, 300, 300, 270);
  }
  if (faseCrescimento >= 2) {
    // Crescendo mais um pouco
    line(300, 270, 300, 230);
    fill(34, 139, 34);
    ellipse(285, 250, 20, 10); // Folha esquerda
  }
  if (faseCrescimento >= 3) {
    // Planta adulta
    line(300, 230, 300, 180);
    ellipse(315, 200, 20, 10); // Folha direita
  }
  if (faseCrescimento >= 4) {
    // Flor ou fruto nasceu (Sucesso da colheita sustentável!)
    fill(255, 105, 180); // Flor rosa
    noStroke();
    ellipse(300, 170, 30, 30);
    mensagem = "Parabéns! Você cultivou de forma sustentável!";
  }
  pop();

  // Interface de texto (Placar / Instruções)
  fill(0);
  textSize(18);
  textAlign(CENTER);
  text(mensagem, width / 2, 40);
  
  textAlign(LEFT);
  text("Água restante: " + aguaDisponivel, 20, 40);
}

// Função que detecta o clique do mouse para interagir
function mousePressed() {
  // Verifica se o clique foi na região da terra
  if (mouseY > 300 && aguaDisponivel > 0 && faseCrescimento < 4) {
    faseCrescimento++;
    aguaDisponivel--;
    
    if (faseCrescimento < 4) {
      mensagem = "A planta está crescendo!";
    }
  } else if (aguaDisponivel === 0 && faseCrescimento < 4) {
    mensagem = "Acabou a água! Use recursos com sabedoria da próxima vez.";
  }
}