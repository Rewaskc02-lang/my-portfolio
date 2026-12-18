// One square sampling grid keeps the glyphs registered to the photo at every size.
export function drawPortrait(photo: HTMLImageElement, canvas: HTMLCanvasElement) {
  const grid = document.createElement('canvas');
  const columns = 108;
  grid.width = grid.height = columns;
  const sampler = grid.getContext('2d');
  const glyphs = document.createElement('canvas');
  const cell = 12;
  glyphs.width = glyphs.height = cell * columns;
  const ctx = glyphs.getContext('2d');
  const output = canvas.getContext('2d');
  if (!ctx || !sampler || !output) return;
  sampler.imageSmoothingQuality = 'high';
  sampler.drawImage(photo, 0, 0, columns, columns);
  const pixels = sampler.getImageData(0, 0, columns, columns).data;
  const ramp = ' .:;=+ixX8#@';
  ctx.fillStyle = '#0a132b';
  ctx.fillRect(0, 0, glyphs.width, glyphs.height);
  ctx.font = 'bold ' + cell + 'px monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  for (let i = 0; i < columns * columns; i++) {
    const k = i * 4;
    const brightness = .3 * pixels[k] + .59 * pixels[k + 1] + .11 * pixels[k + 2];
    const value = Math.min(1, Math.max(0, (brightness - 12) / 211));
    const x = (i % columns) * cell;
    const y = Math.floor(i / columns) * cell;
    ctx.fillStyle = `rgb(${10 + value * 34} ${19 + value * 71} ${43 + value * 144})`;
    ctx.fillRect(x, y, cell, cell);
    ctx.fillStyle = `rgb(${65 + value * 190} ${119 + value * 136} 255)`;
    ctx.fillText(ramp[Math.round(value * (ramp.length - 1))], x + cell / 2, y + cell / 2, cell);
  }
  // Downsample once at screen resolution to avoid interference between the glyphs and display pixels.
  canvas.width = canvas.height = Math.min(glyphs.width, Math.round(photo.clientWidth * devicePixelRatio));
  output.imageSmoothingQuality = 'high';
  output.drawImage(glyphs, 0, 0, canvas.width, canvas.height);
  canvas.hidden = false;
}
