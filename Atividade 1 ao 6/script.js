
const c1 = document.getElementById("c1").getContext("2d");
for (let i = 0; i < 30; i++) {
  let w = Math.random() * 80 + 20, h = Math.random() * 80 + 20;
  let x = Math.random() * (400 - w), y = Math.random() * (300 - h);
  c1.fillStyle = `rgb(${Math.random()*255},${Math.random()*255},${Math.random()*255})`;
  c1.fillRect(x, y, w, h);
}


const c2 = document.getElementById("c2").getContext("2d");
function desenharCirculoSegmentos(ctx, cx, cy, r, numSegmentos, cor) {
  ctx.beginPath();
  ctx.strokeStyle = cor;
  for (let i = 0; i <= numSegmentos; i++) {
    let angulo = (i * 2 * Math.PI) / numSegmentos;
    let x = cx + r * Math.cos(angulo);
    let y = cy + r * Math.sin(angulo);
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();
}
desenharCirculoSegmentos(c2, 150, 150, 100, 8, "red");
desenharCirculoSegmentos(c2, 150, 150, 100, 16, "orange");
desenharCirculoSegmentos(c2, 150, 150, 100, 32, "cyan");
desenharCirculoSegmentos(c2, 150, 150, 100, 64, "lime");


const c3 = document.getElementById("c3").getContext("2d");
for (let i = 0; i < 50; i++) {
  let col = Math.floor(Math.random() * 10), lin = Math.floor(Math.random() * 10);
  c3.fillStyle = `rgb(${Math.random()*255},${Math.random()*255},${Math.random()*255})`;
  c3.fillRect(col * 40, lin * 40, 40, 40);
}

const c4 = document.getElementById("c4").getContext("2d");
let ocupados = new Set();
function loopPreenchimento() {
  let col = Math.floor(Math.random() * 10), lin = Math.floor(Math.random() * 10);
  ocupados.add(`${col},${lin}`);
  c4.fillStyle = `rgb(${Math.random()*255},${Math.random()*255},${Math.random()*255})`;
  c4.fillRect(col * 40, lin * 40, 40, 40);

  if (ocupados.size === 100) {
    c4.clearRect(0, 0, 400, 400);
    ocupados.clear();
  }
  requestAnimationFrame(loopPreenchimento);
}
loopPreenchimento();

const c6 = document.getElementById("c6").getContext("2d");
function animarMatriz() {
  for (let lin = 0; lin < 25; lin++) {
    for (let col = 0; col < 25; col++) {
      c6.fillStyle = `rgb(${Math.random()*255},${Math.random()*255},${Math.random()*255})`;
      c6.fillRect(col * 20, lin * 20, 20, 20);
    }
  }
  requestAnimationFrame(animarMatriz);
}
animarMatriz();