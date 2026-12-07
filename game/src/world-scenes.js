/* World scene layouts, walkmasks, dynamic hotspots with persistent pill labels, and evolving Look prose. */
'use strict';

var M = window.MARROW = window.MARROW || {};

var SCENE_DATA = {
  quay: { id: 'quay', title: 'Marrow Quay', surface: 'stone', scaleTop: 0.96, scaleBottom: 1.24,
    walkPolygons: [[[140, 466], [1160, 456], [1235, 622], [75, 622]]],
    blockedPolygons: [[[606, 488], [704, 488], [704, 540], [606, 540]]],
    entrances: { default: { x: 408, y: 564, facing: 1 }, netloft: { x: 248, y: 516, facing: 1 }, cliff: { x: 1055, y: 522, facing: -1 } } },
  netloft: { id: 'netloft', title: 'Harbour-Master\'s Net Loft', surface: 'wood', scaleTop: 0.96, scaleBottom: 1.18,
    walkPolygons: [[[148, 494], [892, 494], [968, 622], [92, 622]]], blockedPolygons: [],
    entrances: { default: { x: 225, y: 544, facing: 1 }, quay: { x: 225, y: 544, facing: 1 } } },
  cliff: { id: 'cliff', title: 'Foggy Cliff Path', surface: 'stone', scaleTop: 0.88, scaleBottom: 1.14,
    walkPolygons: [[[120, 504], [560, 488], [1118, 478], [1178, 616], [92, 616]]], blockedPolygons: [],
    entrances: { default: { x: 185, y: 558, facing: 1 }, quay: { x: 185, y: 558, facing: 1 }, base: { x: 1035, y: 522, facing: -1 } } },
  base: { id: 'base', title: 'Lighthouse Base', surface: 'stone', scaleTop: 0.94, scaleBottom: 1.16,
    walkPolygons: [[[122, 506], [982, 496], [1072, 618], [90, 618]]], blockedPolygons: [],
    entrances: { default: { x: 215, y: 558, facing: 1 }, cliff: { x: 215, y: 558, facing: 1 }, lamproom: { x: 785, y: 536, facing: -1 } } },
  lamproom: { id: 'lamproom', title: 'The Lamp Room', surface: 'wood', scaleTop: 0.96, scaleBottom: 1.16,
    walkPolygons: [[[225, 514], [1065, 514], [1115, 620], [168, 620]]], blockedPolygons: [],
    entrances: { default: { x: 965, y: 556, facing: -1 }, base: { x: 965, y: 556, facing: -1 } } },
};

var walkGrids = {};

function getWalkGrid(sceneId) {
  if (!walkGrids[sceneId]) walkGrids[sceneId] = M.pathfinding.buildWalkGrid(SCENE_DATA[sceneId].walkPolygons, SCENE_DATA[sceneId].blockedPolygons);
  return walkGrids[sceneId];
}

function getCurrentScene(st) { return SCENE_DATA[st.scene] || SCENE_DATA.quay; }

function hs(id, name, rect, walkTo, facing, defaultVerb, cursor, glint, pill, pillPos) {
  return { id: id, name: name, rect: rect, walkTo: walkTo, facing: facing, defaultVerb: defaultVerb, cursor: cursor, glint: glint, pill: pill || null, pillPos: pillPos || null };
}

function getSceneHotspots(st) {
  var f = st.flags, m = st.memory;
  if (st.scene === 'quay') {
    var q = [
      hs('door_netloft', 'Net Loft Door', [176, 250, 96, 200], [248, 502], -1, 'use', 'exit', [224, 355], 'Net Loft', [220, 404]),
      hs('tide_board', 'Chalked Tide-Board', [338, 286, 128, 152], [406, 488], -1, 'look', 'eye', [402, 336], 'Tide-Board', [402, 256]),
      hs('moored_skiff', 'Moored Skiff', [510, 352, 160, 74], [572, 476], 1, 'look', 'eye', null),
      hs('exit_cliff', 'Cliff Path Steps', [1065, 285, 195, 245], [1082, 514], 1, 'use', 'exit', [1152, 412], 'Cliff Stairs', [1166, 456]),
    ];
    if (!f.tookOilCan) q.push(hs('oil_can', 'Spouted Oil Can', [616, 408, 86, 76], [562, 536], 1, 'take', 'hand', [656, 442], 'Oil Can', [656, 560]));
    if (!m.bramAtBase) q.push(hs('bram_quay', 'Bram the Ferryman', [804, 346, 118, 192], [764, 532], 1, 'talk', 'talk', [860, 424], 'Bram', [862, 336]));
    return q;
  }
  if (st.scene === 'netloft') {
    var l = [
      hs('exit_quay', 'Door to Marrow Quay', [52, 206, 122, 278], [192, 532], -1, 'use', 'exit', [114, 348], 'Quay Door', [114, 342]),
      hs('tool_chest', f.unlockedChest ? 'Open Tool Chest' : 'Orin\'s Tool Chest', [232, 388, 156, 112], [315, 536], -1, 'use', 'hand', f.unlockedChest ? null : [309, 428], 'Tool Chest', [309, 362]),
      hs('hanging_nets', 'Sea-Glass Floats', [248, 134, 172, 112], [350, 518], -1, 'look', 'eye', null),
      hs('seized_winch', f.hoistedCrate ? 'Hoisted Cellar Winch' : (f.oiledWinch ? 'Oiled Rope Winch' : 'Seized Rope Winch'), [652, 268, 168, 198], [565, 542], 1, 'use', 'hand', f.hoistedCrate ? null : [794, 348], 'Rope Winch', [742, 470]),
      hs('workbench', 'Copper Workbench', [1064, 286, 160, 175], [905, 548], 1, 'look', 'eye', null, f.tookSprat ? 'Workbench' : null, [1132, 304]),
    ];
    if (!f.tookSprat) l.push(hs('lunch_tin', 'Bram\'s Lunch Tin', [936, 330, 106, 84], [860, 544], 1, 'take', 'hand', [990, 368], 'Lunch Tin', [990, 316]));
    return l;
  }
  if (st.scene === 'cliff') {
    return [
      hs('exit_quay_cliff', 'Path to Marrow Quay', [30, 388, 168, 212], [165, 558], -1, 'use', 'exit', [106, 488], 'Quay Path', [118, 492]),
      hs('hawthorn_tree', 'Wind-Bent Hawthorn', [272, 212, 182, 212], [366, 522], -1, 'look', 'eye', null),
      hs('mackerel_cat', 'Mackerel the Cat', f.fedMackerel ? [666, 444, 96, 74] : [748, 366, 98, 76], [640, 530], 1, 'talk', 'talk', f.fedMackerel ? null : [796, 404], 'Mackerel', f.fedMackerel ? [712, 424] : [795, 344]),
      hs('cairn_niche', f.tookCrank ? 'Empty Cairn Niche' : (f.fedMackerel ? 'Brass Winch Crank' : 'Loose Cairn Slate'), [768, 428, 102, 74], [744, 536], 1, f.fedMackerel && !f.tookCrank ? 'take' : 'look', f.fedMackerel && !f.tookCrank ? 'hand' : 'eye', f.tookCrank ? null : [818, 458], f.tookCrank ? null : (f.fedMackerel ? 'Brass Crank' : 'Cairn Niche'), [830, 514]),
      hs('exit_base', 'Lighthouse Causeway', [1062, 260, 192, 255], [1060, 512], 1, 'use', 'exit', [1144, 386], 'Lighthouse', [1144, 326]),
    ];
  }
  if (st.scene === 'base') {
    var b = [
      hs('exit_cliff_base', 'Back to Cliff Path', [34, 372, 166, 224], [176, 552], -1, 'use', 'exit', [110, 482], 'Cliff Path', [114, 486]),
      hs('basalt_shoals', 'Blind Shoals Surf', [118, 225, 220, 140], [265, 538], -1, 'look', 'eye', null),
      hs('storm_box', f.tookWick ? 'Open Storm-Box' : 'Orin\'s Storm-Box', [524, 400, 136, 104], [564, 542], -1, f.tookWick ? 'look' : 'take', f.tookWick ? 'eye' : 'hand', f.tookWick ? null : [592, 444], f.tookWick ? null : 'Storm-Box', [592, 378]),
      hs('watch_door', f.unlockedLighthouse ? 'Climb to Lamp Room' : 'Tide-Locked Watch-Door', [712, 262, 156, 234], [786, 526], 1, 'use', f.unlockedLighthouse ? 'exit' : 'hand', [790, 384], f.unlockedLighthouse ? 'Lamp Room' : 'Watch-Door', [790, 236]),
    ];
    if (m.bramAtBase) b.push(hs('bram_base', 'Bram with Fog-Bell', [302, 360, 120, 200], [465, 556], -1, 'talk', 'talk', [362, 444], 'Bram', [358, 368]));
    return b;
  }
  return [
    hs('starling_window', 'Bay Window & Starling', [148, 174, 270, 198], [330, 548], -1, 'look', 'eye', [255, 312], 'Starling', [255, 260]),
    hs('fresnel_lamp', f.lampLit ? 'Blazing Fresnel Beacon' : 'Great Fresnel Lamp', [536, 150, 208, 312], [494, 548], 1, 'use', 'hand', f.lampLit ? null : [640, 294], f.lampLit ? null : 'Fresnel Lamp', [640, 142]),
    hs('keeper_ledger', 'Orin\'s Keeper Ledger', [868, 366, 138, 136], [835, 548], 1, 'look', 'eye', [936, 408], 'Ledger', [936, 352]),
    hs('exit_base_stairs', 'Stairs to Tower Base', [1062, 378, 152, 164], [1032, 548], 1, 'use', 'exit', [1136, 456], 'Stairs Down', [1136, 368]),
  ];
}

var STATIC_LOOKS = {
  door_netloft: ['The Harbour-Master\'s Net Loft. Warm copper lamplight spills through its timber panes onto the wet stone.', 'Smells of tarred hemp, dried kelp, and cedar shavings — Orin stores half his spare lighthouse gear inside.'],
  oil_can: ['A dented tin squirt-can of machine oil left atop an overturned herring barrel, glinting in the harbour light.', 'Nothing frees salt-seized coastal iron faster than a thumb-squirt from a can like that.'],
  bram_quay: ['Bram Vane, ferryman of Marrow Bay for thirty winters. His hand-lantern throws warm gold across his salt-grey beard.', 'He keeps glancing out past the breakwater, listening for the Starling\'s distant fog-horn.'],
  exit_cliff: ['Rain-slick granite steps climbing out of the harbour toward the heather cliff path and lighthouse headland.', 'The lantern on the corner post flickers bravely against the creeping mist.'],
  exit_quay: ['Heavy tarred oak door leading back out to Marrow Quay and the sea breeze.'],
  hanging_nets: ['Green glass fishing floats tangled in olive hemp nets. They chime softly whenever a gust leans on the walls.', 'Orin taught me to tell storm glass from fair glass by the clear ring of it.'],
  lunch_tin: ['Bram\'s dented tin lunchbox under the copper lamp — a glossy smoked sprat wrapped in paper labelled "For Mackerel".', 'Still faintly warm from the smokehouse. Mackerel would trade half the cliffside for this.'],
  workbench: ['Orin\'s tidy timber workbench, warmed by a copper hanging lamp. Spare glass chimneys, rolled sea charts, and brass tools line the wall.', 'Carved into the bench corner: "Keep the glass clear, keep the wick dry, never let the bay go dark."'],
  exit_quay_cliff: ['The slate trail winds back down toward the warm lanterns of Marrow Quay.'],
  hawthorn_tree: ['An ancient hawthorn bent permanently inland by fifty years of salt gales. Its twigs rattle softly in the dusk breeze.', 'From beneath its boughs you can see both the glowing quay below and the dark lighthouse spire ahead.'],
  exit_base: ['The weathered granite causeway climbs onward to the base of Marrow Lighthouse.'],
  exit_cliff_base: ['The stone footpath drops back toward the hawthorn ridge and cliff path.'],
  basalt_shoals: ['Black basalt teeth churning the grey surf white. No wonder ships dread the Blind Shoals without our amber beam.', 'Out past the mist line, a faint fog-horn moans once — the Starling is waiting patiently for the light.'],
  keeper_ledger: ['Orin\'s open ledger reads: "Fit the spare prism cleanly, prime a dry wick with refined oil (in hand or in the cup), and strike true."', 'Margin note in Orin\'s steady hand: "Wren has the calmest hands on the coast. The bay will be safe tonight."'],
  exit_base_stairs: ['Wrought-iron spiral stairs descending back to the Lighthouse Base.'],
};

function getHotspotLookText(st, id) {
  var f = st.flags, m = st.memory, n = M.state.incrementLookCount(st, st.scene + ':' + id);
  if (id === 'tide_board') {
    f.readTideBoard = true;
    return n === 1
      ? 'Orin\'s chalk is still crisp: "TONIGHT\'S SAFE CHANNEL: EBB TIDE · HALF-MOON · THIRD BELL — Set the Watch-Door pins to match."'
      : 'Ebb Tide, Half-Moon, Third Bell. Orin matches the Watch-Door lock to the evening tide so storm-drifters stay out.';
  }
  if (id === 'moored_skiff') return f.returnedBell ? 'Bram\'s mooring skiff rocks softly on the rising swell while Bram keeps watch up at the tower cliff.' : (n === 1 ? 'Bram\'s flat-bottomed ferry skiff, painted weather-grey and smelling faintly of mackerel bait.' : 'Too low in the fog to cross the Blind Shoals without the lighthouse beam overhead.');
  if (id === 'tool_chest') return f.unlockedChest ? 'Orin\'s cedar tool chest stands open, lined in soft green baize where the spare Fresnel prism rested safely.' : (n === 1 ? 'Orin\'s stout cedar tool chest, clasped with a brass padlock. His Tide-Note says Bram holds the spare chest key.' : 'Stamped "ORIN — OPTICAL SPARES" across the lid. Definitely needs Bram\'s brass key.');
  if (id === 'seized_winch') {
    if (f.hoistedCrate) return 'The oiled winch holds steady with Orin\'s brass crank locked in place, the sea-crate hoisted high above the cellar dark.';
    if (f.oiledWinch) return 'The ratchet teeth gleam wet with machine oil and turn freely — just needs a square-socket brass crank to haul the rope.';
    return n === 1 ? 'An iron rope winch straddling the cellar trapdoor. Its toothed ratchet is crusted solid with salt rust — and its crank is missing.' : 'A squirt of machine oil will free those rusted pawls, and once I find the crank I can haul up whatever waits below.';
  }
  if (id === 'mackerel_cat') return f.fedMackerel ? (n === 1 ? 'Mackerel sits washing one ginger whisker by the path, purring loud enough to rival the surf.' : 'Every harbour needs a three-legged sentry who accepts payment in smoked sprats.') : (n === 1 ? 'Mackerel, Marrow Bay\'s proud three-legged ginger tabby. Perched squarely above a loose stone niche, glaring if I reach close.' : 'Something brass glints right beneath his paws. Only a proper fish bribe is going to move him.');
  if (id === 'cairn_niche') return f.tookCrank ? 'Just damp slate and heather roots now — Mackerel\'s shiny brass trophy is safe in my satchel.' : (f.fedMackerel ? 'With Mackerel happily occupied, I can clearly see Orin\'s missing Brass Winch Crank wedged behind the loose slate!' : 'Something bright and brass catches the dusk light inside the cairn hollow, but Mackerel\'s twitching paw dares me to try.');
  if (id === 'bram_base') return n === 1 ? 'Bram stands braced against the sea breeze, ringing his grandfather\'s brass fog-bell steadily toward the shoals.' : (m.bramTone === 'kind' ? 'He catches my eye and nods warmly — glad to share the watch with a kindred lamplighter.' : 'Even after our brisk start on the quay, returning his bell put an unmistakable warmth in his stride.');
  if (id === 'storm_box') return f.tookWick ? 'Orin\'s ironbound storm-box stands empty now, smelling faintly of beeswax and dry linen.' : (n === 1 ? 'Orin\'s weatherproof iron porch locker. Inside sits a fresh braided cotton storm-wick, sealed completely dry.' : 'Every keeper keeps a dry spare wick by the threshold in case sea damp ruins the lantern.');
  if (id === 'watch_door') return f.unlockedLighthouse ? 'The bronze-banded Watch-Door stands ajar, revealing the spiral brass handrail climbing to the Lamp Room.' : (n === 1 ? 'A stout bronze Watch-Door barred by Orin\'s three-pin brass Tide Lock: Tide, Moon, and Bell.' : (f.readTideBoard ? 'Tonight\'s Quay Tide-Board mark is Ebb Tide · Half-Moon · Third Bell — time to set those three brass pins.' : 'Three rotatable brass pins. Orin chalks tonight\'s tide combination on the Quay Tide-Board.'));
  if (id === 'starling_window') return f.lampLit ? 'Our golden beam sweeps right across the Starling\'s bow! Her green running light turns cleanly into the safe channel!' : (n === 1 ? 'Through the misted glass I can make out the tiny running lights of the packet boat Starling, waiting beyond the reefs.' : 'Dr. Halvorsen is aboard with medicine for Keeper Orin. Hold steady, Starling — light is coming.');
  if (id === 'fresnel_lamp') {
    if (f.lampLit) return 'The great Fresnel beacon roars golden and steady, throwing twin shafts of warm amber miles into the coastal dusk.';
    var needs = [];
    if (!f.placedPrism) needs.push('the spare cut-glass prism');
    if (!f.placedWick) needs.push('a braided storm-wick');
    if (!f.pouredOil) needs.push('refined lamp oil');
    return needs.length === 0 ? 'Prism fitted, braided wick seated, reservoir brimming with amber oil — all it needs now is a spark from my Brass Tinderbox!' : 'Orin\'s grand Fresnel lamp sits dark and quiet. It still needs ' + needs.join(', ') + ' before I can strike a flame.';
  }
  var table = STATIC_LOOKS[id];
  return table ? table[(n - 1) % table.length] : 'Salt-weathered stonework and sea mist.';
}

M.worldScenes = { SCENE_DATA: SCENE_DATA, getWalkGrid: getWalkGrid, getCurrentScene: getCurrentScene, getSceneHotspots: getSceneHotspots, getHotspotLookText: getHotspotLookText };
