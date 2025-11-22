const canvas = document.getElementById('board');
const ctx = canvas.getContext('2d');

let y = 0;

function update() {
  ctx.clearRect(0,0,240,400);
  
  ctx.fillStyle = 'cyan';
  ctx.fillRect(100, y, 40, 40);

  y += 2;
  if (y > 360) y = 0;

  requestAnimationFrame(update);
}

update();
