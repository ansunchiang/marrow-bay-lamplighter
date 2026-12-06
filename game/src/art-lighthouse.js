/* Offscreen painters for Lighthouse Base & Lamp Room, background cache, and live dynamic props. */
'use strict';

var M = window.MARROW = window.MARROW || {};

var cachedBackgrounds = {};

function paintLighthouseBaseScene(ctx, w, h) {
  var c = M.artCore, rng = c.createSeededRng(427913);
  c.paintSkyGradient(ctx, w, h, [[0, '#0c182a'], [0.34, '#172e48'], [0.64, '#2d516e'], [0.86, '#5e8096'], [1, '#8ba3ae']], rng, '112,150,178', '196,206,212');
  // Craggy basalt sea-stacks & painterly crashing surf foam on the left
  c.paintWaterSurface(ctx, 0, 260, 580, 250, '#1d384f', '#0d1c2b', '#d9ebf2', rng);
  c.drawPoly(ctx, [[22, 356], [62, 308], [94, 318], [134, 252], [164, 266], [198, 294], [252, 358]], '#17232f');
  c.drawPoly(ctx, [[134, 252], [154, 268], [176, 352], [126, 352]], '#263847');
  c.drawPoly(ctx, [[296, 368], [336, 326], [374, 340], [408, 372]], '#182532');
  c.paintGouacheStrokes(ctx, 12, 338, 415, 78, ['#e4f2f8', '#b8d7e6', '#ffffff'], 64, rng, { minLen: 12, maxLen: 40, thickness: 4, spread: 0.22, alphaMin: 0.22, alphaMax: 0.52 });
  c.paintFogBank(ctx, 0, 224, 620, 120, '168,198,214', 0.85, rng);

  // Curved salt-washed Lighthouse stone drum
  var dg = ctx.createLinearGradient(520, 0, 1085, 0);
  dg.addColorStop(0, '#5a6f7e'); dg.addColorStop(0.28, '#a6b4ba'); dg.addColorStop(0.55, '#cad2cc'); dg.addColorStop(0.84, '#6b7d87'); dg.addColorStop(1, '#313f4b');
  c.drawPoly(ctx, [[524, 514], [568, 0], [1038, 0], [1082, 514]], dg);
  ctx.strokeStyle = 'rgba(32,46,58,0.34)'; ctx.lineWidth = 2;
  for (var my = 38; my < 510; my += 36) { ctx.beginPath(); ctx.moveTo(558 - my * 0.06, my); ctx.quadraticCurveTo(800, my + 12, 1044 + my * 0.06, my); ctx.stroke(); }
  c.paintGouacheStrokes(ctx, 540, 0, 520, 500, ['#dae1db', '#7d909a', '#4f626f', '#b5ada0'], 140, rng, { minLen: 14, maxLen: 42, thickness: 7, alphaMin: 0.07, alphaMax: 0.17 });

  ctx.fillStyle = 'rgba(144,54,48,0.76)'; ctx.beginPath(); ctx.moveTo(562, 68); ctx.quadraticCurveTo(802, 86, 1042, 68); ctx.lineTo(1046, 128); ctx.quadraticCurveTo(802, 146, 558, 128); ctx.fill();
  ctx.fillStyle = '#1b2b3a'; ctx.strokeStyle = '#3c4c58'; ctx.lineWidth = 6; ctx.beginPath(); ctx.roundRect(764, 152, 68, 72, [34, 34, 4, 4]); ctx.fill(); ctx.stroke();

  c.paintPerspectiveFlagstones(ctx, 0, 492, w, h - 492, ['#354450', '#415360', '#2a3742', '#4c5e6b'], rng, [[680, 540, 175, 0.28]]);
  c.drawBox(ctx, 0, 488, w, 8, '#6f8594');

  // Watch-Door archway, porch lantern, Tide Lock plate & Storm-Box
  ctx.fillStyle = '#384854'; ctx.strokeStyle = '#18222b'; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(696, 250, 188, 250, [94, 94, 4, 4]); ctx.fill(); ctx.stroke();
  c.paintWarmLampGlow(ctx, 672, 294, 145, 0.62);
  c.drawBox(ctx, 662, 272, 20, 6, '#25211c'); c.drawBox(ctx, 664, 278, 16, 26, '#ffe08a', '#25211c', 2.5);
  ctx.fillStyle = '#2d4b4a'; ctx.strokeStyle = '#142224'; ctx.lineWidth = 3.5; ctx.beginPath(); ctx.roundRect(716, 270, 148, 226, [74, 74, 2, 2]); ctx.fill(); ctx.stroke();
  c.drawBox(ctx, 720, 336, 140, 12, '#755a39'); c.drawBox(ctx, 720, 434, 140, 12, '#755a39');
  ctx.fillStyle = '#cfa14b'; ctx.strokeStyle = '#3d2a12'; ctx.lineWidth = 2; c.drawRoundedRect(ctx, 756, 366, 68, 42, 6); ctx.fill(); ctx.stroke();
  for (var pin = 0; pin < 3; pin++) c.drawDisc(ctx, 772 + pin * 18, 387, 5, '#221a10');

  c.drawBox(ctx, 528, 492, 132, 14, 'rgba(8,13,20,0.45)');
  c.drawBox(ctx, 532, 418, 122, 78, '#47575e', '#182128', 3); c.drawBox(ctx, 526, 404, 134, 20, '#5c6e75', '#182128', 3); c.drawBox(ctx, 584, 418, 18, 22, '#dcae50');
  c.paintVignetteAndGrain(ctx, w, h, rng);
}

function paintLampRoomScene(ctx, w, h) {
  var c = M.artCore, rng = c.createSeededRng(538109);
  c.paintSkyGradient(ctx, w, h, [[0, '#091424'], [0.34, '#152d46'], [0.62, '#315873'], [0.82, '#7b929b'], [1, '#273e4f']], rng, '106,144,174', '186,198,204');
  for (var st = 0; st < 40; st++) c.drawDisc(ctx, rng() * w, 48 + rng() * 115, 1 + rng() * 1.5, 'rgba(250,244,218,0.72)');
  c.paintWaterSurface(ctx, 0, 252, w, 178, '#1b374d', '#0c1c2c', '#d8eaf0', rng);
  c.paintFogBank(ctx, 0, 224, w, 115, '166,198,214', 0.85, rng);

  // Glass lantern gallery mullions, parapet & floor
  c.drawBox(ctx, 0, 0, w, 46, '#18232b');
  [128, 358, 518, 762, 922, 1152].forEach(function (mx) { c.drawBox(ctx, mx - 8, 42, 16, 378, '#23313b'); c.drawBox(ctx, mx - 8, 42, 3, 378, 'rgba(238,204,134,0.28)'); });
  c.drawBox(ctx, 0, 412, w, 98, '#26343e'); c.drawBox(ctx, 0, 404, w, 14, '#3f525f'); c.drawBox(ctx, 0, 402, w, 5, '#c49642');

  var fg = ctx.createLinearGradient(0, 504, 0, h); fg.addColorStop(0, '#2c3a44'); fg.addColorStop(1, '#162028');
  c.drawBox(ctx, 0, 504, w, h - 504, fg);
  var fSegs = []; for (var gx = 160; gx < w; gx += 160) fSegs.push([640 + (gx - 640) * 0.72, 504, gx, h]);
  c.drawSegs(ctx, fSegs, 'rgba(204,172,112,0.22)', 2);

  // Brass Fresnel pedestal & dome cage
  var pg = ctx.createLinearGradient(572, 360, 708, 520);
  pg.addColorStop(0, '#5a4224'); pg.addColorStop(0.42, '#c89b4b'); pg.addColorStop(0.75, '#7c5a27'); pg.addColorStop(1, '#362614');
  c.drawPoly(ctx, [[574, 514], [596, 396], [684, 396], [706, 514]], pg, '#18110b', 3);
  c.drawDisc(ctx, 640, 456, 22, null, '#f2cc78', 2.5);
  c.drawSegs(ctx, [[618, 456, 662, 456], [640, 434, 640, 478]], '#f2cc78', 2.5);
  c.drawBox(ctx, 540, 376, 200, 24, '#9e742e', '#18110b', 3);
  ctx.fillStyle = '#7d5924'; ctx.strokeStyle = '#18110b'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(552, 168); ctx.quadraticCurveTo(640, 108, 728, 168); ctx.closePath(); ctx.fill(); ctx.stroke();
  c.drawBox(ctx, 616, 42, 48, 96, '#403224');
  c.drawBox(ctx, 556, 168, 168, 208, null, '#d4a64c', 5);
  c.drawSegs(ctx, [[608, 168, 608, 376], [672, 168, 672, 376]], '#d4a64c', 5);

  // Lectern & stairwell
  c.drawBox(ctx, 922, 424, 24, 90, '#4e331e', '#1e120a', 2.5); c.drawBox(ctx, 884, 502, 100, 14, '#4e331e', '#1e120a', 2.5);
  c.drawPoly(ctx, [[874, 392], [996, 374], [1004, 426], [882, 434]], '#4e331e', '#1e120a', 2.5);
  c.drawPoly(ctx, [[886, 394], [986, 380], [992, 418], [892, 424]], '#efe3c6');
  c.drawEllip(ctx, 1136, 514, 66, 20, '#151f26', '#8e6c36', 4);
  ctx.strokeStyle = '#c49642'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(1078, 512); ctx.lineTo(1078, 412); ctx.quadraticCurveTo(1136, 388, 1196, 412); ctx.lineTo(1196, 512); ctx.stroke();
  c.paintVignetteAndGrain(ctx, w, h, rng);
}

function buildSceneBackgrounds() {
  var h = M.artHarbour;
  var map = { quay: h.paintQuayScene, netloft: h.paintNetLoftScene, cliff: h.paintCliffPathScene, base: paintLighthouseBaseScene, lamproom: paintLampRoomScene };
  Object.keys(map).forEach(function (id) {
    var cv = document.createElement('canvas'); cv.width = 1280; cv.height = 640;
    map[id](cv.getContext('2d'), 1280, 640); cachedBackgrounds[id] = cv;
  });
  return cachedBackgrounds;
}

function getSceneBackground(sceneId) { if (!cachedBackgrounds[sceneId]) buildSceneBackgrounds(); return cachedBackgrounds[sceneId]; }

function renderDynamicSceneProps(ctx, state) {
  var f = state.flags, t = state.time, c = M.artCore;

  if (state.scene === 'quay') {
    if (!f.tookOilCan) M.items.paintItemIcon(ctx, 'oilcan', 656, 440, 58);
    if (!state.memory.bramAtBase) M.characters.drawBramCharacter(ctx, 862, 528, 0.96, -1, t, false);
    for (var g = 0; g < 8; g++) c.drawBox(ctx, 320 + g * 105 + Math.sin(t * 1.4 + g) * 10, 345 + (g % 3) * 28, 24, 2.5, 'rgba(255,226,160,' + (0.14 + 0.1 * Math.sin(t * 2.2 + g * 1.3)).toFixed(2) + ')');
  } else if (state.scene === 'netloft') {
    if (f.oiledWinch) c.drawDisc(ctx, 794, 348, 30, null, 'rgba(255,214,114,0.72)', 3.2);
    if (f.hoistedCrate) {
      M.items.paintItemIcon(ctx, 'crank', 808, 340, 48);
      c.drawBox(ctx, 692, 412, 86, 62, '#5c422c', '#1f140c', 2.5); c.drawBox(ctx, 700, 420, 70, 46, null, '#9a7e56', 3);
    }
    if (!f.tookSprat) {
      c.drawBox(ctx, 948, 366, 78, 32, '#7f939e', '#253138', 2.5); c.drawBox(ctx, 944, 356, 86, 12, '#b4c6cf', '#253138', 2.5);
      M.items.paintItemIcon(ctx, 'sprat', 990, 354, 42);
    }
    if (f.unlockedChest) { c.drawBox(ctx, 240, 396, 138, 16, '#402210'); c.drawBox(ctx, 232, 362, 154, 28, '#854c2a', '#1f120a', 2.5); }
    for (var dm = 0; dm < 14; dm++) c.drawDisc(ctx, 910 + ((dm * 73 + t * 8) % 310), 230 + ((dm * 47 + Math.sin(t + dm) * 18) % 240), 2, 'rgba(255,232,168,0.35)');
  } else if (state.scene === 'cliff') {
    if (!f.tookCrank) {
      c.drawDisc(ctx, 818, 460, f.fedMackerel ? 12 : 6, 'rgba(255,224,122,' + (0.55 + 0.35 * Math.sin(t * 4)).toFixed(2) + ')');
      if (f.fedMackerel) M.items.paintItemIcon(ctx, 'crank', 818, 458, 36);
    }
    M.characters.drawMackerelCat(ctx, f.fedMackerel ? 712 : 795, f.fedMackerel ? 502 : 422, 1, t, f.fedMackerel);
    var gx = ((t * 36) % 1420) - 70, gy = 124 + Math.sin(t * 2.4) * 14, wg = Math.sin(t * 6.2) * 8;
    ctx.strokeStyle = '#efe0c8'; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(gx - 14, gy + wg); ctx.quadraticCurveTo(gx - 6, gy - 6, gx, gy); ctx.quadraticCurveTo(gx + 6, gy - 6, gx + 14, gy + wg); ctx.stroke();
  } else if (state.scene === 'base') {
    if (f.unlockedLighthouse) {
      ctx.fillStyle = '#3b2c1a'; ctx.beginPath(); ctx.roundRect(722, 276, 136, 218, [68, 68, 2, 2]); ctx.fill();
      c.paintWarmLampGlow(ctx, 790, 396, 125, 0.55);
      ctx.strokeStyle = '#e6bd62'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(748, 490); ctx.quadraticCurveTo(800, 420, 838, 345); ctx.stroke();
    }
    if (f.tookWick) c.drawBox(ctx, 536, 404, 114, 16, '#243038');
    if (state.memory.bramAtBase) M.characters.drawBramCharacter(ctx, 358, 562, 1, 1, t, true);
  } else if (state.scene === 'lamproom') {
    var bx = f.lampLit ? Math.min(390, 245 + state.endingTimer * 26) : 245;
    if (f.lampLit) {
      [[42, 268], [76, 272], [112, 266], [462, 268]].forEach(function (pt) { c.paintWarmLampGlow(ctx, pt[0], pt[1], 18, 0.45); c.drawBox(ctx, pt[0] - 2, pt[1] - 2, 4, 4, '#ffe9a6'); });
      c.drawDisc(ctx, bx + 4, 282 - (t * 8) % 14, 7, 'rgba(248,244,230,0.42)');
      c.drawDisc(ctx, bx + 11, 273 - (t * 8) % 14, 5, 'rgba(248,244,230,0.28)');
    }
    M.characters.drawStarlingPacketBoat(ctx, bx, 318, f.lampLit ? 1.15 : 0.92, t, f.lampLit);
    c.drawBox(ctx, 560, 172, 46, 200, 'rgba(182,226,242,0.30)'); c.drawBox(ctx, 674, 172, 46, 200, 'rgba(182,226,242,0.30)');
    var rSegs = []; for (var sr = 192; sr <= 354; sr += 22) { rSegs.push([560, sr, 606, sr]); rSegs.push([674, sr, 720, sr]); }
    c.drawSegs(ctx, rSegs, 'rgba(255,250,228,0.35)', 1.6);

    if (f.placedPrism) {
      var lg = ctx.createLinearGradient(610, 172, 670, 372);
      lg.addColorStop(0, 'rgba(225,248,255,0.56)'); lg.addColorStop(0.5, 'rgba(255,232,166,0.62)'); lg.addColorStop(1, 'rgba(165,218,238,0.44)');
      c.drawBox(ctx, 610, 172, 60, 200, lg);
      for (var br = 14; br <= 52; br += 12) c.drawDisc(ctx, 640, 272, br, null, 'rgba(255,255,240,0.68)', 2);
    } else {
      c.drawBox(ctx, 610, 172, 60, 200, 'rgba(14,22,32,0.74)');
      ctx.strokeStyle = '#9ec6d8'; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(610, 218); ctx.lineTo(632, 246); ctx.lineTo(622, 286); ctx.lineTo(670, 318); ctx.stroke();
    }
    c.drawBox(ctx, 622, 326, 36, 44, f.pouredOil ? '#e0962c' : '#5e4b36', '#f2cd7a', 2);
    if (f.placedWick) c.drawBox(ctx, 634, 294, 12, 34, f.pouredOil ? '#ffda78' : '#eae0c8');

    if (f.lampLit) {
      var sw = Math.sin(t * 0.7) * 42;
      c.paintLightShaft(ctx, 640, 272, 0, 95 + sw * 0.5, 0, 440 + sw * 0.5, 'rgba(255,222,130,0.44)', 'rgba(255,194,78,0.04)');
      c.paintLightShaft(ctx, 640, 272, 0, 185 + sw * 0.5, 0, 345 + sw * 0.5, 'rgba(255,246,196,0.76)', 'rgba(255,216,118,0.14)');
      c.paintLightShaft(ctx, 640, 272, 1280, 125 - sw * 0.5, 1280, 380 - sw * 0.5, 'rgba(255,232,150,0.56)', 'rgba(255,200,92,0.08)');
      for (var wv = 0; wv < 9; wv++) c.drawBox(ctx, 155 + wv * 42, 336 + (wv % 3) * 14, 54 - wv * 3, 3, 'rgba(255,228,138,' + (0.46 - wv * 0.04).toFixed(2) + ')');
      c.paintWarmLampGlow(ctx, 640, 272, 295, 0.92);
      var rays = []; for (var ry = 0; ry < 12; ry++) { var a = (ry * Math.PI) / 6 + t * 0.18; rays.push([640 + Math.cos(a) * 38, 272 + Math.sin(a) * 38, 640 + Math.cos(a) * 78, 272 + Math.sin(a) * 78]); }
      c.drawSegs(ctx, rays, 'rgba(255,248,205,0.45)', 2.5);
      c.drawDisc(ctx, 640, 272, 34 + Math.sin(t * 8) * 2.5, '#fffbe0');
    }
  }
}

M.artScenes = {
  buildSceneBackgrounds: buildSceneBackgrounds, getSceneBackground: getSceneBackground,
  paintLighthouseBaseScene: paintLighthouseBaseScene, paintLampRoomScene: paintLampRoomScene,
  renderDynamicSceneProps: renderDynamicSceneProps,
};
