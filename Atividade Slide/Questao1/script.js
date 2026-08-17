const canvas = document.getElementById('meuCanvas');
const ctx = canvas.getContext('2d');

ctx.beginPath();
ctx.moveTo(100, 150);
ctx.lineTo(150, 70);
ctx.lineTo(200, 150);
ctx.closePath();
ctx.fillStyle = '#e74c3c';
ctx.fill();
ctx.strokeStyle = '#c0392b';
ctx.lineWidth = 4;
ctx.stroke();

ctx.beginPath();
ctx.rect(260, 70, 80, 80);
ctx.fillStyle = '#3498db';
ctx.fill();
ctx.strokeStyle = '#2980b9';
ctx.lineWidth = 4;
ctx.stroke();

ctx.beginPath();
const xCentro = 460;
const yCentro = 110;
const raio = 45;
for (let i = 0; i < 5; i++) {
    const angulo = (i * 2 * Math.PI) / 5 - Math.PI / 2;
    const x = xCentro + raio * Math.cos(angulo);
    const y = yCentro + raio * Math.sin(angulo);
    if (i === 0) {
        ctx.moveTo(x, y);
    } else {
        ctx.lineTo(x, y);
    }
}
ctx.closePath();
ctx.fillStyle = '#2ecc71';
ctx.fill();
ctx.strokeStyle = '#27ae60';
ctx.lineWidth = 4;
ctx.stroke();