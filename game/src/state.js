/* Game state, story flags, NPC memory ledger, inventory, and context-aware hints. */
'use strict';

var M = window.MARROW = window.MARROW || {};

function createGameState() {
  return {
    mode: 'title', scene: 'quay', prevScene: null, time: 0, fadeAlpha: 0, fadeTarget: 0, fadeCallback: null,
    wren: { x: 420, y: 550, facing: 1, walkPath: [], walkPhase: 0, isWalking: false, pendingAction: null, scale: 1 },
    activeVerb: 'use', selectedItem: null, hoveredHotspot: null, hoveredVerb: null, hoveredSlot: -1,
    showLabels: true, mouse: { x: 640, y: 360, inside: true },
    inventory: ['tinderbox', 'tidenote'],
    flags: {
      readTideNote: false, readTideBoard: false, tookOilCan: false, oiledWinch: false, tookSprat: false,
      fedMackerel: false, tookCrank: false, hoistedCrate: false, returnedBell: false, unlockedChest: false,
      unlockedLighthouse: false, tookWick: false, placedPrism: false, placedWick: false, pouredOil: false, lampLit: false, heardStarling: false,
    },
    memory: { metBram: false, bramTone: null, askedAboutOrin: false, promisedLight: false, bramCommentedCat: false, bramAtBase: false, bramTalkCount: 0, kindnessScore: 0 },
    lookCounts: {}, visitedScenes: { quay: true }, hintsUsed: 0, actionsTaken: 0,
    dialogue: { queue: [], current: null, timer: 0, choices: null, choiceSpeaker: null, choicePrompt: null, hoveredChoice: -1, lastRect: null },
    tideLock: { open: false, pins: [0, 0, 0], hoveredPin: -1 },
    endingTimer: 0, muted: false, debugBounds: [],
  };
}

function resetGameState(st) {
  var fresh = createGameState();
  Object.keys(fresh).forEach(function (k) { st[k] = fresh[k]; });
  st.mode = 'playing'; return st;
}

function hasInventoryItem(st, id) { return st.inventory.indexOf(id) !== -1; }
function addInventoryItem(st, id) { if (!hasInventoryItem(st, id)) st.inventory.push(id); }
function removeInventoryItem(st, id) {
  var i = st.inventory.indexOf(id);
  if (i !== -1) st.inventory.splice(i, 1);
  if (st.selectedItem === id) st.selectedItem = null;
}
function incrementLookCount(st, key) { st.lookCounts[key] = (st.lookCounts[key] || 0) + 1; return st.lookCounts[key]; }

function getContextHint(st) {
  var f = st.flags;
  if (st.mode === 'ending' || f.lampLit) return 'The Fresnel lamp burns bright — the Starling is already gliding safely into Marrow Bay.';
  if (!f.readTideBoard && st.scene === 'quay') return 'Orin always chalks tonight\'s tide mark on the Quay Tide-Board, and that oil can on the barrel looks useful.';
  if (!f.tookOilCan) return 'That rusty spouted oil can on the herring barrel at Marrow Quay might free seized ironwork.';
  if (!f.oiledWinch) return 'Check the Harbour-Master\'s Net Loft — the rope winch over the sea-cellar is rusted tight.';
  if (!f.tookSprat && !f.fedMackerel) return 'Bram left a tin lunchbox on the Net Loft workbench. Smells like smoked fish for a certain harbour cat.';
  if (!f.fedMackerel) return 'Follow the Cliff Path up from the Quay — Mackerel is guarding something bright under the cairn stones.';
  if (!f.tookCrank) return 'Mackerel stepped away from the cairn niche on the Cliff Path. Take the brass crank tucked inside.';
  if (!f.hoistedCrate) return 'Bring the brass crank back to the oiled winch in the Net Loft to haul up whatever is in the sea-cellar.';
  if (!f.returnedBell) return 'That engraved brass fog-bell belongs to Bram on Marrow Quay. He will want it back right away.';
  if (!f.unlockedChest) return 'Use Bram\'s brass key on Orin\'s cedar tool chest inside the Net Loft to get the spare glass prism.';
  if (!f.readTideBoard) return 'Before climbing to the Lighthouse Base, read the chalked Tide-Board back on Marrow Quay.';
  if (!f.unlockedLighthouse) return 'Head past the Cliff Path to the Lighthouse Base and dial Ebb, Half-Moon, Third Bell on the Watch-Door lock.';
  if (!f.tookWick && !f.placedWick) return 'Check Orin\'s storm-box by the Lighthouse Base porch — he keeps a dry braided wick sealed inside.';
  if (st.scene !== 'lamproom') return 'Step through the open Lighthouse Watch-Door to climb up to the Lamp Room.';
  if (!f.placedPrism) return 'Fit the cut-glass Fresnel prism into the cracked lamp housing before lighting the burner.';
  if (!f.placedWick && !hasInventoryItem(st, 'primedwick')) return 'Thread the braided wick into the burner — or soak it first with the lamp-oil flask in my satchel.';
  if (!f.pouredOil) return 'Pour the sealed lamp-oil flask into the brass burner reservoir so the wick can drink it up.';
  return 'Everything is set — strike my brass tinderbox against the oiled Fresnel burner to relight Marrow Bay!';
}

function setFlags(st, list) { list.split(',').forEach(function (k) { st.flags[k] = true; }); }

function applyUrlQueryState(st, search) {
  if (!search) return;
  var p; try { p = new URLSearchParams(search); } catch (e) { return; }
  var shot = p.get('shot'), sc = p.get('scene');
  if (p.get('play') === '1' || shot || sc) st.mode = 'playing';
  if (sc && ['quay', 'netloft', 'cliff', 'base', 'lamproom'].indexOf(sc) !== -1) { st.scene = sc; st.visitedScenes[sc] = true; }
  var give = p.get('give');
  if (give) give.split(',').forEach(function (id) { if (id.trim()) addInventoryItem(st, id.trim()); });

  if (shot === 'cover') {
    st.scene = 'quay'; st.wren.x = 408; st.wren.y = 562; st.wren.facing = 1;
    st.inventory = ['tinderbox', 'tidenote']; st.activeVerb = 'take'; st.mouse = { x: 688, y: 462, inside: true };
    st.dialogue.current = { speaker: 'Wren', color: '#f5cb78', x: 520, y: 18, duration: 99, text: 'The lighthouse is dark and the doctor\'s boat nears the shoals. Best grab that oil can and speak with Bram.' };
  } else if (shot === 'puzzle') {
    st.scene = 'netloft'; st.wren.x = 505; st.wren.y = 556; st.wren.facing = 1;
    st.inventory = ['tinderbox', 'tidenote', 'oilcan', 'sprat']; setFlags(st, 'tookOilCan,tookSprat');
    st.selectedItem = 'oilcan'; st.mouse = { x: 778, y: 344, inside: true };
    st.dialogue.current = { speaker: 'Wren', color: '#f5cb78', x: 520, y: 18, duration: 99, text: 'The cellar winch is seized solid with salt rust — a good squirt from this oil can should free the gears.' };
  } else if (shot === 'memory') {
    st.scene = 'base'; st.wren.x = 515; st.wren.y = 568; st.wren.facing = -1;
    setFlags(st, 'tookOilCan,oiledWinch,tookSprat,fedMackerel,tookCrank,hoistedCrate,returnedBell,readTideBoard');
    st.memory.metBram = true; st.memory.bramTone = 'kind'; st.memory.bramAtBase = true; st.memory.kindnessScore = 3;
    st.inventory = ['tinderbox', 'tidenote', 'lampoil', 'prism', 'wick']; st.mouse = { x: 635, y: 178, inside: true };
  } else if (shot === 'ending') {
    st.mode = 'ending'; st.scene = 'lamproom'; st.wren.x = 472; st.wren.y = 564; st.wren.facing = 1;
    setFlags(st, 'tookOilCan,oiledWinch,tookSprat,fedMackerel,tookCrank,hoistedCrate,returnedBell,unlockedChest,readTideBoard,unlockedLighthouse,tookWick,placedPrism,placedWick,pouredOil,lampLit,heardStarling');
    st.memory.metBram = true; st.memory.bramTone = 'kind'; st.memory.bramAtBase = true;
    st.memory.askedAboutOrin = true; st.memory.promisedLight = true; st.memory.kindnessScore = 4;
    st.inventory = ['tinderbox', 'tidenote', 'chestkey']; st.mouse = { x: 1082, y: 556, inside: true }; st.endingTimer = 4.2;
  }
}

M.state = {
  createGameState: createGameState, resetGameState: resetGameState, hasInventoryItem: hasInventoryItem,
  addInventoryItem: addInventoryItem, removeInventoryItem: removeInventoryItem, incrementLookCount: incrementLookCount,
  getContextHint: getContextHint, applyUrlQueryState: applyUrlQueryState,
};
