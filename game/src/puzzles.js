/* Story puzzle logic, Bram's memory-aware branching dialogues, Tide Lock, and ending sequence. */
'use strict';

var M = window.MARROW = window.MARROW || {};

function qLine(sp, text, x) { return { speaker: sp, x: x, y: 18, text: text }; }
function say(st, sp, text, x) { M.dialogue.sayLine(st, sp, text, x, 18); }
function blip(f) { if (M.audio) M.audio.playUiBlip(f); }

function openBramDialogue(state, atBase) {
  var m = state.memory, f = state.flags, dlg = M.dialogue;
  m.metBram = true; m.bramTalkCount++;

  if (!atBase) {
    if (!m.bramTone) {
      dlg.openChoiceMenu(state, 'Bram', '"Dusk\'s closing fast, Wren. Old Orin\'s laid up inland and the tower\'s black as pitch. How\'re you holding up?"', [
        { label: '"Don\'t worry, Bram — I\'ll get Orin\'s lamp burning before the Starling hits the shoals."', action: function (st) {
          st.memory.bramTone = 'kind'; st.memory.promisedLight = true; st.memory.kindnessScore++;
          dlg.startDialogueQueue(st, [
            qLine('Bram', 'Steady words for a rough evening, kid. That warms these old bones more than my pocket flask.', 862),
            qLine('Bram', 'Orin left his chest key with me — though last winter\'s gale swallowed my grandfather\'s fog-bell under the Net Loft.', 862),
            qLine('Wren', 'Under the Net Loft? I\'ll check the cellar winch — if your bell\'s down there, I\'ll bring it back.', st.wren.x),
          ]);
        } },
        { label: '"Just hand over Orin\'s chest key, Bram. We\'ve no time for harbour chatter."', action: function (st) {
          st.memory.bramTone = 'blunt';
          dlg.startDialogueQueue(st, [
            qLine('Bram', 'Sharp as an east gale tonight, eh? Orin told me never to part with his key till the tower was in patient hands.', 862),
            qLine('Bram', 'Prove your care: last storm washed my grandfather\'s brass fog-bell into the Net Loft sea-cellar. Haul it back and the key is yours.', 862),
          ]);
        } },
        { label: '"Tell me about the Starling — how close is Dr. Halvorsen?"', action: function (st) {
          st.memory.bramTone = 'kind'; st.memory.kindnessScore++;
          dlg.startDialogueQueue(st, [
            qLine('Bram', 'She\'s idling past the outer reef till she spots our amber beam. Without my lost fog-bell under the Net Loft floor, I can\'t sound the shoals.', 862),
            qLine('Bram', 'Bring me back that brass bell and I\'ll gladly pass you Orin\'s tool-chest key.', 862),
          ]);
        } },
      ]);
      return;
    }

    var choices = [];
    if (f.fedMackerel) choices.push({ remembered: true, tag: '★ Fed Mackerel', label: '"I gave Mackerel your smoked sprat up on the cliff — he\'s purring like a kettle."', action: function (st) {
      st.memory.bramCommentedCat = true; st.memory.kindnessScore++;
      dlg.startDialogueQueue(st, [
        qLine('Bram', 'Ha! Good on you, Wren! That three-legged rascal remembers a kindness longer than half the council.', 862),
        qLine('Bram', 'See what he was guarding under that cairn stone? Bet it\'ll get that rusted Net Loft winch turning again.', 862),
      ]);
    } });
    if (f.readTideNote) choices.push({ remembered: true, tag: '★ Orin\'s Note', label: '"Orin wrote to tell you he kept his promise to the sea."', action: function (st) {
      st.memory.askedAboutOrin = true; st.memory.kindnessScore++;
      dlg.startDialogueQueue(st, [
        qLine('Bram', '...Did the old lighthouse mule really write that? Twenty years ago we swore no vessel would wreck on our watch.', 862),
        qLine('Bram', 'Find my grandfather\'s bell beneath the Net Loft, Wren, and we\'ll keep that vow together tonight.', 862),
      ]);
    } });
    choices.push({ label: '"Where did you say your lost fog-bell ended up?"', action: function (st) {
      say(st, 'Bram', st.memory.bramTone === 'blunt'
        ? 'Still in a hurry, I see — though I appreciate asking straight. The surge carried my bell into the Net Loft sea-cellar.'
        : 'The winter surge swept it down beneath the Net Loft trapdoor — haul up the cellar crate and you\'ll hear it ring.', 862);
    } });
    choices.push({ label: '"I\'ll get right back to it, Bram."', action: function (st) { say(st, 'Bram', 'Keep your boots dry on the cobbles, young lamplighter.', 862); } });
    dlg.openChoiceMenu(state, 'Bram', m.bramTone === 'blunt'
      ? '"Back again, Wren? You\'re sharper than you let on — any word on my grandfather\'s bell?"'
      : '"Good to see that yellow oilskin coming down the jetty, Wren. Any luck in the fog?"', choices);
    return;
  }

  var baseChoices = [{ remembered: true, tag: '★ Returned Bell', label: '"Hear how clear your grandfather\'s bell rings from the tower cliff, Bram?"', action: function (st) {
    if (M.audio) M.audio.playBellChime();
    dlg.startDialogueQueue(st, [
      qLine('Bram', 'Clear as winter frost! Bringing this bell back meant the world to me, Wren. Every stroke warns the Starling clear of the rocks.', 358),
      qLine('Bram', st.memory.bramTone === 'blunt' ? 'Earlier I thought you were all brisk business — I\'m glad you proved me wrong.' : 'Just like you promised back on the quay, steady and true.', 358),
    ]);
  } }];
  if (f.fedMackerel) baseChoices.push({ remembered: true, tag: '★ Fed Mackerel', label: '"Mackerel followed me halfway up the cliff after that smoked sprat."', action: function (st) {
    st.memory.bramCommentedCat = true;
    say(st, 'Bram', 'Ha! Spotted his ginger tail twitching behind the hawthorn as I climbed up. You\'ve got the whole harbour cheering for you.', 358);
  } });
  baseChoices.push({ label: f.unlockedLighthouse ? '"The Watch-Door is open — I\'m heading up to the Lamp Room now!"' : '"Remind me how Orin\'s Watch-Door Tide Lock works?"', action: function (st) {
    say(st, 'Bram', st.flags.unlockedLighthouse
      ? 'Go light the bay, Wren! I\'ll hold this bell steady till your amber beam cuts the mist!'
      : 'Three brass pins: Tide, Moon, and Bell. Match tonight\'s Quay Tide-Board — Ebb, Half-Moon, Third Bell.', 358);
  } });
  dlg.openChoiceMenu(state, 'Bram', m.bramTone === 'kind'
    ? '"Still keeping watch for you, Wren. My grandfather\'s bell carries right out to the Starling!"'
    : '"You kept your word and brought my bell home, Wren — I won\'t forget it. Ready for the tower?"', baseChoices);
}

function triggerBeaconEnding(state) {
  state.flags.lampLit = true; state.flags.heardStarling = true;
  if (M.audio) { M.audio.playMatchIgnite(); setTimeout(function () { M.audio.playBeaconFanfare(); }, 340); }
  M.dialogue.startDialogueQueue(state, [
    qLine('Wren', 'Flint strikes steel — sparks catch the oiled wick — and the great Fresnel prism catches fire in pure amber gold!', 494),
    qLine('Bay', 'Across the fogbound channel, the Starling answers with two joyous blasts of her whistle and steers straight for Marrow Quay.', 640),
  ], function () { state.mode = 'ending'; state.endingTimer = 0.01; });
}

function openTideLockModal(state) { state.tideLock.open = true; state.tideLock.hoveredPin = -1; blip(390); }

function clickTideLockPin(state, pinIndex) {
  if (!state.tideLock.open) return;
  var counts = [2, 3, 3];
  state.tideLock.pins[pinIndex] = (state.tideLock.pins[pinIndex] + 1) % counts[pinIndex];
  blip(440 + state.tideLock.pins[pinIndex] * 60);
  if (state.tideLock.pins[0] === 1 && state.tideLock.pins[1] === 1 && state.tideLock.pins[2] === 2) {
    state.tideLock.open = false; state.flags.unlockedLighthouse = true;
    if (M.audio) M.audio.playWinchClank();
    say(state, 'Wren', 'Ebb Tide, Half-Moon, Third Bell — the brass tumblers drop with a heavy clack and the Watch-Door swings wide!', 760);
  }
}

var HOTSPOT_REFUSALS = {
  'mackerel_cat:oilcan': 'Mackerel recoils from the oil can with an offended flick of his ears. He wants fish, not grease.',
  'mackerel_cat:fogbell': 'Ringing a brass fog-bell at a cat is a reliable way to see him sprint to the next county.',
  'bram_quay:sprat': 'Bram grins: "Keep that smoked sprat for Mackerel, Wren — I packed it for the little rascal myself."',
  'bram_base:sprat': 'Bram grins: "Keep that smoked sprat for Mackerel, Wren — I packed it for the little rascal myself."',
  'bram_quay:oilcan': 'Bram laughs: "My knees creak in the damp, kid, not quite enough for machine oil yet!"',
  'bram_quay:tinderbox': 'Bram nods warmly: "Keep that tinderbox dry in your coat till you reach the Fresnel lamp."',
  'watch_door:chestkey': 'That warded brass key fits Orin\'s Net Loft cedar chest, not this three-pin Tide Lock.',
  'watch_door:oilcan': 'The Watch-Door\'s brass tide-pins already spin cleanly — they just need tonight\'s Tide-Board setting.',
  'tool_chest:crank': 'Prying open Orin\'s cedar optical chest with a winch crank would shatter the spare prism inside!',
};

function getSpecificHotspotRefusal(hid, itemId, def) {
  if (HOTSPOT_REFUSALS[hid + ':' + itemId]) return HOTSPOT_REFUSALS[hid + ':' + itemId];
  var n = def ? def.shortName.toLowerCase() : 'that';
  if (hid === 'mackerel_cat') return 'Mackerel sniffs the ' + n + ' once, narrows his amber eyes, and waits for something edible.';
  if (hid === 'bram_quay' || hid === 'bram_base') return 'Bram inspects the ' + n + ': "You hang onto that, Wren — you\'ll need it for the lighthouse."';
  if (hid === 'watch_door') return 'The Watch-Door opens by dialing its three brass tide-pins, not with the ' + n + '.';
  if (hid === 'tool_chest') return 'Orin\'s cedar chest wants its proper brass key, not the ' + n + '.';
  if (hid === 'seized_winch') return 'The Net Loft winch wants machine oil on its rusted teeth and a square-socket brass crank — not the ' + n + '.';
  if (hid === 'fresnel_lamp') return 'The Fresnel beacon needs its spare prism, an oiled storm-wick, and a clean spark — the ' + n + ' belongs elsewhere.';
  return 'Using the ' + n + ' there won\'t help relight Marrow Bay — I should keep it for its real purpose.';
}

function executeHotspotAction(state, hotspot, verb, itemId, transitionFn) {
  var f = state.flags, m = state.memory, dlg = M.dialogue, rm = M.state.removeInventoryItem, add = M.state.addInventoryItem;
  var id = hotspot.id;
  state.actionsTaken++;

  if (itemId) {
    var def = M.items.getItemDefinition(itemId);
    if (id === 'seized_winch' && itemId === 'oilcan') {
      if (f.oiledWinch) { say(state, 'Wren', 'The winch pawls are already slick with oil — just need a crank handle.'); return; }
      f.oiledWinch = true; rm(state, 'oilcan'); if (M.audio) M.audio.playWinchClank();
      say(state, 'Wren', 'A steady squirt of machine oil sinks into the salt rust — the ratchet clicks loose! Now I just need a brass crank.', 650); return;
    }
    if (id === 'seized_winch' && itemId === 'crank') {
      if (!f.oiledWinch) { say(state, 'Wren', 'The crank fits the square shaft, but the rusted ratchet won\'t budge — needs machine oil first.'); return; }
      if (f.hoistedCrate) { say(state, 'Wren', 'The sea-crate is already hoisted high and dry.'); return; }
      f.hoistedCrate = true; rm(state, 'crank'); add(state, 'fogbell'); add(state, 'lampoil');
      if (M.audio) { M.audio.playWinchClank(); setTimeout(function () { M.audio.playBellChime(); }, 320); }
      dlg.startDialogueQueue(state, [
        qLine('Wren', 'I slot the brass crank home and haul — the rope groans up through the trapdoor with a heavy sea-crate!', 640),
        qLine('Wren', 'Inside: Orin\'s sealed Lamp-Oil Flask, dry as bone — and Bram\'s engraved Brass Fog-Bell chiming at the bottom!', 640),
      ]); return;
    }
    if (id === 'mackerel_cat' && itemId === 'sprat') {
      if (f.fedMackerel) { say(state, 'Wren', 'Mackerel is already full and purring.'); return; }
      f.fedMackerel = true; m.kindnessScore++; rm(state, 'sprat'); blip(620);
      dlg.startDialogueQueue(state, [
        qLine('Mackerel', 'Mrrrow! *purrrrr...*', 765),
        qLine('Wren', 'Mackerel hops off the cairn to savour the smoked sprat — leaving that shiny brass crank open behind the loose slate!', state.wren.x),
      ]); return;
    }
    if (id === 'bram_quay' && itemId === 'fogbell') {
      f.returnedBell = true; m.bramAtBase = true; m.kindnessScore += 2; rm(state, 'fogbell'); add(state, 'chestkey');
      if (M.audio) M.audio.playBellChime();
      dlg.startDialogueQueue(state, [
        qLine('Bram', 'By all the tides... my grandfather\'s brass fog-bell! Not a crack in the rim, and still singing clear as glass!', 862),
        qLine('Bram', m.bramTone === 'blunt'
          ? 'You had a brisk tongue earlier, Wren, yet you took the care to haul this home. Here is Orin\'s Brass Chest Key — you\'ve earned his trust.'
          : 'I knew those gentle hands were worthy of Orin\'s tower. Take his Brass Chest Key, Wren — his spare lens prism is in the Net Loft chest.', 862),
        qLine('Bram', 'I\'m climbing up to the Lighthouse Base right now to ring this bell out toward the Starling until your lamp breaks the fog!', 862),
      ]); return;
    }
    if ((id === 'bram_quay' || id === 'bram_base') && itemId === 'tidenote') {
      m.askedAboutOrin = true; m.kindnessScore++;
      say(state, 'Bram', 'Orin\'s steady hand, even when fevered. "Tell Bram I kept my promise to the sea"... Twenty winters together, and we\'re not losing a boat tonight.', id === 'bram_quay' ? 862 : 358); return;
    }
    if (id === 'tool_chest' && itemId === 'chestkey') {
      if (f.unlockedChest) { say(state, 'Wren', 'The cedar chest is already unlocked and empty.'); return; }
      f.unlockedChest = true; add(state, 'prism'); blip(540);
      say(state, 'Wren', 'The brass key turns smooth as butter! Nestled inside the green baize is Orin\'s spare Cut-Glass Fresnel Prism.', 345); return;
    }
    if (id === 'fresnel_lamp') {
      if (itemId === 'prism') { f.placedPrism = true; rm(state, 'prism'); blip(660); say(state, 'Wren', 'I seat the faceted Fresnel prism into the brass ribs — it locks in place with a crystalline chime!', 640); return; }
      if (itemId === 'primedwick') { f.placedWick = true; f.pouredOil = true; rm(state, 'primedwick'); blip(520); say(state, 'Wren', 'I thread the oil-soaked storm-wick neatly into the brass burner cup — gleaming and ready for a spark!', 640); return; }
      if (itemId === 'wick') { f.placedWick = true; rm(state, 'wick'); blip(480); say(state, 'Wren', f.pouredOil ? 'I thread the braided wick straight into the oiled burner — it drinks up the amber oil at once!' : 'The braided wick is seated in the burner. Now I just need to pour in the Lamp-Oil Flask.', 640); return; }
      if (itemId === 'lampoil') { f.pouredOil = true; rm(state, 'lampoil'); blip(460); say(state, 'Wren', f.placedWick ? 'Clear golden lamp oil brims the reservoir and saturates the braided wick — ready for my tinderbox!' : 'I pour the refined lamp oil into the brass reservoir. Now it just needs a dry cotton wick.', 640); return; }
      if (itemId === 'tinderbox') {
        if (!f.placedPrism) { say(state, 'Wren', 'Without the spare Fresnel prism in the cracked housing, the sea wind will snuff the flame and scatter the beam.', 640); return; }
        if (!f.placedWick) { say(state, 'Wren', 'Nothing to catch the spark yet — I need to seat a braided cotton wick in the burner first.', 640); return; }
        if (!f.pouredOil) { say(state, 'Wren', 'That wick is bone dry! I should soak it with Orin\'s Lamp-Oil Flask before striking the flint.', 640); return; }
        triggerBeaconEnding(state); return;
      }
    }
    say(state, 'Wren', getSpecificHotspotRefusal(id, itemId, def)); return;
  }

  if (verb === 'look') { say(state, 'Wren', M.worldScenes.getHotspotLookText(state, id)); return; }
  var exits = { door_netloft: ['netloft', 'quay'], exit_cliff: ['cliff', 'quay'], exit_quay: ['quay', 'netloft'], exit_quay_cliff: ['quay', 'cliff'], exit_base: ['base', 'cliff'], exit_cliff_base: ['cliff', 'base'], exit_base_stairs: ['base', 'lamproom'] };
  if (exits[id]) { transitionFn(exits[id][0], exits[id][1]); return; }

  if (id === 'oil_can') { f.tookOilCan = true; add(state, 'oilcan'); blip(510); say(state, 'Wren', 'Got the Spouted Oil Can. Still half-full of thick machine oil — bound to free rusted gears.'); }
  else if (id === 'bram_quay' || id === 'bram_base') { if (verb === 'take') say(state, 'Wren', 'Bram weighs twice what I do and prefers keeping his boots firmly planted on Marrow Bay.'); else openBramDialogue(state, id === 'bram_base'); }
  else if (id === 'lunch_tin') { f.tookSprat = true; add(state, 'sprat'); blip(520); say(state, 'Wren', 'Picked up the wrapped Smoked Sprat. Bram\'s note says "For Mackerel" — I know just where to find him.'); }
  else if (id === 'seized_winch') say(state, 'Wren', f.hoistedCrate ? 'Already hauled up the cellar crate — found both the Lamp-Oil Flask and Bram\'s Fog-Bell.' : (f.oiledWinch ? 'The oiled gears move smoothly, but I can\'t turn the square shaft bare-handed. Needs its brass crank.' : 'Won\'t budge — the ratchet teeth are fused orange with salt rust. Needs machine oil first.'));
  else if (id === 'tool_chest') say(state, 'Wren', f.unlockedChest ? 'Nothing left inside but soft green baize — Orin\'s spare prism is already safe.' : 'Locked tight with a brass padlock. Orin\'s Tide-Note says Bram keeps the spare key.');
  else if (id === 'mackerel_cat') {
    if (verb === 'take') say(state, 'Wren', f.fedMackerel ? 'Mackerel prefers patrolling the cliffs on his own three paws.' : 'Try picking up a hungry harbour tabby and you leave with fewer fingers.');
    else if (f.fedMackerel) { blip(580); say(state, 'Mackerel', 'Prrrrr... *blinks slowly in golden content*', 712); }
    else { blip(340); dlg.startDialogueQueue(state, [qLine('Mackerel', 'Mrrp! *eyes your pockets expectantly*', 795), qLine('Wren', 'He\'s guarding something brass inside that cairn niche, and he won\'t budge without a proper harbour snack.', state.wren.x)]); }
  } else if (id === 'cairn_niche') {
    if (f.tookCrank) say(state, 'Wren', 'Just empty slate and sea-moss now.');
    else if (!f.fedMackerel) say(state, 'Wren', 'Mackerel swats my fingers gently with a velvet paw — no touching his shiny hoard until he gets fed!');
    else { f.tookCrank = true; add(state, 'crank'); blip(550); say(state, 'Wren', 'Aha! Orin\'s missing Brass Winch Crank! Just the square socket I need for the Net Loft cellar winch.'); }
  } else if (id === 'storm_box') {
    if (f.tookWick) say(state, 'Wren', 'Already took the dry braided storm-wick from inside.');
    else { f.tookWick = true; add(state, 'wick'); blip(520); say(state, 'Wren', 'Unlatched the storm-box and took Orin\'s spare Dry Cotton Wick — bone dry and tightly braided.'); }
  } else if (id === 'watch_door') { if (f.unlockedLighthouse) transitionFn('lamproom', 'base'); else openTideLockModal(state); }
  else say(state, 'Wren', M.worldScenes.getHotspotLookText(state, id));
}

M.scenes = {
  SCENE_DATA: M.worldScenes.SCENE_DATA, getWalkGrid: M.worldScenes.getWalkGrid, getCurrentScene: M.worldScenes.getCurrentScene,
  getSceneHotspots: M.worldScenes.getSceneHotspots, getHotspotLookText: M.worldScenes.getHotspotLookText,
  executeHotspotAction: executeHotspotAction, openBramDialogue: openBramDialogue, openTideLockModal: openTideLockModal, clickTideLockPin: clickTideLockPin,
};
