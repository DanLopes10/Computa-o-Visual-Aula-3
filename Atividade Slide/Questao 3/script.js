const canvas = document.getElementById('meuCanvas');
const ctx = canvas.getContext('2d');

ctx.beginPath();
ctx.rect(100, 100, 200, 200);

ctx.fillStyle = '#3498db';
ctx.fill();

ctx.strokeStyle = '#e74c3c';
ctx.lineWidth = 6;
ctx.stroke();

ctx.closePath();