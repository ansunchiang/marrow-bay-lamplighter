/* Offscreen painters for Marrow Quay, Harbour-Master's Net Loft, and Foggy Cliff Path. */
'use strict';

window.MARROW = window.MARROW || {};

function paintQuayScene(ctx, w, h) {
  var c = window.MARROW.artCore, rng = c.createSeededRng(104729);
  c.paintSkyGradient(ctx, w, h, [[0, '#101d2d'], [0.26, '#1c344a'], [0.52, '#365a72'], [0.72, '#718d98'], [0.85, '#cf9d6c'], [1, '#62524c']], rng, '132,168,192', '238,178,120');

  var moon = ctx.createRadialGradient(805, 112, 8, 805, 112, 140);
  moon.addColorStop(0, 'rgba(255,244,212,0.72)'); moon.addColorStop(0.24, 'rgba(232,224,198,0.26)'); moon.addColorStop(1, 'rgba(182,206,220,0)');
  c.drawDisc(ctx, 805, 112, 140, moon); c.drawDisc(ctx, 805, 112, 14, 'rgba(255,248,224,0.86)');

  // Distant layered headlands & dark Marrow Lighthouse landmark
  ctx.fillStyle = '#2c4456'; ctx.beginPath(); ctx.moveTo(220, 304); ctx.quadraticCurveTo(420, 248, 635, 282); ctx.quadraticCurveTo(845, 250, 1040, 276); ctx.lineTo(1280, 290); ctx.lineTo(1280, 336); ctx.lineTo(220, 336); ctx.fill();
  // Closer promontory bluff holding dark Lighthouse + breaking shoreline foam
  ctx.fillStyle = '#1e303e'; ctx.beginPath(); ctx.moveTo(760, 308); ctx.quadraticCurveTo(920, 246, 1045, 232); ctx.quadraticCurveTo(1165, 224, 1280, 266); ctx.lineTo(1280, 336); ctx.lineTo(760, 336); ctx.fill();
  c.paintGouacheStrokes(ctx, 770, 244, 490, 62, ['#2b4152', '#172531', '#385162'], 48, rng, { minLen: 14, maxLen: 36, thickness: 5, alphaMin: 0.16, alphaMax: 0.34 });
  ctx.strokeStyle = 'rgba(222,238,244,0.36)'; ctx.lineWidth = 2.6;
  ctx.beginPath(); ctx.moveTo(758, 309); ctx.quadraticCurveTo(940, 298, 1265, 312); ctx.stroke();

  var lx = 988;
  c.drawPoly(ctx, [[lx - 22, 244], [lx - 13, 122], [lx + 13, 122], [lx + 22, 244]], '#253848');
  c.drawPoly(ctx, [[lx - 13, 122], [lx - 5, 122], [lx - 10, 244], [lx - 22, 244]], 'rgba(182,208,220,0.25)');
  c.drawBox(ctx, lx - 15, 152, 30, 14, 'rgba(134,54,48,0.60)');
  c.drawBox(ctx, lx - 19, 117, 38, 6, '#192633');
  c.drawBox(ctx, lx - 12, 97, 24, 20, '#2c4152', '#14202b', 2);
  ctx.fillStyle = '#192734'; ctx.beginPath(); ctx.moveTo(lx - 16, 97); ctx.quadraticCurveTo(lx, 78, lx + 16, 97); ctx.fill();
  c.drawSegs(ctx, [[lx, 85, lx, 72]], '#7e97a6', 1.6);

  // Harbour water, moon shimmer & fog
  c.paintWaterSurface(ctx, 220, 294, w - 220, 168, '#284558', '#152734', '#f0bf72', rng);
  for (var mr = 0; mr < 14; mr++) { var rw = 16 + mr * 4; c.drawBox(ctx, 805 - rw * 0.5 + Math.sin(mr) * 5, 300 + mr * 9, rw, 2.5, 'rgba(242,232,198,' + (0.24 - mr * 0.014).toFixed(3) + ')'); }
  c.paintFogBank(ctx, 220, 250, 1060, 105, '192,214,224', 0.85, rng);

  // Pilings & moored skiff
  [486, 672, 774, 964].forEach(function (px) { c.drawBox(ctx, px, 362, 18, 96, '#2d221c'); c.drawBox(ctx, px, 362, 5, 96, '#5c4b3f'); c.drawBox(ctx, px, 426, 18, 16, '#3d5442'); });
  ctx.strokeStyle = '#7f6c52'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(498, 382); ctx.quadraticCurveTo(585, 412, 678, 382); ctx.stroke();
  ctx.fillStyle = '#2b2320'; ctx.strokeStyle = '#8598a4'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(514, 396); ctx.quadraticCurveTo(586, 422, 666, 392); ctx.lineTo(652, 420); ctx.quadraticCurveTo(586, 438, 528, 418); ctx.closePath(); ctx.fill(); ctx.stroke();
  c.drawSegs(ctx, [[584, 398, 584, 316]], '#57463b', 4);
  c.drawPoly(ctx, [[586, 326], [618, 384], [586, 386]], '#9c6848');

  // Perspective wet granite quay deck with warm lantern pools
  c.paintPerspectiveFlagstones(ctx, 0, 450, w, h - 450, ['#3d4e5b', '#485b68', '#33424e', '#526572', '#394852'], rng, [[158, 525, 190, 0.34], [850, 535, 130, 0.28], [1110, 500, 120, 0.24]]);
  c.drawBox(ctx, 0, 444, w, 10, '#748a97'); c.drawBox(ctx, 0, 454, w, 5, '#17222b');

  // Net Loft shed, shingled roof, hanging buoy, warm glowing window & interior silhouette
  c.paintTimberPlanks(ctx, 0, 134, 304, 338, ['#3c2e26', '#4a3a30', '#30241e', '#534136'], rng, true);
  c.drawBox(ctx, 0, 422, 304, 34, '#36434d'); c.drawBox(ctx, 0, 420, 304, 4, '#5a6e7a');
  c.drawBox(ctx, 36, 48, 42, 60, '#3c4954'); c.drawBox(ctx, 32, 44, 50, 8, '#25313c');
  c.drawPoly(ctx, [[0, 82], [332, 136], [324, 154], [0, 136]], '#1f2b36', '#7e97a8', 2);
  c.drawBox(ctx, 0, 136, 304, 14, 'rgba(10,12,16,0.42)');
  // Hanging rope coil & painted life-buoy accent on shed siding
  c.drawDisc(ctx, 34, 348, 17, null, '#a88a5e', 5);
  c.drawDisc(ctx, 34, 348, 11, null, '#8c6f46', 4);
  c.paintWarmLampGlow(ctx, 108, 260, 185, 0.66);
  c.drawBox(ctx, 64, 214, 88, 90, '#ffd478', '#2b1e17', 5); c.drawBox(ctx, 74, 224, 68, 70, '#fff3c4');
  // Soft warm silhouette of hanging lamp & bottle inside Net Loft window
  c.drawBox(ctx, 94, 224, 28, 12, 'rgba(150,86,32,0.34)'); c.drawBox(ctx, 82, 272, 14, 22, 'rgba(130,74,28,0.32)');
  c.drawSegs(ctx, [[108, 214, 108, 304], [64, 259, 152, 259]], '#2b1e17', 5);
  c.drawBox(ctx, 58, 304, 100, 10, '#5c4638');
  c.paintLightShaft(ctx, 70, 314, 18, 565, 248, 565, 'rgba(255,206,114,0.34)', 'rgba(255,186,82,0)');

  // Arched Net Loft Door & signboard
  ctx.fillStyle = '#543825'; ctx.strokeStyle = '#1c130d'; ctx.lineWidth = 3.5;
  ctx.beginPath(); ctx.roundRect(178, 252, 94, 200, [28, 28, 2, 2]); ctx.fill(); ctx.stroke();
  c.drawSegs(ctx, [[209, 256, 209, 450], [240, 256, 240, 450]], '#2b1c12', 2);
  c.drawBox(ctx, 198, 272, 54, 15, '#ffcf70');
  c.drawDisc(ctx, 252, 362, 8.5, null, '#ebc05c', 3.2);
  c.drawBox(ctx, 166, 212, 118, 28, '#211813', '#cfa460', 1.8);
  ctx.fillStyle = '#f2dcb0'; ctx.font = 'bold 16px Georgia, serif'; ctx.fillText('NET LOFT', 184, 232);

  // Chalked Tide-Board
  c.drawBox(ctx, 352, 308, 12, 148, '#38291f'); c.drawBox(ctx, 436, 308, 12, 148, '#38291f');
  c.drawBox(ctx, 342, 290, 118, 92, '#1d2b35', '#856748', 5); c.drawBox(ctx, 334, 281, 134, 12, '#4c392c');
  ctx.strokeStyle = '#efe9d6'; ctx.lineWidth = 2.2;
  ctx.beginPath(); ctx.moveTo(356, 314); ctx.quadraticCurveTo(372, 306, 388, 314); ctx.quadraticCurveTo(404, 322, 420, 314); ctx.stroke();
  c.drawSegs(ctx, [[356, 338, 414, 338], [356, 358, 440, 358]], '#efe9d6', 2.2);
  c.drawDisc(ctx, 432, 332, 8.5, '#fae198'); c.drawDisc(ctx, 436, 331, 7.5, '#1d2b35');

  // Oak herring barrel & iron bollard
  c.drawEllip(ctx, 656, 538, 56, 15, 'rgba(6,11,17,0.48)');
  var bg = ctx.createLinearGradient(612, 456, 700, 534);
  bg.addColorStop(0, '#855635'); bg.addColorStop(0.5, '#5f3a22'); bg.addColorStop(1, '#311d11');
  ctx.fillStyle = bg; ctx.strokeStyle = '#1b110a'; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.moveTo(618, 458); ctx.quadraticCurveTo(605, 496, 618, 534); ctx.lineTo(694, 534); ctx.quadraticCurveTo(707, 496, 694, 458); ctx.closePath(); ctx.fill(); ctx.stroke();
  c.drawEllip(ctx, 656, 458, 38, 10, '#734b2e', '#1b110a', 2.5);
  ctx.strokeStyle = '#2d3740'; ctx.lineWidth = 4.5;
  ctx.beginPath(); ctx.moveTo(614, 478); ctx.quadraticCurveTo(656, 488, 698, 478); ctx.moveTo(614, 514); ctx.quadraticCurveTo(656, 524, 698, 514); ctx.stroke();

  ctx.fillStyle = '#212d37'; ctx.strokeStyle = '#758c9c'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.roundRect(920, 468, 34, 58, 8); ctx.fill(); ctx.stroke();
  c.drawEllip(ctx, 937, 468, 22, 8, '#2f3e4b', '#758c9c', 2);
  ctx.strokeStyle = '#b4966b'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.arc(937, 502, 22, 0.2, Math.PI * 0.9); ctx.arc(937, 512, 24, 0.1, Math.PI * 0.95); ctx.stroke();

  // Craggy granite Cliff steps, coastal heather tufts, iron handrail & lantern post
  ctx.fillStyle = '#26333f'; ctx.beginPath(); ctx.moveTo(1038, 464); ctx.quadraticCurveTo(1092, 396, 1148, 344); ctx.quadraticCurveTo(1210, 294, 1280, 276); ctx.lineTo(1280, 578); ctx.lineTo(1034, 578); ctx.fill();
  c.paintGouacheStrokes(ctx, 1052, 296, 226, 270, ['#3d4e5b', '#4d6157', '#614d63', '#23303a', '#7c8f9b'], 95, rng, { minLen: 10, maxLen: 26, thickness: 5.5, spread: 0.7, alphaMin: 0.2, alphaMax: 0.44 });
  for (var st = 0; st < 6; st++) {
    var stx = 1068 + st * 32, sty = 488 - st * 28;
    ctx.fillStyle = st % 2 === 0 ? '#5b6f7c' : '#4a5c68'; ctx.strokeStyle = '#1b242d'; ctx.lineWidth = 2;
    c.drawRoundedRect(ctx, stx, sty, 124, 19, 4); ctx.fill(); ctx.stroke();
    c.drawBox(ctx, stx + 4, sty + 2, 116, 3.5, 'rgba(218,232,240,0.45)');
  }
  c.drawSegs(ctx, [[1064, 434, 1252, 286], [1072, 432, 1072, 488], [1166, 358, 1166, 404], [1248, 290, 1248, 340]], '#202830', 4);
  c.drawBox(ctx, 1086, 248, 14, 214, '#2f231b'); c.drawBox(ctx, 1086, 254, 48, 10, '#2f231b');
  c.paintWarmLampGlow(ctx, 1126, 290, 130, 0.62);
  c.drawBox(ctx, 1118, 274, 16, 26, '#ffdf8c', '#241b15', 2.5);
  c.paintVignetteAndGrain(ctx, w, h, rng);
}

function paintNetLoftScene(ctx, w, h) {
  var c = window.MARROW.artCore, rng = c.createSeededRng(208391);
  c.paintTimberPlanks(ctx, 0, 0, w, 476, ['#4e3422', '#5c3f28', '#402a1b', '#66462e', '#372316'], rng, true);
  c.drawBox(ctx, 0, 0, w, 58, '#25170e');
  for (var bx = 86; bx < w; bx += 224) {
    c.drawBox(ctx, bx, 0, 32, 476, '#331f12'); c.drawBox(ctx, bx + 26, 0, 6, 476, 'rgba(255,212,138,0.08)');
    c.drawSegs(ctx, [[bx + 16, 126, bx + 82, 54]], '#2d1b10', 14);
  }

  // Harbour fog window
  var wg = ctx.createLinearGradient(502, 112, 502, 262);
  wg.addColorStop(0, '#183047'); wg.addColorStop(0.55, '#426b84'); wg.addColorStop(1, '#a9b5b4');
  c.drawBox(ctx, 502, 112, 180, 150, wg); c.drawBox(ctx, 606, 158, 14, 72, 'rgba(28,46,62,0.45)');
  c.paintLightShaft(ctx, 502, 262, 405, 575, 760, 575, 'rgba(138,194,222,0.17)', 'rgba(138,194,222,0)');
  c.drawBox(ctx, 502, 112, 180, 150, null, '#29190f', 9);
  c.drawSegs(ctx, [[592, 112, 592, 262], [502, 187, 682, 187]], '#29190f', 4.5);
  c.drawBox(ctx, 492, 262, 200, 12, '#4e331f');

  // Plank floor & cellar trapdoor
  c.paintTimberPlanks(ctx, 0, 476, w, h - 476, ['#49311e', '#583b25', '#3b2616', '#63442b'], rng, false);
  c.drawBox(ctx, 0, 472, w, 10, '#1e120a');
  var fSegs = []; for (var fx = 120; fx < w; fx += 130) fSegs.push([640 + (fx - 640) * 0.78, 478, fx, h]);
  c.drawSegs(ctx, fSegs, 'rgba(14,8,4,0.24)', 2);
  c.drawBox(ctx, 634, 492, 196, 68, '#170f09', '#855c3a', 4);
  for (var s = 0; s < 5; s++) c.drawBox(ctx, 644, 500 + s * 11.5, 176, 6, '#3c2617');

  // Nets & sea-glass floats
  ctx.strokeStyle = 'rgba(138,162,128,0.52)'; ctx.lineWidth = 1.8;
  for (var n = 0; n < 13; n++) { ctx.beginPath(); ctx.moveTo(212 + n * 18, 96); ctx.quadraticCurveTo(270 + n * 15, 224, 396 + n * 7, 120); ctx.stroke(); }
  for (var cr = 0; cr < 7; cr++) { ctx.beginPath(); ctx.moveTo(226, 124 + cr * 14); ctx.quadraticCurveTo(324, 178 + cr * 12, 438, 118 + cr * 12); ctx.stroke(); }
  [[276, 190, '#62b6a2'], [334, 212, '#e8ae54'], [392, 180, '#6eaec4']].forEach(function (fl) {
    c.drawDisc(ctx, fl[0], fl[1], 19, fl[2], '#2c3d38', 2); c.drawDisc(ctx, fl[0] - 6, fl[1] - 6, 5.5, 'rgba(255,255,244,0.52)');
  });

  // Door & Orin's Cedar Tool Chest
  c.drawBox(ctx, 54, 208, 118, 274, '#3d281a', '#1b110a', 4);
  c.drawBox(ctx, 78, 232, 70, 56, '#537e96', '#1b110a', 4); c.drawDisc(ctx, 152, 355, 7.5, '#e8bd62');
  c.drawBox(ctx, 228, 488, 162, 14, 'rgba(10,6,4,0.48)');
  c.drawBox(ctx, 236, 404, 146, 90, '#6e3d21', '#1f120a', 3); c.drawBox(ctx, 232, 392, 154, 24, '#89502d', '#1f120a', 3);
  c.drawBox(ctx, 236, 392, 12, 102, '#dfa94a'); c.drawBox(ctx, 370, 392, 12, 102, '#dfa94a');
  c.drawBox(ctx, 298, 408, 22, 26, '#dfa94a'); c.drawDisc(ctx, 309, 422, 4, '#1c120b');

  // Seized Rope Winch
  c.drawBox(ctx, 666, 268, 22, 212, '#3b2416', '#1c1009', 2.4); c.drawBox(ctx, 784, 268, 22, 212, '#3b2416', '#1c1009', 2.4);
  c.drawBox(ctx, 654, 262, 166, 24, '#3b2416', '#1c1009', 2.4); c.drawBox(ctx, 688, 326, 96, 48, '#a88b61', '#1c1009', 2.4);
  var rSegs = []; for (var r = 0; r < 8; r++) rSegs.push([695 + r * 12, 326, 695 + r * 12, 374]);
  c.drawSegs(ctx, rSegs, '#6c5230', 3);
  ctx.save(); ctx.translate(794, 348); ctx.fillStyle = '#6e3a24';
  for (var gt = 0; gt < 12; gt++) { ctx.save(); ctx.rotate((gt * Math.PI) / 6); ctx.fillRect(-5, -36, 10, 10); ctx.restore(); }
  c.drawDisc(ctx, 0, 0, 29, '#6e3a24', '#bd6a3e', 3); c.drawBox(ctx, -7, -7, 14, 14, '#251710'); ctx.restore();
  c.drawSegs(ctx, [[736, 374, 736, 514]], '#b99c6e', 6.5);

  // Hanging copper lamp, cozy workshop wall charts/shelf & oak workbench
  // Wall-mounted wooden tool shelf, glowing sea-glass bottles & pinned Marrow Bay nautical chart!
  c.drawBox(ctx, 904, 144, 116, 86, '#e2cfa8', '#5c4128', 2.5);
  c.drawSegs(ctx, [[918, 164, 1004, 164], [924, 188, 996, 178], [920, 208, 988, 214]], '#6e5236', 1.6);
  c.drawDisc(ctx, 956, 184, 12, null, '#a84832', 1.8);
  c.drawBox(ctx, 1138, 174, 116, 12, '#3d2515', '#1c1008', 2);
  [[1156, 146, '#6cbba6'], [1180, 140, '#e8ae4a'], [1206, 148, '#7eb4cc'], [1228, 144, '#c7724a']].forEach(function (bt) {
    c.drawBox(ctx, bt[0], bt[1], 14, 28, bt[2], '#241a12', 1.6);
    c.drawBox(ctx, bt[0] + 4, bt[1] - 7, 6, 7, bt[2]);
  });
  c.drawDisc(ctx, 886, 306, 22, null, '#a38252', 6); c.drawDisc(ctx, 886, 306, 14, null, '#7e6038', 4);
  c.paintWarmLampGlow(ctx, 1082, 238, 285, 0.68);
  c.paintLightShaft(ctx, 1082, 224, 835, 575, 1280, 575, 'rgba(255,212,124,0.28)', 'rgba(255,188,82,0)');
  c.drawSegs(ctx, [[1082, 0, 1082, 194]], '#1f150e', 3);
  ctx.fillStyle = '#ba6734'; ctx.strokeStyle = '#2b160a'; ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.moveTo(1038, 224); ctx.quadraticCurveTo(1082, 176, 1126, 224); ctx.closePath(); ctx.fill(); ctx.stroke();
  c.drawEllip(ctx, 1082, 226, 26, 8, '#fff3be');
  c.drawBox(ctx, 894, 396, 336, 26, '#6c472c', '#21140b', 3);
  c.drawBox(ctx, 916, 422, 24, 112, '#472d1b'); c.drawBox(ctx, 1188, 422, 24, 112, '#472d1b'); c.drawBox(ctx, 928, 476, 270, 14, '#472d1b');
  c.drawBox(ctx, 956, 450, 62, 28, '#5a3a22', '#20130a', 2); c.drawBox(ctx, 1028, 444, 48, 34, '#6e492b', '#20130a', 2);
  ctx.fillStyle = 'rgba(220,242,248,0.38)'; ctx.strokeStyle = '#f5eed8'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.roundRect(1108, 330, 34, 66, 10); ctx.fill(); ctx.stroke();
  c.drawBox(ctx, 1156, 376, 54, 20, '#e5cc9c', '#6b4a26', 2);
  c.drawSegs(ctx, [[1056, 394, 1084, 372], [1084, 372, 1094, 394]], '#d6a950', 3);
  c.paintVignetteAndGrain(ctx, w, h, rng);
}

function paintCliffPathScene(ctx, w, h) {
  var c = window.MARROW.artCore, rng = c.createSeededRng(319207);
  c.paintSkyGradient(ctx, w, h, [[0, '#1b203b'], [0.3, '#363a62'], [0.56, '#6d5c7c'], [0.76, '#b87d72'], [1, '#e5b178']], rng, '156,140,184', '242,182,128');
  c.paintWaterSurface(ctx, 0, 306, w, 178, '#3a4b68', '#1b273c', '#f5c282', rng);
  c.paintWarmLampGlow(ctx, 132, 366, 56, 0.56); c.paintWarmLampGlow(ctx, 204, 378, 42, 0.44);
  c.drawBox(ctx, 128, 362, 8, 7, '#ffe9a8'); c.drawBox(ctx, 200, 374, 6, 6, '#ffe9a8'); c.drawBox(ctx, 162, 374, 5, 5, '#ffe9a8');

  // Headland & distant lighthouse silhouette
  ctx.fillStyle = '#252840'; ctx.beginPath(); ctx.moveTo(640, 368); ctx.quadraticCurveTo(880, 290, 1085, 232); ctx.quadraticCurveTo(1195, 212, 1280, 240); ctx.lineTo(1280, 500); ctx.lineTo(540, 500); ctx.fill();
  var tx = 1130;
  c.drawPoly(ctx, [[tx - 32, 248], [tx - 19, 68], [tx + 19, 68], [tx + 32, 248]], '#333854');
  c.drawBox(ctx, tx - 23, 112, 46, 20, 'rgba(164,72,66,0.55)'); c.drawBox(ctx, tx - 24, 42, 48, 26, '#4a5070');
  ctx.fillStyle = '#25293e'; ctx.beginPath(); ctx.moveTo(tx - 30, 42); ctx.quadraticCurveTo(tx, 14, tx + 30, 42); ctx.fill();
  c.paintFogBank(ctx, 0, 275, 920, 110, '204,186,210', 0.85, rng);

  // Heather hillside & slate coastal path
  ctx.fillStyle = '#333940'; ctx.beginPath(); ctx.moveTo(0, 444); ctx.quadraticCurveTo(350, 396, 700, 426); ctx.quadraticCurveTo(960, 410, 1280, 352); ctx.lineTo(1280, h); ctx.lineTo(0, h); ctx.fill();
  c.paintGouacheStrokes(ctx, 0, 398, w, 132, ['#644d72', '#4c5f50', '#87607e', '#3a4841', '#b57b92'], 220, rng, { minLen: 10, maxLen: 26, thickness: 5.5, angle: -0.25, spread: 0.9, alphaMin: 0.24, alphaMax: 0.54 });
  ctx.fillStyle = '#5a6570'; ctx.beginPath(); ctx.moveTo(0, 558); ctx.quadraticCurveTo(380, 486, 760, 496); ctx.quadraticCurveTo(1020, 498, 1280, 426); ctx.lineTo(1280, 640); ctx.lineTo(0, 640); ctx.fill();
  c.paintGouacheStrokes(ctx, 0, 486, w, 154, ['#75828e', '#46505b', '#8e98a1', '#38414b'], 175, rng, { minLen: 16, maxLen: 44, thickness: 7.5, angle: -0.04, spread: 0.18, alphaMin: 0.2, alphaMax: 0.44 });

  // Gnarled hawthorn & clustered foliage
  ctx.strokeStyle = '#251d24'; ctx.lineCap = 'round'; ctx.lineWidth = 17;
  ctx.beginPath(); ctx.moveTo(352, 466); ctx.quadraticCurveTo(334, 384, 366, 314); ctx.quadraticCurveTo(395, 260, 448, 244); ctx.stroke();
  ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(354, 356); ctx.quadraticCurveTo(310, 314, 276, 294); ctx.moveTo(378, 304); ctx.quadraticCurveTo(416, 286, 452, 280); ctx.moveTo(358, 326); ctx.quadraticCurveTo(344, 276, 320, 260); ctx.stroke();
  [[318, 276, 52], [386, 248, 66], [442, 264, 52], [284, 292, 38]].forEach(function (cl) {
    for (var d = 0; d < 26; d++) {
      var a = rng() * Math.PI * 2, rad = rng() * cl[2], dx = cl[0] + Math.cos(a) * rad * 1.25, dy = cl[1] + Math.sin(a) * rad * 0.62;
      ctx.fillStyle = dy < cl[1] - 6 ? (d % 3 === 0 ? '#8c725e' : '#4a6054') : (d % 2 === 0 ? '#273836' : '#354942');
      ctx.beginPath(); ctx.ellipse(dx, dy, 10 + rng() * 11, 5 + rng() * 6, -0.25, 0, Math.PI * 2); ctx.fill();
    }
  });

  // Mossy Dry-Stone Cairn & guidepost
  c.drawEllip(ctx, 814, 496, 88, 16, 'rgba(10,12,18,0.45)');
  [[742, 456, 74, 38, '#54606b'], [814, 458, 68, 36, '#48535d'], [756, 422, 62, 34, '#606d78'], [818, 426, 56, 32, '#515e69'], [774, 394, 72, 30, '#6c7a85']].forEach(function (sb) {
    ctx.fillStyle = sb[4]; ctx.strokeStyle = '#242b33'; ctx.lineWidth = 2.5;
    c.drawRoundedRect(ctx, sb[0], sb[1], sb[2], sb[3], 11); ctx.fill(); ctx.stroke();
    c.drawBox(ctx, sb[0] + 8, sb[1] + 2, sb[2] * 0.48, 7, 'rgba(116,152,92,0.45)');
  });
  ctx.fillStyle = '#151921'; c.drawRoundedRect(ctx, 796, 444, 44, 32, 6); ctx.fill();
  c.drawBox(ctx, 1088, 342, 14, 138, '#382a24');
  c.drawPoly(ctx, [[1078, 356], [1176, 356], [1196, 370], [1176, 384], [1078, 384]], '#5e4738');
  ctx.fillStyle = '#f2deb8'; ctx.font = 'bold 16px Georgia, serif'; ctx.fillText('TOWER', 1094, 376);
  c.paintVignetteAndGrain(ctx, w, h, rng);
}

window.MARROW.artHarbour = { paintQuayScene: paintQuayScene, paintNetLoftScene: paintNetLoftScene, paintCliffPathScene: paintCliffPathScene };
