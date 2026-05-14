const fs = require('fs');
const { createCanvas } = require('canvas');

function createIcon(size) {
  const canvas = createCanvas(size, size);
  const ctx = canvas.getContext('2d');
  
  const gradient = ctx.createLinearGradient(0, 0, size, size);
  gradient.addColorStop(0, '#667eea');
  gradient.addColorStop(1, '#764ba2');
  
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, size, size);
  
  ctx.fillStyle = 'white';
  ctx.strokeStyle = 'white';
  ctx.lineWidth = size / 20;
  
  const itemHeight = size / 16;
  const itemWidth = size * 0.6;
  const startX = size * 0.25;
  const dotRadius = size / 32;
  
  for (let i = 0; i < 3; i++) {
    const y = size / 4 + i * size / 3.5;
    
    ctx.fillRect(startX, y - itemHeight / 2, itemWidth, itemHeight);
    
    ctx.beginPath();
    ctx.arc(startX - size / 10, y, dotRadius, 0, Math.PI * 2);
    ctx.fill();
  }
  
  const buffer = canvas.toBuffer('image/png');
  fs.writeFileSync(`icons/icon${size}.png`, buffer);
}

if (!fs.existsSync('icons')) {
  fs.mkdirSync('icons');
}

try {
  createIcon(16);
  createIcon(48);
  createIcon(128);
  console.log('Icons created successfully!');
} catch (error) {
  console.error('Error creating icons:', error.message);
  console.log('You can manually create icon files or use the create-icons.html file in a browser.');
}
