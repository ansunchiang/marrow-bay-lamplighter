/* Layered storybook silhouette character renderers with rim light, walk bob, and idle motion. */
'use strict';

window.MARROW = window.MARROW || {};

function drawWrenCharacter(ctx, x, y, scale, facing, walkPhase, isWalking, time) {
  var c = window.MARROW.artCore;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale * facing, scale);
  var stride = isWalking ? Math.sin(walkPhase) : 0;
  var bob = isWalking ? Math.abs(Math.cos(walkPhase)) * 5.5 : Math.sin(time * 2.3) * 1.5;

  ctx.fillStyle = 'rgba(6,11,18,0.48)';
  ctx.beginPath(); ctx.ellipse(0, 3, 28, 9, 0, 0, Math.PI * 2); ctx.fill();

  // Legs & turned-down sea boots
  var legs = [[-5 - stride * 10, '#1b2633', '#111821'], [6 + stride * 10, '#243344', '#141d27']];
  for (var i = 0; i < 2; i++) {
    ctx.save(); ctx.translate(legs[i][0], -28 - bob * 0.25);
    ctx.fillStyle = legs[i][1]; ctx.beginPath(); ctx.roundRect(-5.5, -4, 11, 30, 4); ctx.fill();
    ctx.fillStyle = legs[i][2]; ctx.beginPath(); ctx.ellipse(3.5, 25, 10, 5.5, 0, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  ctx.save();
  ctx.translate(0, -bob);
  // Leather apprentice satchel
  ctx.fillStyle = '#5a361e'; ctx.strokeStyle = '#18100a'; ctx.lineWidth = 2.2;
  ctx.beginPath(); ctx.roundRect(-27, -64, 18, 22, 5); ctx.fill(); ctx.stroke();
  c.drawBox(ctx, -20, -56, 5, 5, '#d4a348');

  // Ochre coastal oilskin coat with drapery fold & bright rim light
  var cg = ctx.createLinearGradient(-24, -114, 26, -26);
  cg.addColorStop(0, '#f4c65c'); cg.addColorStop(0.52, '#d9962d'); cg.addColorStop(1, '#854c14');
  ctx.fillStyle = cg; ctx.strokeStyle = '#17120c'; ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.moveTo(-15, -112); ctx.lineTo(14, -112);
  ctx.quadraticCurveTo(23, -68, 29 + stride * 4.5, -26);
  ctx.quadraticCurveTo(2, -19, -29 - stride * 4.5, -26);
  ctx.quadraticCurveTo(-22, -70, -15, -112);
  ctx.closePath(); ctx.fill(); ctx.stroke();

  ctx.fillStyle = 'rgba(72,38,8,0.28)';
  ctx.beginPath(); ctx.moveTo(-14, -104); ctx.quadraticCurveTo(-18, -64, -22, -26); ctx.lineTo(-10, -25); ctx.quadraticCurveTo(-8, -64, -6, -104); ctx.fill();
  ctx.strokeStyle = 'rgba(255,244,198,0.82)'; ctx.lineWidth = 2.6;
  ctx.beginPath(); ctx.moveTo(12, -109); ctx.quadraticCurveTo(20, -68, 25 + stride * 4.5, -28); ctx.stroke();

  c.drawBox(ctx, -19, -68, 38, 7.5, '#3b2414');
  c.drawBox(ctx, 4, -69, 8.5, 9.5, '#f8d67a');
  ctx.strokeStyle = '#4c2c16'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(11, -108); ctx.lineTo(-17, -64); ctx.stroke();

  // Swinging sleeve & hand
  ctx.save(); ctx.translate(2, -96); ctx.rotate(stride * 0.3);
  ctx.fillStyle = '#e4a43a'; ctx.strokeStyle = '#18120c'; ctx.lineWidth = 2.2;
  ctx.beginPath(); ctx.roundRect(-6, 0, 14, 40, 6); ctx.fill(); ctx.stroke();
  c.drawBox(ctx, -5, 34, 12, 5, '#2d5c6e');
  c.drawDisc(ctx, 1, 43, 5.5, '#f0c5a2');
  ctx.restore();

  // Fluttering sea-teal scarf
  var sw = Math.sin(time * 3.2 + walkPhase * 0.5) * 4;
  ctx.fillStyle = '#2b5e72'; ctx.strokeStyle = '#12242c'; ctx.lineWidth = 2.2;
  ctx.beginPath(); ctx.roundRect(-18, -119, 36, 13, 6); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-13, -111); ctx.quadraticCurveTo(-29, -102 + sw, -35, -83 + sw);
  ctx.lineTo(-24, -80 + sw); ctx.quadraticCurveTo(-18, -96, -5, -107); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = '#e5bc6a'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(-31, -88 + sw); ctx.lineTo(-23, -86 + sw); ctx.stroke();

  // Head, hair, sou'wester hat & profile expression
  c.drawDisc(ctx, 2, -135, 15.5, '#f2c8a4', '#241912', 2.2);
  c.drawDisc(ctx, 7, -130, 4.5, 'rgba(222,124,96,0.25)');
  ctx.fillStyle = '#362318';
  ctx.beginPath(); ctx.arc(-3, -139, 14.5, Math.PI * 0.58, Math.PI * 1.92); ctx.lineTo(15, -138); ctx.quadraticCurveTo(3, -146, -11, -132); ctx.fill();

  var hg = ctx.createLinearGradient(-22, -155, 24, -136);
  hg.addColorStop(0, '#f7cd6b'); hg.addColorStop(1, '#c88424');
  ctx.fillStyle = hg; ctx.strokeStyle = '#1a130c'; ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.moveTo(-24, -134); ctx.quadraticCurveTo(-11, -160, 15, -146); ctx.lineTo(24, -139); ctx.quadraticCurveTo(4, -142, -16, -129); ctx.closePath(); ctx.fill(); ctx.stroke();

  c.drawDisc(ctx, 9.5, -135, 2.3, '#1b1410');
  c.drawDisc(ctx, 10.2, -136, 0.8, '#ffffff');
  ctx.strokeStyle = '#6c4230'; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.arc(8.5, -128, 4, 0.15, Math.PI * 0.68); ctx.stroke();
  ctx.restore();
  ctx.restore();
}

function drawBramCharacter(ctx, x, y, scale, facing, time, holdingBell) {
  var c = window.MARROW.artCore;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale * facing, scale);
  var breath = Math.sin(time * 1.85 + 1.1) * 1.8;

  ctx.fillStyle = 'rgba(5,10,16,0.52)';
  ctx.beginPath(); ctx.ellipse(0, 4, 38, 10, 0, 0, Math.PI * 2); ctx.fill();
  if (!holdingBell) c.paintWarmLampGlow(ctx, 26, -6, 72, 0.30);

  c.drawBox(ctx, -17, -38, 14, 38, '#151e28');
  c.drawBox(ctx, 5, -38, 14, 38, '#151e28');
  ctx.fillStyle = '#0d1319';
  ctx.beginPath(); ctx.ellipse(-10, 1, 12, 5.5, 0, 0, Math.PI * 2); ctx.ellipse(13, 1, 12, 5.5, 0, 0, Math.PI * 2); ctx.fill();

  ctx.save();
  ctx.translate(0, -breath);
  var pc = ctx.createLinearGradient(-32, -126, 32, -32);
  pc.addColorStop(0, '#36526b'); pc.addColorStop(0.55, '#203347'); pc.addColorStop(1, '#111c28');
  ctx.fillStyle = pc; ctx.strokeStyle = '#0b1118'; ctx.lineWidth = 2.8;
  ctx.beginPath(); ctx.moveTo(-27, -124); ctx.lineTo(27, -124); ctx.quadraticCurveTo(35, -76, 32, -32); ctx.lineTo(-32, -32); ctx.quadraticCurveTo(-35, -76, -27, -124); ctx.closePath(); ctx.fill(); ctx.stroke();

  ctx.strokeStyle = 'rgba(250,214,142,0.65)'; ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.moveTo(25, -120); ctx.quadraticCurveTo(33, -76, 30, -35); ctx.stroke();

  for (var b = 0; b < 3; b++) { c.drawDisc(ctx, -6, -100 + b * 19, 3, '#e8ba5c'); c.drawDisc(ctx, 10, -100 + b * 19, 3, '#e8ba5c'); }
  ctx.fillStyle = '#9e3f2b'; ctx.strokeStyle = '#2e120c'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.roundRect(-20, -128, 40, 14, 6); ctx.fill(); ctx.stroke();

  c.drawDisc(ctx, 0, -146, 17, '#e4b391', '#1b1410', 2.2);
  ctx.fillStyle = '#d0d7dc'; ctx.strokeStyle = '#1b1410'; ctx.lineWidth = 2.2;
  ctx.beginPath(); ctx.moveTo(-15, -142); ctx.quadraticCurveTo(-17, -121, 0, -118); ctx.quadraticCurveTo(17, -121, 16, -142); ctx.quadraticCurveTo(0, -133, -15, -142); ctx.closePath(); ctx.fill(); ctx.stroke();

  ctx.fillStyle = '#1a2838'; ctx.strokeStyle = '#0c131b'; ctx.lineWidth = 2.2;
  ctx.beginPath(); ctx.arc(0, -155, 18, Math.PI, Math.PI * 2); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#101822'; ctx.beginPath(); ctx.roundRect(-20, -156, 42, 7, 3); ctx.fill();

  c.drawDisc(ctx, 7, -147, 2.4, '#1a1a1a');
  ctx.strokeStyle = '#d8dfe3'; ctx.lineWidth = 2.6;
  ctx.beginPath(); ctx.moveTo(1, -152); ctx.lineTo(13, -151); ctx.stroke();

  // Arm holding lantern OR returned Brass Fog-Bell
  ctx.save();
  ctx.translate(22, -104);
  var sw = Math.sin(time * 2.1) * 0.07;
  ctx.rotate(holdingBell ? -0.45 + sw * 1.7 : 0.08 + sw);
  ctx.fillStyle = '#273e54'; ctx.strokeStyle = '#0b121a'; ctx.lineWidth = 2.2;
  ctx.beginPath(); ctx.roundRect(-6, 0, 15, 38, 6); ctx.fill(); ctx.stroke();
  c.drawDisc(ctx, 2, 40, 6.2, '#e0ae8b');

  if (holdingBell) {
    ctx.translate(7, 40);
    c.paintWarmLampGlow(ctx, 0, 10, 44, 0.32);
    c.drawPoly(ctx, [[-6, -3], [-15, 19], [15, 19], [6, -3]], '#f6ce62', '#5c3a0b', 2.2);
    c.drawDisc(ctx, 0, 21, 4, '#fff3be');
  } else {
    ctx.translate(4, 46);
    c.paintWarmLampGlow(ctx, 0, 11, 78, 0.56);
    c.drawBox(ctx, -9, -3, 18, 5, '#2d2118');
    c.drawBox(ctx, -8, 2, 16, 19, '#ffe28c', '#38271b', 2.2);
    c.drawBox(ctx, -3, 5, 6, 12, '#fff9d6');
    c.drawBox(ctx, -9, 21, 18, 4, '#2d2118');
  }
  ctx.restore();
  ctx.restore();
  ctx.restore();
}

function drawMackerelCat(ctx, x, y, scale, time, fed) {
  var c = window.MARROW.artCore;
  ctx.save();
  ctx.translate(x, y); ctx.scale(scale, scale);
  var wag = Math.sin(time * (fed ? 4.2 : 2)) * (fed ? 12 : 6);
  var bob = fed ? Math.sin(time * 5.2) * 1.4 : 0;

  ctx.fillStyle = 'rgba(7,10,15,0.44)'; ctx.beginPath(); ctx.ellipse(0, 3, 26, 7, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#cf6f2e'; ctx.lineWidth = 7.5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-17, -6); ctx.quadraticCurveTo(-39, -18 + wag * 0.4, -32 + wag * 0.3, -37 + wag * 0.3); ctx.stroke();

  ctx.save(); ctx.translate(0, -bob);
  ctx.fillStyle = '#dc7e36'; ctx.strokeStyle = '#24140b'; ctx.lineWidth = 2.2;
  ctx.beginPath(); ctx.ellipse(0, -15, 22, 16, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#f6ecd9'; ctx.beginPath(); ctx.ellipse(10, -11, 10, 11, 0.2, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#8e4214'; ctx.lineWidth = 2.6;
  ctx.beginPath(); ctx.moveTo(-11, -26); ctx.lineTo(-7, -14); ctx.moveTo(-2, -28); ctx.lineTo(1, -16); ctx.stroke();

  c.drawDisc(ctx, 14, -32, 13, '#e3863d', '#24140b', 2.2);
  c.drawPoly(ctx, [[4, -40], [2, -52], [13, -43]], '#e3863d', '#24140b', 2.2);
  c.drawPoly(ctx, [[16, -43], [24, -52], [26, -38]], '#e3863d', '#24140b', 2.2);
  if (fed) {
    ctx.strokeStyle = '#24150c'; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.arc(11, -32, 3.4, Math.PI, Math.PI * 2); ctx.arc(20, -32, 3.4, Math.PI, Math.PI * 2); ctx.stroke();
  } else {
    c.drawDisc(ctx, 11, -32, 3.2, '#ffe26a'); c.drawDisc(ctx, 20, -32, 3.2, '#ffe26a');
    c.drawBox(ctx, 10.2, -34.4, 1.8, 4.8, '#18100a'); c.drawBox(ctx, 19.2, -34.4, 1.8, 4.8, '#18100a');
  }
  c.drawDisc(ctx, 16, -28, 2.1, '#e58e88');
  ctx.restore();
  ctx.restore();
}

function drawStarlingPacketBoat(ctx, x, y, scale, time, litBeacon) {
  var c = window.MARROW.artCore;
  ctx.save();
  ctx.translate(x, y + Math.sin(time * 2.1) * 2.5); ctx.scale(scale, scale);
  ctx.strokeStyle = litBeacon ? 'rgba(255,228,152,0.72)' : 'rgba(182,214,224,0.38)'; ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.moveTo(-48, 11); ctx.quadraticCurveTo(0, 17, 54, 11); ctx.stroke();
  c.drawPoly(ctx, [[-40, 0], [42, -3], [32, 11], [-32, 11]], '#182431', litBeacon ? '#f7d688' : '#7ea0b4', 1.8);
  c.drawBox(ctx, -18, -14, 32, 14, '#2d4152');
  c.drawBox(ctx, -4, -28, 10, 15, '#993e2e');
  c.drawBox(ctx, -4, -28, 10, 4, '#181e24');
  c.drawBox(ctx, -13, -10, 5, 5, '#ffe38e'); c.drawBox(ctx, -3, -10, 5, 5, '#ffe38e'); c.drawBox(ctx, 7, -10, 4, 5, '#ffe38e');
  c.drawDisc(ctx, 33, -4, 3.4, '#58f594');
  c.drawDisc(ctx, -31, -3, 2.8, '#ff6d59');
  ctx.restore();
}

window.MARROW.characters = {
  drawWrenCharacter: drawWrenCharacter,
  drawBramCharacter: drawBramCharacter,
  drawMackerelCat: drawMackerelCat,
  drawStarlingPacketBoat: drawStarlingPacketBoat,
};
