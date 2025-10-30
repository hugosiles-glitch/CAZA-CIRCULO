let x = 200;
let y = 150;
let r = 30; // radio
let score = 0;
let startTime = 0;
let gameOver = false;
let pausa = false;
let dificil = false;

function setup() {
  let canvas = createCanvas(400, 300);
  canvas.parent('contenedor'); // 🔹 canvas dentro del contenedor
  moveCircle();  
  startTime = millis();
}

function draw() {
  background(220);

  // Brillo de la bola
  drawShinyCircle(x, y, r);

  if (pausa) {
    fill(0);
    text("PAUSA (P para seguir)", 120, height/2);
    return;
  }

  let t = timeLeft();
  if (t === 0) gameOver = true;

  fill(0);
  textSize(18);
  text("Tiempo: " + nf(t,2), 10, 48);
  text("Puntos: " + score, 10, 24);

  if (gameOver) {
    textSize(24);
    text("¡FIN! Puntos: " + score, 110, height/2);
  }
}

// Función para dibujar la bola con brillo
function drawShinyCircle(x, y, r) {
  noStroke();

  // Capa base
  fill(70, 130, 255); 
  ellipse(x, y, r*2);

  // Brillo superior
  fill(255, 255, 255, 120);
  ellipse(x - r/3, y - r/3, r); // pequeña luz en la parte superior izquierda

  // Sombra interior
  fill(0, 0, 0, 50);
  ellipse(x + r/4, y + r/4, r*1.3);
}

function moveCircle() {
  x = random(r, width - r);
  y = random(r, height - r);
}

function mousePressed() {
  if (gameOver) return;
  let d = dist(mouseX, mouseY, x, y);
  if (d < r) {
    moveCircle();
    r = max(10, r - 2);
  }
  score = score + 1;
}

function timeLeft() {
  let total = dificil ? 10 : 30;
  let elapsed = int((millis() - startTime) / 1000);
  return max(0, total - elapsed);
}

function keyPressed() {
  if (key === 'R' || key === 'r') reiniciarJuego();
  if (key === 'P' || key === 'p') pausa = !pausa;
  if (key === 'D' || key === 'd') {
    dificil = !dificil;
    startTime = millis();
  }
}

function reiniciarJuego() {
  score = 0;
  gameOver = false;
  startTime = millis();
  moveCircle();
  r = 30;
}

// Botón reiniciar
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('reiniciar').addEventListener('click', reiniciarJuego);
});
