/* Inventory item catalog, story combinations, witty refusals, and hand-drawn canvas icons. */
'use strict';

var M = window.MARROW = window.MARROW || {};

function item(id, name, shortName, e1, e2) { return { id: id, name: name, shortName: shortName, examine: [e1, e2] }; }

var ITEM_CATALOG = {
  tinderbox: item('tinderbox', 'Brass Tinderbox', 'Tinderbox',
    'My apprentice tinderbox — hammered brass, dry flint, and charred linen inside. One sharp strike wakes a flame.',
    'Orin engraved a tiny gull on the lid when I tied my first bowline. Keeping it dry is rule one on Marrow Bay.'),
  tidenote: item('tidenote', 'Orin\'s Tide-Note', 'Tide-Note',
    'Orin\'s note: "Lamp needs three things: fresh oil from the cellar crate, the spare prism in my chest, and a dry wick from the porch box. Bram keeps my chest key."',
    'Pencil postscript: "Check tonight\'s Quay Tide-Board for the Watch-Door pins — and tell Bram I kept my promise to the sea."'),
  oilcan: item('oilcan', 'Spouted Oil Can', 'Oil Can',
    'A dented tin squirt-can half-full of thick amber machine oil. Ideal for salt-seized iron.',
    'Give the bottom a thumb press and it spits a neat golden thread right into rusted gears.'),
  sprat: item('sprat', 'Smoked Sprat', 'Sprat',
    'A glossy copper-smoked sprat wrapped in greasepaper. Bram pencilled "For Mackerel" on the fold.',
    'Smells of alder smoke and salt — enough to melt the heart of any self-respecting harbour cat.'),
  crank: item('crank', 'Brass Winch Crank', 'Crank',
    'Heavy S-shaped brass hand-crank stamped MARROW WINCH. No wonder Mackerel guarded such a bright trophy.',
    'The square socket matches the gear shaft on the Net Loft cellar winch.'),
  fogbell: item('fogbell', 'Bram\'s Fog-Bell', 'Fog-Bell',
    'A solid cast-brass hand-bell polished smooth by salt wind. Engraved "B. Vane — 1894".',
    'Still rings clear even with kelp clinging to its handle. Bram thought the winter gale took this for good.'),
  lampoil: item('lampoil', 'Lamp-Oil Flask', 'Lamp Oil',
    'A heavy amber flask of refined lighthouse oil, corked tight with pitch so the storm damp stayed out.',
    'Clean enough to burn bright through half a mile of Marrow fog. Can prime a wick or fill the burner directly.'),
  chestkey: item('chestkey', 'Orin\'s Chest Key', 'Chest Key',
    'A heavy brass warded key tied with faded red sail-twine. Bram kept it safe for Keeper Orin.',
    'Fits the cedar tool chest inside the Harbour-Master\'s Net Loft.'),
  prism: item('prism', 'Fresnel Prism', 'Prism',
    'A faceted wedge of cut optical glass that catches even pale dusk light and splits it into silver-gold.',
    'Orin\'s spare lens sector — exact match for the cracked panel on the lighthouse lamp.'),
  wick: item('wick', 'Dry Cotton Wick', 'Dry Wick',
    'A flat ribbon of tightly braided cotton wick, dry as driftwood. Smells faintly of beeswax.',
    'Needs a soak of refined lamp oil before a flint spark will catch cleanly in this sea damp.'),
  primedwick: item('primedwick', 'Primed Lamp Wick', 'Oil Wick',
    'The braided cotton wick, glistening amber with refined lighthouse oil. Ready to drop straight into the burner.',
    'One spark from my tinderbox once seated and Marrow Bay will shine again.'),
};

function getItemDefinition(id) { return ITEM_CATALOG[id] || null; }

function combineInventoryItems(state, idA, idB) {
  if (idA === idB) return { handled: false, line: '' };
  if ([idA, idB].sort().join('+') === 'lampoil+wick') {
    M.state.removeInventoryItem(state, 'wick'); M.state.removeInventoryItem(state, 'lampoil'); M.state.addInventoryItem(state, 'primedwick');
    return { handled: true, sound: 'blip', line: 'I uncork the flask and soak the braided cotton wick in clear amber oil — primed and ready for the burner!' };
  }
  return { handled: false, line: getWrongCombinationLine(idA, idB) };
}

var COMBO_REFUSALS = {
  'tidenote+tinderbox': 'Burning Orin\'s only instructions would be a bold strategy, and a terribly short career as apprentice.',
  'oilcan+tinderbox': 'Machine oil and flint sparks in my bare hands? Even Bram\'s eyebrows wouldn\'t survive that.',
  'lampoil+tinderbox': 'Save the flame for the lighthouse burner — lighting the flask here only warms my sleeves.',
  'sprat+tinderbox': 'The sprat is already oak-smoked to perfection. Mackerel prefers it raw-smoked, not singed.',
  'tinderbox+wick': 'A dry wick won\'t hold a steady beacon flame without lamp oil first — save the spark for the Lamp Room.',
  'primedwick+tinderbox': 'Hold on — I should seat the primed wick inside the Fresnel burner before striking a light!',
  'oilcan+sprat': 'Machine oil on smoked fish? Mackerel would never speak to me again.',
  'crank+oilcan': 'The brass crank is spotless; it\'s the rusted Net Loft winch that wants the oil.',
  'fogbell+oilcan': 'That brass fog-bell rings fine without oil — it wants Bram\'s hand, not grease.',
  'oilcan+wick': 'Thick machine oil would choke the lighthouse burner in soot. Needs clean refined lamp oil.',
  'chestkey+oilcan': 'The brass key is clean and dry — no rust on its wards.',
  'fogbell+tinderbox': 'Clanking my tinderbox on Bram\'s heirloom bell would dent both and guide nobody.',
  'fogbell+sprat': 'Dinner bell for Mackerel? Clever, though Bram misses this bell far more.',
  'prism+tinderbox': 'Flint against cut optical glass is a quick way to end up with two cracked prisms.',
  'lampoil+prism': 'Slippery lamp oil on cut crystal? I\'d rather not drop our only spare lens.',
  'crank+prism': 'Brass crank meets delicate Fresnel crystal — let\'s keep those in separate pockets.',
  'chestkey+prism': 'No need to scratch the optical glass with a brass key.',
  'lampoil+tidenote': 'Oil turns parchment translucent, not more legible.',
  'sprat+tidenote': 'Greasepaper already wraps the sprat — Orin\'s tide note doesn\'t need herring perfume.',
};

function getWrongCombinationLine(idA, idB) {
  var pair = [idA, idB].sort().join('+');
  if (COMBO_REFUSALS[pair]) return COMBO_REFUSALS[pair];
  var a = getItemDefinition(idA), b = getItemDefinition(idB);
  return a && b ? 'Putting the ' + a.shortName.toLowerCase() + ' against the ' + b.shortName.toLowerCase() + ' won\'t fix the lighthouse — each has its own job.' : 'Those two have different jobs along Marrow Bay.';
}

function paintItemIcon(ctx, id, cx, cy, size) {
  var c = M.artCore;
  ctx.save(); ctx.translate(cx, cy); ctx.scale(size / 64, size / 64); ctx.lineJoin = 'round'; ctx.lineCap = 'round';

  if (id === 'tinderbox') {
    c.drawEllip(ctx, 0, 12, 24, 11, '#5e3b14');
    var g = c.linGrad(ctx, -22, -8, 22, 14, [[0, '#f3ce74'], [0.5, '#c98f32'], [1, '#7a4d16']]);
    c.drawBox(ctx, -23, -4, 46, 16, g); c.drawEllip(ctx, 0, -4, 23, 10, g, '#fff0b8', 2);
    ctx.strokeStyle = '#52300c'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(-9, -4); ctx.quadraticCurveTo(-4, -9, 0, -4); ctx.quadraticCurveTo(4, -9, 9, -4); ctx.stroke();
    ctx.strokeStyle = '#b9c8d4'; ctx.lineWidth = 3.5; ctx.beginPath(); ctx.arc(14, -14, 9, 0.3, Math.PI * 1.35); ctx.stroke();
    c.drawPoly(ctx, [[-12, -23], [-9, -17], [-3, -15], [-9, -13], [-12, -7], [-15, -13], [-21, -15], [-15, -17]], '#ffe990');
  } else if (id === 'tidenote') {
    ctx.rotate(-0.12); c.drawPill(ctx, -21, -24, 42, 48, 4, '#e7d5af', '#6c5130', 2.4);
    c.drawSegs(ctx, [[-13, -14, 13, -14], [-13, -7, 13, -7], [-13, 0, 13, 0], [-13, 7, 5, 7]], '#5a4633', 2.2);
    c.drawSegs(ctx, [[-21, 14, 21, 14]], '#a8342a', 2.5); c.drawDisc(ctx, 8, 14, 6.5, '#c23a2f', '#f5b8a4', 1.4);
  } else if (id === 'oilcan') {
    ctx.strokeStyle = '#734a26'; ctx.lineWidth = 4.5; ctx.beginPath(); ctx.arc(-16, 8, 9, Math.PI * 0.5, Math.PI * 1.65); ctx.stroke();
    c.drawSegs(ctx, [[4, -5, 24, -22]], '#c49654', 4); c.drawDisc(ctx, 25, -17, 3.6, '#f8c94c');
    c.drawPoly(ctx, [[-16, 22], [-10, -4], [10, -4], [16, 22]], c.linGrad(ctx, -16, 0, 18, 22, [[0, '#d6894e'], [0.55, '#9d582c'], [1, '#583016']]), '#f4d3a4', 2); c.drawBox(ctx, -8, -9, 16, 6, '#dfae5c');
  } else if (id === 'sprat') {
    ctx.rotate(-0.22);
    ctx.fillStyle = c.linGrad(ctx, -24, -10, 24, 10, [[0, '#f3bf6c'], [0.5, '#c87734'], [1, '#7a441e']]); ctx.strokeStyle = '#ffdfb0'; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.moveTo(-24, 0); ctx.quadraticCurveTo(-4, -15, 18, -3); ctx.lineTo(28, -11); ctx.lineTo(24, 0); ctx.lineTo(28, 11); ctx.lineTo(18, 3); ctx.quadraticCurveTo(-4, 15, -24, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    c.drawBox(ctx, -5, -10, 12, 20, '#efe3c6', '#a27f50', 1.5); c.drawDisc(ctx, -15, -2, 2.4, '#1b1612');
  } else if (id === 'crank') {
    c.drawSegs(ctx, [[-18, 18, -18, 0], [-18, 0, 14, -12], [14, -12, 14, -22]], '#d9a441', 7.5);
    c.drawSegs(ctx, [[-18, 16, -18, 0], [-18, 0, 14, -12]], '#fff0b0', 2);
    c.drawDisc(ctx, -18, 18, 8, '#996a1c', '#f5d78c', 2); c.drawBox(ctx, -21, 15, 6, 6, '#1f160d');
    c.drawPill(ctx, 7, -28, 18, 9, 4, '#8b4726', '#f2be8a', 1.8);
  } else if (id === 'fogbell') {
    c.drawPill(ctx, -5, -28, 10, 16, 4, '#6c3b1e', '#dca574', 1.8);
    ctx.fillStyle = c.linGrad(ctx, -20, -10, 22, 18, [[0, '#fae08c'], [0.55, '#cf942c'], [1, '#7a5111']]); ctx.strokeStyle = '#fff2be'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(-9, -12); ctx.quadraticCurveTo(-12, 5, -23, 17); ctx.lineTo(23, 17); ctx.quadraticCurveTo(12, 5, 9, -12); ctx.closePath(); ctx.fill(); ctx.stroke();
    c.drawDisc(ctx, 0, 21, 5.5, '#e8b64d');
  } else if (id === 'lampoil') {
    c.drawBox(ctx, -6, -27, 12, 8, '#9e6839');
    var lg = ctx.createRadialGradient(-6, 4, 3, 0, 8, 22);
    lg.addColorStop(0, '#ffdf78'); lg.addColorStop(0.55, '#d47f1e'); lg.addColorStop(1, '#6d350a');
    ctx.fillStyle = lg; ctx.strokeStyle = '#ffebb2'; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.moveTo(-7, -19); ctx.lineTo(-7, -9); ctx.quadraticCurveTo(-21, -2, -20, 14);
    ctx.quadraticCurveTo(-19, 25, 0, 25); ctx.quadraticCurveTo(19, 25, 20, 14); ctx.quadraticCurveTo(21, -2, 7, -9); ctx.lineTo(7, -19); ctx.closePath(); ctx.fill(); ctx.stroke();
    c.drawBox(ctx, -12, 4, 24, 11, '#f2e4c4', '#74481b', 1.4);
  } else if (id === 'chestkey') {
    ctx.rotate(-0.45); c.drawDisc(ctx, -14, 0, 10, null, '#f6d67a', 4.5);
    c.drawSegs(ctx, [[-4, 0, 25, 0], [15, 0, 15, 10], [22, 0, 22, 12]], '#f6d67a', 4.5);
    ctx.strokeStyle = '#c93c30'; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.moveTo(-22, -7); ctx.quadraticCurveTo(-28, -14, -18, -17); ctx.stroke();
  } else if (id === 'prism') {
    c.drawPoly(ctx, [[0, -26], [24, 16], [0, 25], [-24, 16]], c.linGrad(ctx, -22, -20, 22, 22, [[0, '#eef9ff'], [0.45, '#9cd8f0'], [0.75, '#f6d992'], [1, '#68a6c7']]), '#ffffff', 2.2);
    c.drawSegs(ctx, [[0, -26, 0, 25], [-14, 6, 0, -4], [0, -4, 14, 6]], 'rgba(255,255,255,0.72)', 1.6);
  } else if (id === 'wick' || id === 'primedwick') {
    var pr = id === 'primedwick';
    ctx.strokeStyle = pr ? '#e0a94c' : '#e6dcc5'; ctx.lineWidth = 9; ctx.beginPath(); ctx.arc(0, 4, 16, 0.25, Math.PI * 1.82); ctx.stroke();
    ctx.strokeStyle = pr ? '#ffe79e' : '#ffffff'; ctx.lineWidth = 2.2; ctx.setLineDash([4, 4]); ctx.beginPath(); ctx.arc(0, 4, 16, 0.25, Math.PI * 1.82); ctx.stroke(); ctx.setLineDash([]);
    c.drawSegs(ctx, [[13, -4, 15, -22]], pr ? '#d98f26' : '#d5c7a8', 8);
    if (pr) { c.drawDisc(ctx, 15, -23, 5.5, '#ffe680'); c.drawDisc(ctx, 21, -13, 3.2, '#ffbe3d'); }
  }
  ctx.restore();
}

M.items = { ITEM_CATALOG: ITEM_CATALOG, getItemDefinition: getItemDefinition, combineInventoryItems: combineInventoryItems, getWrongCombinationLine: getWrongCombinationLine, paintItemIcon: paintItemIcon };
