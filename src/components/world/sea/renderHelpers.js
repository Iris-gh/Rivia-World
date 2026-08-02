import { SIDE_DECORATIONS } from './sceneConfig';

export function drawMonument(ctx, type, color, time) {
  ctx.save();
  ctx.fillStyle = color;
  ctx.strokeStyle = color;
  ctx.shadowColor = color;
  ctx.shadowBlur = 15;

  switch (type) {
    case 'arch':
      ctx.fillRect(-40, -90, 12, 90);
      ctx.fillRect(28, -90, 12, 90);
      ctx.fillRect(-50, -105, 100, 16);
      break;

    case 'shrine':
      ctx.beginPath();
      ctx.moveTo(0, -110);
      ctx.lineTo(-35, -20);
      ctx.lineTo(35, -20);
      ctx.closePath();
      ctx.fill();
      break;

    case 'pillar':
      ctx.fillRect(-15, -120, 30, 120);
      ctx.fillRect(-25, -130, 50, 12);
      break;

    case 'eye':
      ctx.beginPath();
      ctx.arc(0, -60, 32, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#0f172a';
      ctx.beginPath();
      ctx.arc(Math.sin(time * 2) * 8, -60, 12, 0, Math.PI * 2);
      ctx.fill();
      break;

    case 'prism': {
      const floatY = Math.sin(time * 3) * 8;
      ctx.translate(0, floatY);
      ctx.beginPath();
      ctx.moveTo(0, -100);
      ctx.lineTo(30, -40);
      ctx.lineTo(0, 0);
      ctx.lineTo(-30, -40);
      ctx.closePath();
      ctx.fill();
      break;
    }

    default:
      ctx.fillRect(-20, -90, 40, 90);
      break;
  }

  ctx.restore();
}

export function drawWaterline(ctx, width, color, time) {
  const halfWidth = width * 0.52;

  ctx.save();
  ctx.globalAlpha = 0.55;
  ctx.strokeStyle = '#dff8ff';
  ctx.lineWidth = 5;
  ctx.beginPath();

  for (let x = -halfWidth; x <= halfWidth; x += 12) {
    const y = 18 + Math.sin(x * 0.055 + time * 3) * 5;
    if (x === -halfWidth) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();

  const reflection = ctx.createLinearGradient(0, 20, 0, 110);
  reflection.addColorStop(0, `${color}66`);
  reflection.addColorStop(1, `${color}00`);
  ctx.fillStyle = reflection;
  ctx.beginPath();
  ctx.ellipse(0, 48, halfWidth * 0.68, 28, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function drawAtmosphere(ctx, width, height, horizonY, time, images) {
  const routeCenterX = width * 0.5;
  const cloudImage = images.cloud;

  if (cloudImage?.complete && cloudImage.naturalWidth) {
    const leftClouds = [
      { xOffset: -820, y: 0.16, scale: 1.5, speed: 0.11 },
      { xOffset: -640, y: 0.22, scale: 1.2, speed: 0.13 },
      { xOffset: -900, y: 0.32, scale: 1.3, speed: 0.1 },
      { xOffset: -760, y: 0.42, scale: 1.1, speed: 0.12 },
    ];

    leftClouds.forEach((cloud, index) => {
      const drift = Math.sin(time * cloud.speed + index * 1.6) * 170;
      const x = routeCenterX - width * 0.8 + drift + cloud.xOffset;
      const y = height * cloud.y + Math.sin(time * 0.7 + index) * 18;
      const alpha = 0.06 + 0.14 * (0.5 + Math.sin(time * 0.8 + index * 1.1));

      ctx.save();
      ctx.globalAlpha = Math.max(0.04, alpha);
      ctx.drawImage(cloudImage, x, y, 260 * cloud.scale, 90 * cloud.scale);
      ctx.restore();
    });

    const routeClouds = [
      { xOffset: -460, y: 0.16, scale: 1.35, speed: 0.12 },
      { xOffset: -180, y: 0.2, scale: 1.05, speed: 0.14 },
      { xOffset: 120, y: 0.28, scale: 1.2, speed: 0.13 },
      { xOffset: 380, y: 0.34, scale: 0.95, speed: 0.15 },
      { xOffset: -290, y: 0.46, scale: 1.1, speed: 0.11 },
      { xOffset: 260, y: 0.52, scale: 1.25, speed: 0.1 },
    ];

    routeClouds.forEach((cloud, index) => {
      const drift = Math.sin(time * cloud.speed + index * 1.7) * 240;
      const x = routeCenterX + drift + cloud.xOffset;
      const y = height * cloud.y + Math.sin(time * 0.8 + index) * 26;
      const alpha = 0.06 + 0.12 * (0.5 + Math.sin(time * 0.7 + index * 1.3));

      ctx.save();
      ctx.globalAlpha = Math.max(0.04, alpha);
      ctx.drawImage(cloudImage, x, y, 260 * cloud.scale, 90 * cloud.scale);
      ctx.restore();
    });

    const fogBands = [
      { xOffset: -520, y: 0.66, scale: 1.1, speed: 0.08 },
      { xOffset: -120, y: 0.68, scale: 1.35, speed: 0.09 },
      { xOffset: 250, y: 0.7, scale: 1.15, speed: 0.1 },
      { xOffset: 540, y: 0.74, scale: 1.2, speed: 0.07 },
    ];

    fogBands.forEach((fog, index) => {
      const x = routeCenterX + Math.sin(time * fog.speed + index * 2) * 180 + fog.xOffset;
      const y = height * fog.y + Math.sin(time * 0.6 + index) * 16;
      const alpha = 0.04 + 0.13 * (0.5 + Math.sin(time * 0.9 + index * 1.4));

      ctx.save();
      ctx.globalAlpha = Math.max(0.03, alpha);
      ctx.drawImage(cloudImage, x, y, 280 * fog.scale, 100 * fog.scale);
      ctx.restore();
    });
  }
}

export function drawDistantDecorations(ctx, width, height, centerX, horizonY, focalLength, cameraZ, images, time) {
  SIDE_DECORATIONS.forEach((item) => {
    const relativeZ = item.z - cameraZ;
    if (relativeZ <= 150 || relativeZ >= 9000) return;

    const scale = focalLength / relativeZ;
    const screenX = centerX + item.x * scale;
    const screenY = horizonY + 130 * scale;
    const image = images[item.asset];
    const alpha = Math.min(1, 0.28 + (1 - relativeZ / 9000) * 0.8);

    ctx.save();
    ctx.translate(screenX, screenY);
    ctx.scale(scale, scale);
    ctx.globalAlpha = alpha;

    if (image?.complete && image.naturalWidth) {
      ctx.drawImage(
        image,
        -item.width / 2,
        -item.height,
        item.width,
        item.height,
      );
    } else {
      ctx.fillStyle = '#94a3b8';
      ctx.fillRect(-item.width / 2, -item.height, item.width, item.height);
    }

    ctx.restore();
  });
}

export function drawForegroundWaves(ctx, width, height, horizonY, time) {
  ctx.save();

  const drawBand = (startY, amplitude, color, speed) => {
    ctx.beginPath();
    ctx.moveTo(0, height);
    ctx.lineTo(0, startY);
    for (let x = 0; x <= width; x += 18) {
      const y = startY + Math.sin(x * 0.018 + time * speed) * amplitude
        + Math.sin(x * 0.007 - time * speed * 0.6) * amplitude * 0.45;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(width, height);
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();
  };

  drawBand(height * 0.76, 14, 'rgba(8, 47, 73, 0.48)', 1.5);
  drawBand(height * 0.84, 19, 'rgba(14, 116, 144, 0.36)', 2.2);

  ctx.globalAlpha = 0.28;
  ctx.strokeStyle = '#e0f2fe';
  ctx.lineWidth = 2;
  for (let y = horizonY + 70; y < height; y += 58) {
    ctx.beginPath();
    for (let x = 0; x <= width; x += 22) {
      const waveY = y + Math.sin(x * 0.02 + y * 0.01 + time * 2) * 4;
      if (x === 0) ctx.moveTo(x, waveY);
      else ctx.lineTo(x, waveY);
    }
    ctx.stroke();
  }
  ctx.restore();
}
