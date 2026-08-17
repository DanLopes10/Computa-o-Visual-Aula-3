const canvas = document.getElementById('meuCanvas');
const ctx = canvas.getContext('2d');

ctx.strokeStyle = '#2c3e50';
ctx.lineWidth = 3;

ctx.beginPath();

ctx.moveTo(150, 300);
ctx.lineTo(250, 300);
ctx.lineTo(250, 200);
ctx.lineTo(150, 200);
ctx.closePath();

ctx.moveTo(150, 200);
ctx.lineTo(200, 130);
ctx.lineTo(250, 200);

ctx.moveTo(180, 300);
ctx.lineTo(180, 240);
ctx.lineTo(220, 240);
ctx.lineTo(220, 300);

ctx.stroke();