/* Bottom verb bar, big inventory strip, hotspot markers, custom cursor, tide lock, and overlays. */
'use strict';

var M = window.MARROW = window.MARROW || {};

var UI_FONT = 'Georgia, serif';

var UI_LAYOUT = {
  barY: 640, barH: 160,
  verbs: [
    { id: 'look', label: 'LOOK', x: 18, y: 676, w: 132, h: 52 },
    { id: 'use', label: 'USE', x: 160, y: 676, w: 132, h: 52 },
    { id: 'take', label: 'TAKE', x: 18, y: 736, w: 132, h: 52 },
    { id: 'talk', label: 'TALK', x: 160, y: 736, w: 132, h: 52 },
  ],
  slotCount: 7, slotStartX: 310, slotY: 676, slotW: 110, slotH: 112, slotGap: 8,
  hintBtn: { x: 1142, y: 676, w: 120, h: 52 },
  muteBtn: { x: 1142, y: 736, w: 120, h: 52 },
  titleBtn: { x: 486, y: 448, w: 308, h: 66 },
  replayBtn: { x: 866, y: 528, w: 266, h: 54 },
};

function pointInRect(px, py, r) { return px >= r.x && px <= r.x + r.w && py >= r.y && py <= r.y + r.h; }

function getVerbAtPoint(px, py) {
  for (var i = 0; i < UI_LAYOUT.verbs.length; i++) if (pointInRect(px, py, UI_LAYOUT.verbs[i])) return UI_LAYOUT.verbs[i].id;
  return null;
}

function getInventorySlotRect(i) {
  return { x: UI_LAYOUT.slotStartX + i * (UI_LAYOUT.slotW + UI_LAYOUT.slotGap), y: UI_LAYOUT.slotY, w: UI_LAYOUT.slotW, h: UI_LAYOUT.slotH };
}

function getInventorySlotAtPoint(px, py) {
  for (var i = 0; i < UI_LAYOUT.slotCount; i++) if (pointInRect(px, py, getInventorySlotRect(i))) return i;
  return -1;
}

function getTideLockLayout() {
  var pins = [];
  for (var i = 0; i < 3; i++) pins.push({ index: i, x: 364 + i * 194, y: 270, w: 164, h: 126 });
  return { x: 320, y: 148, w: 640, h: 340, pins: pins, closeBtn: { x: 814, y: 424, w: 116, h: 42 } };
}

function drawButton(ctx, r, fill, stroke, lw, label, font, col, ty) {
  M.artCore.drawPill(ctx, r.x, r.y, r.w, r.h, 8, fill, stroke, lw);
  ctx.font = font; ctx.fillStyle = col;
  ctx.fillText(label, Math.round(r.x + (r.w - ctx.measureText(label).width) * 0.5), r.y + ty);
}

function renderHotspotGlints(ctx, state, hotspots) {
  var t = state.time, c = M.artCore;
  ctx.save();
  for (var i = 0; i < hotspots.length; i++) {
    var hs = hotspots[i];
    if (!hs.glint) continue;
    var gx = hs.glint[0], gy = hs.glint[1], hov = state.hoveredHotspot && state.hoveredHotspot.id === hs.id;
    var pulse = 0.55 + 0.45 * Math.sin(t * 3.1 + i * 1.45), r = hov ? 24 : 15 + pulse * 5;
    var g = ctx.createRadialGradient(gx, gy, 2, gx, gy, r * 1.35);
    g.addColorStop(0, 'rgba(255,228,146,' + (hov ? 0.34 : 0.38 * pulse + 0.16).toFixed(2) + ')');
    g.addColorStop(1, 'rgba(255,210,100,0)');
    c.drawDisc(ctx, gx, gy, r * 1.35, g);
    c.drawDisc(ctx, gx, gy, hov ? 24 : 12 + pulse * 3, null, hov ? 'rgba(255,236,156,0.85)' : 'rgba(248,216,132,' + (0.45 + 0.35 * pulse).toFixed(2) + ')', hov ? 2.4 : 1.8);
    if (!hov) {
      var sp = 7 + pulse * 3;
      c.drawPoly(ctx, [[gx, gy - sp], [gx + sp * 0.28, gy - sp * 0.28], [gx + sp, gy], [gx + sp * 0.28, gy + sp * 0.28], [gx, gy + sp], [gx - sp * 0.28, gy + sp * 0.28], [gx - sp, gy], [gx - sp * 0.28, gy - sp * 0.28]], '#fff5cc');
    }
  }
  ctx.restore();
}

function getHotspotPillRect(ctx, hs) {
  if (!hs.pill || !hs.pillPos) return null;
  ctx.save(); ctx.font = 'bold 21px ' + UI_FONT;
  var tw = ctx.measureText(hs.pill).width; ctx.restore();
  var w = Math.round(tw + 38), h = 36;
  return {
    x: Math.max(12, Math.min(1268 - w, Math.round(hs.pillPos[0] - w * 0.5))),
    y: Math.max(154, Math.min(598, Math.round(hs.pillPos[1] - h * 0.5))),
    w: w, h: h, tw: tw,
  };
}

function renderHotspotPills(ctx, state, hotspots) {
  if (!state.showLabels) return;
  var c = M.artCore;
  ctx.save(); ctx.textBaseline = 'top';
  for (var i = 0; i < hotspots.length; i++) {
    var hs = hotspots[i];
    if (!hs.pill || !hs.pillPos || (state.hoveredHotspot && state.hoveredHotspot.id === hs.id)) continue;
    var r = getHotspotPillRect(ctx, hs);
    if (!r) continue;
    c.drawPill(ctx, r.x, r.y, r.w, r.h, 11, 'rgba(9,17,28,0.88)', '#e8be66', 2.2);
    var dx = r.x + 15, dy = r.y + r.h * 0.5;
    c.drawPoly(ctx, [[dx, dy - 6], [dx + 6, dy], [dx, dy + 6], [dx - 6, dy]], '#ffd978');
    ctx.font = 'bold 21px ' + UI_FONT; ctx.fillStyle = '#fcf3dc';
    ctx.fillText(hs.pill, r.x + 26, r.y + 7);
    if (state.debugBounds) state.debugBounds.push({ label: 'pill-' + hs.id, textW: Math.round(r.tw), boxW: r.w - 30, overflow: r.tw > r.w - 28 });
  }
  ctx.restore();
}

function renderBottomBar(ctx, state) {
  var c = M.artCore, items = M.items, scene = M.scenes.getCurrentScene(state);
  ctx.save();
  var bg = ctx.createLinearGradient(0, UI_LAYOUT.barY, 0, 800);
  bg.addColorStop(0, '#131d28'); bg.addColorStop(1, '#0b1118');
  c.drawBox(ctx, 0, UI_LAYOUT.barY, 1280, UI_LAYOUT.barH, bg);
  c.drawBox(ctx, 0, UI_LAYOUT.barY, 1280, 3, '#c89b49');
  c.drawBox(ctx, 0, UI_LAYOUT.barY + 3, 1280, 2, 'rgba(255,236,178,0.22)');

  ctx.textBaseline = 'top';
  ctx.font = 'bold 20px ' + UI_FONT; ctx.fillStyle = '#d9b56e';
  ctx.fillText('VERBS', 18, 648);
  ctx.fillText(state.mode === 'ending' ? 'KEEPSAKES (' + state.inventory.length + ')' : 'SATCHEL (' + state.inventory.length + ')', 310, 648);
  ctx.font = 'italic 20px ' + UI_FONT; ctx.fillStyle = '#a8c2d0';
  ctx.fillText(scene.title, 1126 - ctx.measureText(scene.title).width, 648);

  for (var v = 0; v < UI_LAYOUT.verbs.length; v++) {
    var b = UI_LAYOUT.verbs[v], act = !state.selectedItem && state.activeVerb === b.id, hov = state.hoveredVerb === b.id;
    drawButton(ctx, b, act ? '#4b3818' : (hov ? '#24384c' : '#182533'), act ? '#f5cf72' : (hov ? '#9dc7de' : 'rgba(186,158,102,0.44)'), act ? 2.8 : 1.6, b.label, 'bold 22px ' + UI_FONT, act ? '#fff2c4' : '#e6decb', 14);
  }

  var showSlots = state.mode === 'ending' ? Math.max(state.inventory.length, 3) : UI_LAYOUT.slotCount;
  for (var s = 0; s < showSlots; s++) {
    var sl = getInventorySlotRect(s), id = state.inventory[s] || null, sel = id && state.selectedItem === id, sh = state.hoveredSlot === s;
    c.drawPill(ctx, sl.x, sl.y, sl.w, sl.h, 10, sel ? '#4a3614' : (sh && id ? '#233548' : '#121c27'), sel ? '#ffe07d' : (sh && id ? '#b8dcf0' : 'rgba(184,156,100,0.36)'), sel ? 3.2 : 1.8);
    if (id) {
      var def = items.getItemDefinition(id);
      c.drawDisc(ctx, sl.x + sl.w * 0.5, sl.y + 42, 33, sel ? 'rgba(255,224,130,0.18)' : 'rgba(255,240,200,0.06)');
      items.paintItemIcon(ctx, id, sl.x + sl.w * 0.5, sl.y + 42, 62);
      var lbl = def ? def.shortName : id;
      ctx.font = 'bold 20px ' + UI_FONT; var lw = ctx.measureText(lbl).width;
      if (lw > sl.w - 8) { ctx.font = 'bold 20px Arial, sans-serif'; lw = ctx.measureText(lbl).width; }
      ctx.fillStyle = sel ? '#fff3c4' : '#efe6d2';
      ctx.fillText(lbl, Math.round(sl.x + (sl.w - lw) * 0.5), sl.y + 84);
      if (state.debugBounds) state.debugBounds.push({ label: 'inv-slot-' + id, textW: Math.round(lw), boxW: sl.w - 4, overflow: lw > sl.w - 2 });
    } else c.drawDisc(ctx, sl.x + sl.w * 0.5, sl.y + sl.h * 0.5, 4, 'rgba(148,170,186,0.14)');
  }

  if (state.mode === 'ending' && showSlots < UI_LAYOUT.slotCount) {
    var px = getInventorySlotRect(showSlots).x, pw = UI_LAYOUT.hintBtn.x - 14 - px;
    c.drawPill(ctx, px, UI_LAYOUT.slotY, pw, UI_LAYOUT.slotH, 10, '#142230', '#dfb256', 2.2);
    ctx.font = 'bold 20px ' + UI_FONT; ctx.fillStyle = '#f2cc70';
    ctx.fillText('MARROW HARBOUR WATCH LOG', px + 18, UI_LAYOUT.slotY + 14);
    ctx.font = '20px ' + UI_FONT; ctx.fillStyle = '#e8f0f4';
    var l1 = '★ 6/6 Puzzles Solved · Beacon Relit';
    var l2 = (state.flags.returnedBell ? '★ Bell Returned' : '★ Harbour Guided') + ' · ' + (state.flags.fedMackerel ? '★ Mackerel Fed' : '★ Starling Home');
    ctx.fillText(l1, px + 18, UI_LAYOUT.slotY + 46);
    ctx.fillStyle = '#cbe0ec'; ctx.fillText(l2, px + 18, UI_LAYOUT.slotY + 76);
    if (state.debugBounds) {
      var w1 = ctx.measureText(l1).width, w2 = ctx.measureText(l2).width;
      state.debugBounds.push({ label: 'watch-log-1', textW: Math.round(w1), boxW: pw - 36, overflow: w1 > pw - 34 });
      state.debugBounds.push({ label: 'watch-log-2', textW: Math.round(w2), boxW: pw - 36, overflow: w2 > pw - 34 });
    }
  }

  var hh = pointInRect(state.mouse.x, state.mouse.y, UI_LAYOUT.hintBtn), mh = pointInRect(state.mouse.x, state.mouse.y, UI_LAYOUT.muteBtn);
  drawButton(ctx, UI_LAYOUT.hintBtn, hh ? '#2a4256' : '#182634', hh ? '#f4cf78' : 'rgba(204,174,108,0.52)', 1.8, 'HINT [H]', 'bold 20px ' + UI_FONT, '#f5dea6', 15);
  drawButton(ctx, UI_LAYOUT.muteBtn, state.muted ? '#3a2222' : (mh ? '#2a4256' : '#182634'), state.muted ? '#d97c6c' : (mh ? '#a8d4ea' : 'rgba(164,188,202,0.42)'), 1.8, state.muted ? 'MUTED' : 'SFX [M]', 'bold 20px ' + UI_FONT, state.muted ? '#f5b8ad' : '#d6e5ee', 15);
  ctx.restore();
}

function getHoverLabelText(state) {
  if (state.mode !== 'playing' || state.dialogue.choices || state.tideLock.open) return '';
  var items = M.items;
  if (state.hoveredSlot !== -1 && state.inventory[state.hoveredSlot]) {
    var sid = state.inventory[state.hoveredSlot], sdef = items.getItemDefinition(sid);
    if (state.selectedItem && state.selectedItem !== sid) return 'Combine ' + items.getItemDefinition(state.selectedItem).shortName + ' with ' + sdef.shortName;
    return (state.activeVerb === 'look' ? 'Look at ' : 'Select ') + sdef.name;
  }
  var hs = state.hoveredHotspot;
  if (!hs) return '';
  if (state.selectedItem) { var sel = items.getItemDefinition(state.selectedItem); return 'Use ' + (sel ? sel.shortName : state.selectedItem) + ' on ' + hs.name; }
  var v = state.activeVerb === 'use' ? (hs.cursor === 'exit' ? 'go' : hs.defaultVerb) : state.activeVerb;
  return ({ go: 'Go to ', talk: 'Talk to ', take: 'Take ', look: 'Look at ', use: 'Use ' }[v] || '') + hs.name;
}

function renderHoverLabel(ctx, state) {
  var text = getHoverLabelText(state);
  if (!text) return;
  ctx.save(); ctx.font = 'bold 24px ' + UI_FONT;
  var tw = ctx.measureText(text).width, w = tw + 36, h = 42;
  var lx = Math.max(16, Math.min(1264 - w, Math.round(state.mouse.x - w * 0.5)));
  var ly = state.mouse.y > 580 ? state.mouse.y - 72 : state.mouse.y - 74;
  var dr = state.dialogue && state.dialogue.current ? state.dialogue.lastRect : null;
  if (dr && ly < dr.y + dr.h + 12) ly = state.mouse.y + 56;
  if (ly + h > 630) ly = state.mouse.y - 72;
  if (ly < 16) ly = state.mouse.y + 40;
  M.artCore.drawPill(ctx, lx, ly, w, h, 9, 'rgba(11,19,29,0.92)', state.selectedItem ? '#f7cf6a' : 'rgba(226,194,128,0.85)', 2.2);
  ctx.textBaseline = 'top'; ctx.fillStyle = state.selectedItem ? '#ffe99c' : '#fcf5e3'; ctx.fillText(text, lx + 18, ly + 8);
  ctx.restore();
}

function getActiveCursorKind(state) {
  if (state.mode !== 'playing' || state.tideLock.open || state.dialogue.choices) return 'arrow';
  if (state.selectedItem) return 'item';
  if (state.mouse.y >= UI_LAYOUT.barY || !state.hoveredHotspot) return 'arrow';
  return { look: 'eye', talk: 'talk', take: 'hand' }[state.activeVerb] || state.hoveredHotspot.cursor || 'hand';
}

function renderCustomCursor(ctx, state) {
  if (!state.mouse.inside) return;
  var c = M.artCore, kind = getActiveCursorKind(state);
  ctx.save(); ctx.translate(state.mouse.x, state.mouse.y);
  if (kind === 'item' && state.selectedItem) {
    c.drawDisc(ctx, 0, 0, 10, null, '#121922', 4); c.drawDisc(ctx, 0, 0, 10, null, '#ffe182', 2.2); c.drawDisc(ctx, 0, 0, 3, '#fff5cc');
    c.drawDisc(ctx, 28, 26, 26, 'rgba(12,20,30,0.86)', '#f5cb66', 2.2); M.items.paintItemIcon(ctx, state.selectedItem, 28, 26, 44);
  } else if (kind === 'hand') {
    c.drawPill(ctx, -8, -2, 20, 22, 7, '#f6d28b', '#141920', 2.6);
    c.drawPill(ctx, -5, -16, 8, 18, 4, '#f6d28b', '#141920', 2.6); c.drawPill(ctx, 3, -10, 7, 13, 3, '#f6d28b', '#141920', 2.6);
    c.drawPill(ctx, 10, -7, 6, 11, 3, '#f6d28b', '#141920', 2.6); c.drawPill(ctx, -15, 3, 9, 8, 4, '#f6d28b', '#141920', 2.6);
  } else if (kind === 'eye') {
    ctx.fillStyle = '#0e1722'; ctx.strokeStyle = '#f6d57f'; ctx.lineWidth = 2.8;
    ctx.beginPath(); ctx.moveTo(-20, 0); ctx.quadraticCurveTo(0, -16, 20, 0); ctx.quadraticCurveTo(0, 16, -20, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    c.drawDisc(ctx, 0, 0, 7, '#8ad2f0'); c.drawDisc(ctx, 0, 0, 3.5, '#111820'); c.drawDisc(ctx, -2, -2, 1.8, '#ffffff');
  } else if (kind === 'talk') {
    c.drawEllip(ctx, 0, -4, 19, 14, '#fff3d4', '#151e28', 2.6); c.drawPoly(ctx, [[-8, 7], [-14, 17], [2, 9]], '#fff3d4', '#151e28', 2.6);
    c.drawDisc(ctx, -7, -4, 2.5, '#25394d'); c.drawDisc(ctx, 0, -4, 2.5, '#25394d'); c.drawDisc(ctx, 7, -4, 2.5, '#25394d');
  } else if (kind === 'exit') {
    ctx.scale(state.mouse.x < 420 ? -1 : 1, 1);
    c.drawPoly(ctx, [[-16, -7], [2, -7], [2, -15], [20, 0], [2, 15], [2, 7], [-16, 7]], '#f5cf72', '#121a24', 2.8);
  } else c.drawPoly(ctx, [[0, 0], [22, 12], [12, 14], [8, 25]], '#f6df9f', '#111820', 2.6);
  ctx.restore();
}

function renderTideLockModal(ctx, state) {
  if (!state.tideLock.open) return;
  var c = M.artCore, lay = getTideLockLayout();
  ctx.save(); c.drawBox(ctx, 0, 0, 1280, 640, 'rgba(6,12,20,0.72)');
  c.drawPill(ctx, lay.x, lay.y, lay.w, lay.h, 16, '#13202e', '#dfb256', 3);
  ctx.textBaseline = 'top';
  ctx.font = 'bold 28px ' + UI_FONT; ctx.fillStyle = '#fae7b6'; ctx.fillText('ORIN\'S THREE-PIN TIDE LOCK', lay.x + 36, lay.y + 24);
  ctx.font = 'italic 21px ' + UI_FONT; ctx.fillStyle = state.flags.readTideBoard ? '#a8e2c4' : '#c9c2b2';
  ctx.fillText(state.flags.readTideBoard ? 'Quay Tide-Board Mark: Ebb Tide · Half-Moon · Third Bell' : 'Click each brass pin to dial tonight\'s Tide-Board mark.', lay.x + 36, lay.y + 66);

  var labels = [{ title: 'TIDE', vals: ['FLOOD', 'EBB'] }, { title: 'MOON', vals: ['NEW', 'HALF', 'FULL'] }, { title: 'BELL', vals: ['1ST', '2ND', '3RD'] }];
  for (var i = 0; i < 3; i++) {
    var pr = lay.pins[i], hov = state.tideLock.hoveredPin === i;
    c.drawPill(ctx, pr.x, pr.y, pr.w, pr.h, 12, hov ? '#334c63' : '#1d2f40', hov ? '#ffe28a' : '#c79b44', 2.6);
    ctx.font = 'bold 20px ' + UI_FONT; ctx.fillStyle = '#d4b370';
    ctx.fillText(labels[i].title, Math.round(pr.x + (pr.w - ctx.measureText(labels[i].title).width) * 0.5), pr.y + 18);
    var vt = labels[i].vals[state.tideLock.pins[i]]; ctx.font = 'bold 30px ' + UI_FONT; ctx.fillStyle = '#fff5d8';
    ctx.fillText(vt, Math.round(pr.x + (pr.w - ctx.measureText(vt).width) * 0.5), pr.y + 62);
  }
  drawButton(ctx, lay.closeBtn, pointInRect(state.mouse.x, state.mouse.y, lay.closeBtn) ? '#3a4f63' : '#203040', '#c59e54', 1.8, 'CLOSE', 'bold 20px ' + UI_FONT, '#f2e8d2', 10);
  ctx.restore();
}

function renderTitleOverlay(ctx, state) {
  if (state.mode !== 'title') return;
  var c = M.artCore;
  ctx.save(); c.drawBox(ctx, 0, 0, 1280, 800, 'rgba(7,13,22,0.56)');
  c.drawPill(ctx, 270, 152, 740, 420, 18, 'rgba(11,20,31,0.90)', '#dfb256', 3);
  ctx.textBaseline = 'top';
  [
    ['bold 20px ' + UI_FONT, '#d9b56e', 'A POINT-AND-CLICK COASTAL ADVENTURE', 188],
    ['bold 50px ' + UI_FONT, '#fcf3db', 'The Last Lamp of Marrow Bay', 230],
    ['italic 24px ' + UI_FONT, '#d4dde2', 'The lighthouse is dark and the doctor\'s boat approaches through the fog.', 314],
    ['italic 24px ' + UI_FONT, '#d4dde2', 'Step into Wren\'s yellow oilskin, earn the harbour\'s trust, and relight the beacon.', 350],
    ['20px ' + UI_FONT, 'rgba(214,224,232,0.78)', 'Left-click walk/use · Right-click verbs · Space skip · H hint · M mute', 524],
  ].forEach(function (ln) { ctx.font = ln[0]; ctx.fillStyle = ln[1]; ctx.fillText(ln[2], Math.round(640 - ctx.measureText(ln[2]).width * 0.5), ln[3]); });
  drawButton(ctx, UI_LAYOUT.titleBtn, pointInRect(state.mouse.x, state.mouse.y, UI_LAYOUT.titleBtn) ? '#e8b954' : '#c99432', '#fff2c2', 2.4, 'Begin the Watch', 'bold 28px ' + UI_FONT, '#141008', 18);
  ctx.restore();
}

function renderEndingSummary(ctx, state) {
  if (state.mode !== 'ending') return;
  var c = M.artCore, m = state.memory, f = state.flags, cx = 746, cy = 38, cw = 504, ch = 566;
  ctx.save(); c.drawPill(ctx, cx, cy, cw, ch, 18, 'rgba(10,18,28,0.91)', '#f2c863', 3);
  ctx.textBaseline = 'top';
  ctx.font = 'bold 20px ' + UI_FONT; ctx.fillStyle = '#f2c863'; ctx.fillText('THE BEACON BURNS AGAIN', cx + 30, cy + 26);
  ctx.font = 'bold 34px ' + UI_FONT; ctx.fillStyle = '#fff6dc'; ctx.fillText('Marrow Bay Saved', cx + 30, cy + 58);
  c.drawBox(ctx, cx + 30, cy + 108, cw - 60, 2, 'rgba(242,200,99,0.35)');
  var blocks = [
    'Guided by your amber Fresnel beam, the packet boat Starling clears the Blind Shoals and delivers Dr. Halvorsen safely to Marrow Quay.',
    m.bramTone === 'kind' ? '• Bram remembered your steady kindness and rang his grandfather\'s brass bell beside your light.' : '• Bram remembered that deeds spoke louder than brisk words when you brought his grandfather\'s bell home.',
    f.fedMackerel ? '• Mackerel patrolled the cliffside well-fed and purring, faithful friend to the new lamplighter.' : '• The harbour watch stood strong through dusk.',
    m.askedAboutOrin ? '• You carried Keeper Orin\'s old promise to the sea — and kept it unbroken.' : '• Keeper Orin woke to golden glass sweeping across the mist, proud of his apprentice.',
  ];
  var curY = cy + 124; ctx.font = '21px ' + UI_FONT;
  for (var i = 0; i < blocks.length; i++) {
    ctx.fillStyle = i === 0 ? '#faf2de' : '#d5e4ec';
    M.dialogue.wrapCanvasText(ctx, blocks[i], cw - 60).forEach(function (line) { ctx.fillText(line, cx + 30, curY); curY += 28; });
    curY += 10;
  }
  var rank = m.kindnessScore >= 4 ? 'Kindred Keeper' : (m.kindnessScore >= 2 ? 'Steadfast Lamplighter' : 'True Apprentice');
  ctx.font = 'bold 21px ' + UI_FONT; ctx.fillStyle = '#f5d27a';
  M.dialogue.wrapCanvasText(ctx, 'Title: ' + rank + ' of Marrow Bay', cw - 60).forEach(function (line, rk) {
    ctx.fillText(line, cx + 30, cy + 450 + rk * 26);
    if (state.debugBounds) { var w = ctx.measureText(line).width; state.debugBounds.push({ label: 'ending-rank-' + rk, textW: Math.round(w), boxW: cw - 60, overflow: w > cw - 58 }); }
  });
  drawButton(ctx, UI_LAYOUT.replayBtn, pointInRect(state.mouse.x, state.mouse.y, UI_LAYOUT.replayBtn) ? '#ecc058' : '#c99432', '#fff2c2', 2, 'Play Again', 'bold 24px ' + UI_FONT, '#141008', 13);
  ctx.restore();
}

M.ui = {
  UI_LAYOUT: UI_LAYOUT, pointInRect: pointInRect, getVerbAtPoint: getVerbAtPoint, getInventorySlotRect: getInventorySlotRect,
  getInventorySlotAtPoint: getInventorySlotAtPoint, getTideLockLayout: getTideLockLayout, renderHotspotGlints: renderHotspotGlints,
  getHotspotPillRect: getHotspotPillRect, renderHotspotPills: renderHotspotPills, renderBottomBar: renderBottomBar, renderHoverLabel: renderHoverLabel, renderCustomCursor: renderCustomCursor,
  renderTideLockModal: renderTideLockModal, renderTitleOverlay: renderTitleOverlay, renderEndingSummary: renderEndingSummary,
};
