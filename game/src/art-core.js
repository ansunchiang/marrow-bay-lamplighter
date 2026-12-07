/* Seeded PRNG and painterly oil-and-gouache drawing primitives. */
'use strict';

var M = window.MARROW = window.MARROW || {};

function createSeededRng(seed) {
  var s = seed >>> 0;
  return function nextFloat() {
    s = (s + 0x6d2b79f5) >>> 0;
    var t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function drawRoundedRect(ctx, x, y, w, h, r) {
  var rad = Math.min(r, w * 0.5, h * 0.5);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad);
  ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad);
  ctx.arcTo(x, y, x + w, y, rad);
  ctx.closePath();
}

function drawPill(ctx, x, y, w, h, r, fill, stroke, lw) {
  drawRoundedRect(ctx, x, y, w, h, r);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw || 2; ctx.stroke(); }
}

function drawPoly(ctx, pts, fill, stroke, lw) {
  ctx.beginPath();
  ctx.moveTo(pts[0][0], pts[0][1]);
  for (var i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
  ctx.closePath();
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw || 2; ctx.stroke(); }
}

function drawBox(ctx, x, y, w, h, fill, stroke, lw) {
  if (fill) { ctx.fillStyle = fill; ctx.fillRect(x, y, w, h); }
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw || 2; ctx.strokeRect(x, y, w, h); }
}

function drawDisc(ctx, x, y, r, fill, stroke, lw) {
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw || 2; ctx.stroke(); }
}

function drawEllip(ctx, x, y, rx, ry, fill, stroke, lw) {
  ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw || 2; ctx.stroke(); }
}

function drawSegs(ctx, segs, stroke, lw) {
  ctx.strokeStyle = stroke; ctx.lineWidth = lw || 2;
  ctx.beginPath();
  for (var i = 0; i < segs.length; i++) { ctx.moveTo(segs[i][0], segs[i][1]); ctx.lineTo(segs[i][2], segs[i][3]); }
  ctx.stroke();
}

function linGrad(ctx, x1, y1, x2, y2, stops) {
  var g = ctx.createLinearGradient(x1, y1, x2, y2);
  for (var i = 0; i < stops.length; i++) g.addColorStop(stops[i][0], stops[i][1]);
  return g;
}

function paintSkyGradient(ctx, w, h, stops, rng, cloudTopRgb, cloudWarmRgb) {
  ctx.fillStyle = linGrad(ctx, 0, 0, 0, h, stops); ctx.fillRect(0, 0, w, h);
  ctx.save();
  if ('filter' in ctx) ctx.filter = 'blur(14px)';
  var tc = cloudTopRgb || '146,178,200', wc = cloudWarmRgb || '236,184,128';
  for (var c = 0; c < 32; c++) {
    var cy = 20 + rng() * (h * 0.44);
    ctx.fillStyle = 'rgba(' + (cy > h * 0.25 ? wc : tc) + ',' + (0.08 + rng() * 0.12).toFixed(3) + ')';
    ctx.beginPath(); ctx.ellipse(-60 + rng() * (w + 120), cy, 95 + rng() * 200, 18 + rng() * 36, (rng() - 0.5) * 0.12, 0, Math.PI * 2); ctx.fill();
  }
  ctx.filter = 'none'; ctx.lineCap = 'round';
  for (var b = 0; b < 38; b++) {
    var bx = rng() * w, by = h * 0.12 + rng() * (h * 0.34), len = 36 + rng() * 94;
    ctx.strokeStyle = 'rgba(' + (by > h * 0.3 ? '244,198,144,' + (0.04 + rng() * 0.07).toFixed(3) : '184,212,228,' + (0.03 + rng() * 0.06).toFixed(3)) + ')';
    ctx.lineWidth = 4 + rng() * 7;
    ctx.beginPath(); ctx.moveTo(bx, by); ctx.quadraticCurveTo(bx + len * 0.5, by - 4 + rng() * 8, bx + len, by + (rng() - 0.5) * 4); ctx.stroke();
  }
  ctx.restore();
}

function paintGouacheStrokes(ctx, x, y, w, h, colors, count, rng, opts) {
  var o = opts || {}, minL = o.minLen || 14, maxL = o.maxLen || 38, th = o.thickness || 5.5;
  var ba = o.angle || 0, sp = o.spread !== undefined ? o.spread : 0.25, aMin = o.alphaMin || 0.1, aMax = o.alphaMax || 0.26;
  ctx.save(); ctx.lineCap = 'round';
  for (var i = 0; i < count; i++) {
    var sx = x + rng() * w, sy = y + rng() * h, len = minL + rng() * (maxL - minL), ang = ba + (rng() - 0.5) * sp;
    ctx.strokeStyle = colors[Math.floor(rng() * colors.length)];
    ctx.globalAlpha = aMin + rng() * (aMax - aMin); ctx.lineWidth = th * (0.65 + rng() * 0.75);
    ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(sx + Math.cos(ang) * len, sy + Math.sin(ang) * len); ctx.stroke();
  }
  ctx.restore();
}

function paintFogBank(ctx, x, y, w, h, colorRgb, density, rng) {
  ctx.save();
  if ('filter' in ctx) ctx.filter = 'blur(16px)';
  for (var i = 0, n = Math.max(10, Math.floor(density * 24)); i < n; i++) {
    ctx.fillStyle = 'rgba(' + colorRgb + ',' + ((0.06 + rng() * 0.11) * density).toFixed(3) + ')';
    ctx.beginPath(); ctx.ellipse(x + rng() * w, y + rng() * h, 110 + rng() * 210, 20 + rng() * 42, 0, 0, Math.PI * 2); ctx.fill();
  }
  ctx.filter = 'none'; ctx.restore();
}

function paintWaterSurface(ctx, x, y, w, h, topC, botC, glintC, rng) {
  ctx.fillStyle = linGrad(ctx, 0, y, 0, y + h, [[0, topC], [1, botC]]); ctx.fillRect(x, y, w, h);
  ctx.save();
  for (var i = 0; i < 190; i++) {
    var t = rng(), wy = y + t * h, wx = x + rng() * w, len = (18 + rng() * 64) * (0.45 + t * 0.95);
    ctx.strokeStyle = i % 6 === 0 ? glintC : (i % 3 === 0 ? 'rgba(196,224,234,0.22)' : 'rgba(12,24,34,0.28)');
    ctx.globalAlpha = 0.12 + rng() * 0.24; ctx.lineWidth = 1.4 + t * 2.4;
    ctx.beginPath(); ctx.moveTo(wx, wy); ctx.quadraticCurveTo(wx + len * 0.5, wy - 1.5 + rng() * 3, wx + len, wy); ctx.stroke();
  }
  ctx.restore();
}

function paintPerspectiveFlagstones(ctx, x, y, w, h, palette, rng, warmPools) {
  ctx.save();
  ctx.fillStyle = linGrad(ctx, 0, y, 0, y + h, [[0, '#303f4b'], [0.5, '#25323d'], [1, '#19232c']]);
  ctx.fillRect(x, y, w, h);
  for (var rowY = y + 4, ri = 0; rowY < y + h; ri++) {
    var t = (rowY - y) / h, rowH = Math.round(14 + t * 24), baseW = 54 + t * 44;
    for (var cx = x - (ri % 2) * (baseW * 0.48); cx < x + w;) {
      var sw = baseW * (0.78 + rng() * 0.45);
      drawPill(ctx, cx + 2, rowY + 1, sw - 4, rowH - 3, 4, palette[Math.floor(rng() * palette.length)]);
      drawBox(ctx, cx + 5, rowY + 2, sw - 10, 2.5, 'rgba(216,230,238,' + (0.06 + rng() * 0.08).toFixed(3) + ')');
      drawBox(ctx, cx + 4, rowY + rowH - 4, sw - 8, 2.5, 'rgba(8,13,19,0.34)');
      cx += sw;
    }
    rowY += rowH;
  }
  paintGouacheStrokes(ctx, x, y, w, h, ['#6c8290', '#2b3944', '#4d606c', '#3d4c49'], 110, rng, { minLen: 12, maxLen: 36, thickness: 4.5, alphaMin: 0.07, alphaMax: 0.16 });
  (warmPools || []).forEach(function (pl) {
    var a = pl[3] || 0.32, pg = ctx.createRadialGradient(pl[0], pl[1], 10, pl[0], pl[1], pl[2]);
    pg.addColorStop(0, 'rgba(255,206,114,' + a + ')'); pg.addColorStop(0.55, 'rgba(232,162,74,' + (a * 0.38).toFixed(3) + ')'); pg.addColorStop(1, 'rgba(232,162,74,0)');
    drawEllip(ctx, pl[0], pl[1], pl[2], pl[2] * 0.42, pg);
  });
  ctx.restore();
}

function paintTimberPlanks(ctx, x, y, w, h, palette, rng, vertical) {
  ctx.save();
  var count = vertical ? Math.max(8, Math.round(w / 46)) : Math.max(6, Math.round(h / 26));
  for (var i = 0; i < count; i++) {
    var col = palette[Math.floor(rng() * palette.length)];
    if (vertical) {
      var px = x + (w / count) * i, pw = w / count;
      drawBox(ctx, px, y, pw - 1.5, h, col); drawBox(ctx, px + 2, y, 4, h, 'rgba(255,224,172,0.04)'); drawBox(ctx, px + pw - 2, y, 2, h, 'rgba(10,6,3,0.42)');
    } else {
      var py = y + (h / count) * i, ph = h / count;
      drawBox(ctx, x, py, w, ph - 1.5, col); drawBox(ctx, x, py + 1.5, w, 2, 'rgba(255,224,172,0.05)'); drawBox(ctx, x, py + ph - 2, w, 2, 'rgba(10,6,3,0.38)');
    }
  }
  paintGouacheStrokes(ctx, x, y, w, h, ['#825838', '#331f12', '#ba8652', '#26170d'], 125, rng, { angle: vertical ? Math.PI * 0.5 : 0, spread: 0.06, minLen: 22, maxLen: 60, thickness: 3.5, alphaMin: 0.07, alphaMax: 0.18 });
  ctx.restore();
}

function paintLightShaft(ctx, ox, oy, tx1, ty1, tx2, ty2, inner, outer) {
  ctx.save();
  drawPoly(ctx, [[ox, oy], [tx1, ty1], [tx2, ty2]], linGrad(ctx, ox, oy, (tx1 + tx2) * 0.5, (ty1 + ty2) * 0.5, [[0, inner], [1, outer]]));
  ctx.restore();
}

function paintWarmLampGlow(ctx, cx, cy, radius, innerAlpha) {
  ctx.save();
  var a = innerAlpha !== undefined ? innerAlpha : 0.55;
  var g = ctx.createRadialGradient(cx, cy, 4, cx, cy, radius);
  g.addColorStop(0, 'rgba(255,238,176,' + a.toFixed(2) + ')');
  g.addColorStop(0.32, 'rgba(246,172,76,' + (a * 0.52).toFixed(2) + ')');
  g.addColorStop(0.68, 'rgba(220,128,46,' + (a * 0.18).toFixed(2) + ')');
  g.addColorStop(1, 'rgba(220,128,46,0)');
  drawDisc(ctx, cx, cy, radius, g);
  ctx.restore();
}

function paintVignetteAndGrain(ctx, w, h, rng) {
  ctx.save();
  var v = ctx.createRadialGradient(w * 0.5, h * 0.45, w * 0.26, w * 0.5, h * 0.5, w * 0.72);
  v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(6,10,16,0.48)');
  drawBox(ctx, 0, 0, w, h, v);
  ctx.fillStyle = 'rgba(245,236,214,0.032)';
  for (var i = 0; i < 360; i++) ctx.fillRect(rng() * w, rng() * h, 2, 2);
  ctx.restore();
}

M.artCore = {
  createSeededRng: createSeededRng, drawRoundedRect: drawRoundedRect, drawPill: drawPill, linGrad: linGrad,
  drawPoly: drawPoly, drawBox: drawBox, drawDisc: drawDisc, drawEllip: drawEllip, drawSegs: drawSegs,
  paintSkyGradient: paintSkyGradient, paintGouacheStrokes: paintGouacheStrokes, paintFogBank: paintFogBank,
  paintWaterSurface: paintWaterSurface, paintPerspectiveFlagstones: paintPerspectiveFlagstones,
  paintTimberPlanks: paintTimberPlanks, paintLightShaft: paintLightShaft, paintWarmLampGlow: paintWarmLampGlow,
  paintVignetteAndGrain: paintVignetteAndGrain,
};
