/* Main game loop, 1280x800 coordinate mapping, walk-to-act queue, transitions, and bootstrap. */
'use strict';

window.MARROW = window.MARROW || {};

var ENGINE = {
  canvas: null, ctx: null, state: null, lastTs: 0, stepSoundAccum: 0,
  lastClickTime: 0, lastClickPos: { x: 0, y: 0 }, lastWalkTarget: null, lastHotspotId: null,
};

function mapClientToCanvas(canvas, clientX, clientY) {
  var rect = canvas.getBoundingClientRect();
  return {
    x: Math.max(0, Math.min(1280, (clientX - rect.left) * (1280 / (rect.width || 1280)))),
    y: Math.max(0, Math.min(800, (clientY - rect.top) * (800 / (rect.height || 800)))),
  };
}

function computeDepthScale(scene, y) {
  var t = Math.max(0, Math.min(1, (y - 450) / 170));
  return scene.scaleTop + (scene.scaleBottom - scene.scaleTop) * t;
}

function transitionToScene(targetScene, fromScene) {
  var st = ENGINE.state;
  if (st.fadeTarget === 1) return;
  st.wren.walkPath = []; st.wren.isWalking = false; st.wren.pendingAction = null;
  st.dialogue.current = null; st.dialogue.queue = []; st.dialogue.choices = null;
  st.tideLock.open = false;
  st.fadeTarget = 1;
  st.fadeCallback = function () {
    st.prevScene = fromScene || st.scene;
    st.scene = targetScene;
    st.visitedScenes[targetScene] = true;
    var sc = window.MARROW.scenes.getCurrentScene(st);
    var ent = sc.entrances[fromScene] || sc.entrances.default;
    st.wren.x = ent.x; st.wren.y = ent.y; st.wren.facing = ent.facing || 1;
    st.wren.scale = computeDepthScale(sc, st.wren.y);
    st.fadeTarget = 0;
  };
}

function findHotspotAtPoint(state, px, py) {
  if (py >= 640) return null;
  var list = window.MARROW.scenes.getSceneHotspots(state);
  for (var i = list.length - 1; i >= 0; i--) {
    var r = list[i].rect;
    if (px >= r[0] && px <= r[0] + r[2] && py >= r[1] && py <= r[1] + r[3]) return list[i];
  }
  return null;
}

function startWalkToPoint(state, tx, ty, pendingAction, instant) {
  var grid = window.MARROW.scenes.getWalkGrid(state.scene);
  var target = window.MARROW.pathfinding.findNearestWalkable(grid, tx, ty);
  if (instant) {
    if (Math.abs(target.x - state.wren.x) > 4) state.wren.facing = target.x >= state.wren.x ? 1 : -1;
    state.wren.x = target.x; state.wren.y = target.y;
    state.wren.walkPath = []; state.wren.isWalking = false; state.wren.pendingAction = null;
    if (typeof pendingAction === 'function') pendingAction();
    return;
  }
  var path = window.MARROW.pathfinding.findWalkPath(grid, state.wren.x, state.wren.y, target.x, target.y);
  state.wren.walkPath = path;
  state.wren.isWalking = path.length > 0;
  state.wren.pendingAction = pendingAction || null;
  if (!state.wren.isWalking && typeof pendingAction === 'function') {
    state.wren.pendingAction = null;
    pendingAction();
  }
}

function updateHoverState(state) {
  var mx = state.mouse.x; var my = state.mouse.y;
  var ui = window.MARROW.ui;
  state.hoveredVerb = null; state.hoveredSlot = -1; state.hoveredHotspot = null;
  if (state.mode !== 'playing') return;

  if (state.tideLock.open) {
    var lay = ui.getTideLockLayout();
    state.tideLock.hoveredPin = -1;
    for (var p = 0; p < lay.pins.length; p++) if (ui.pointInRect(mx, my, lay.pins[p])) { state.tideLock.hoveredPin = p; break; }
    return;
  }
  if (state.dialogue.choices) {
    var rects = window.MARROW.dialogue.getChoiceRects(ENGINE.ctx, state);
    state.dialogue.hoveredChoice = -1;
    for (var c = 0; c < rects.length; c++) if (ui.pointInRect(mx, my, rects[c])) { state.dialogue.hoveredChoice = c; break; }
    return;
  }
  if (my >= ui.UI_LAYOUT.barY) {
    state.hoveredVerb = ui.getVerbAtPoint(mx, my);
    state.hoveredSlot = ui.getInventorySlotAtPoint(mx, my);
  } else {
    state.hoveredHotspot = findHotspotAtPoint(state, mx, my);
  }
}

function handleCanvasClick(px, py, isDouble) {
  var st = ENGINE.state;
  var ui = window.MARROW.ui;
  var dlg = window.MARROW.dialogue;
  var audio = window.MARROW.audio;

  audio.unlock();
  st.mouse.x = px; st.mouse.y = py;
  updateHoverState(st);

  if (st.mode === 'title') {
    if (ui.pointInRect(px, py, ui.UI_LAYOUT.titleBtn) || py < 640) {
      st.mode = 'playing'; audio.playUiBlip(500);
      dlg.sayLine(st, 'Wren', 'Dusk is falling on Marrow Bay and the lighthouse is dark. Let\'s check the Tide-Board, grab useful gear, and speak with Bram.');
    }
    return;
  }
  if (st.mode === 'ending') {
    if (ui.pointInRect(px, py, ui.UI_LAYOUT.replayBtn)) {
      audio.playUiBlip(520);
      window.MARROW.state.resetGameState(st);
      var ent = window.MARROW.scenes.getCurrentScene(st).entrances.default;
      st.wren.x = ent.x; st.wren.y = ent.y; st.wren.facing = 1;
      dlg.sayLine(st, 'Wren', 'Back on Marrow Quay at dusk — let\'s bring the Starling safely home again.');
    }
    return;
  }
  if (st.tideLock.open) {
    var lay = ui.getTideLockLayout();
    if (ui.pointInRect(px, py, lay.closeBtn) || !ui.pointInRect(px, py, lay)) { st.tideLock.open = false; audio.playUiBlip(310); return; }
    for (var p = 0; p < lay.pins.length; p++) if (ui.pointInRect(px, py, lay.pins[p])) { window.MARROW.scenes.clickTideLockPin(st, p); return; }
    return;
  }
  if (st.dialogue.choices) {
    var rects = dlg.getChoiceRects(ENGINE.ctx, st);
    for (var c = 0; c < rects.length; c++) if (ui.pointInRect(px, py, rects[c])) { dlg.selectDialogueChoice(st, c); return; }
    return;
  }
  if (py >= ui.UI_LAYOUT.barY) {
    if (ui.pointInRect(px, py, ui.UI_LAYOUT.hintBtn)) {
      st.hintsUsed++; audio.playUiBlip(540);
      dlg.sayLine(st, 'Wren', window.MARROW.state.getContextHint(st)); return;
    }
    if (ui.pointInRect(px, py, ui.UI_LAYOUT.muteBtn)) {
      st.muted = !st.muted; audio.setMuted(st.muted);
      if (!st.muted) audio.playUiBlip(480); return;
    }
    var verb = ui.getVerbAtPoint(px, py);
    if (verb) { st.selectedItem = null; st.activeVerb = verb; audio.playUiBlip(420); return; }
    var slot = ui.getInventorySlotAtPoint(px, py);
    if (slot !== -1 && st.inventory[slot]) {
      var id = st.inventory[slot];
      if (st.activeVerb === 'look' && !st.selectedItem) {
        var def = window.MARROW.items.getItemDefinition(id);
        if (id === 'tidenote') st.flags.readTideNote = true;
        var lc = window.MARROW.state.incrementLookCount(st, 'item:' + id);
        audio.playUiBlip(460); dlg.sayLine(st, 'Wren', def.examine[(lc - 1) % def.examine.length]); return;
      }
      if (st.selectedItem && st.selectedItem !== id) {
        var res = window.MARROW.items.combineInventoryItems(st, st.selectedItem, id);
        st.selectedItem = null;
        audio.playUiBlip(res.handled ? 610 : 300); dlg.sayLine(st, 'Wren', res.line); return;
      }
      st.selectedItem = st.selectedItem === id ? null : id;
      if (st.selectedItem === 'tidenote') st.flags.readTideNote = true;
      audio.playUiBlip(st.selectedItem ? 500 : 340);
    }
    return;
  }

  if (st.dialogue.current) {
    if (dlg.advanceDialogue(st) || !st.hoveredHotspot) return;
  }

  var hs = findHotspotAtPoint(st, px, py);
  if (isDouble && st.wren.isWalking && ENGINE.lastWalkTarget && (!hs || hs.id === ENGINE.lastHotspotId)) {
    var queued = st.wren.pendingAction;
    startWalkToPoint(st, ENGINE.lastWalkTarget.x, ENGINE.lastWalkTarget.y, queued, true);
    ENGINE.lastWalkTarget = null; ENGINE.lastHotspotId = null;
    return;
  }
  if (hs) {
    var held = st.selectedItem;
    var activeVerb = st.activeVerb;
    if (held) st.selectedItem = null;
    var resolved = activeVerb === 'use' ? hs.defaultVerb : activeVerb;
    var act = function () {
      if (hs.facing) st.wren.facing = hs.facing;
      window.MARROW.scenes.executeHotspotAction(st, hs, resolved, held, transitionToScene);
    };
    ENGINE.lastWalkTarget = { x: hs.walkTo[0], y: hs.walkTo[1] };
    ENGINE.lastHotspotId = hs.id;
    startWalkToPoint(st, hs.walkTo[0], hs.walkTo[1], act, isDouble);
  } else {
    if (st.selectedItem) st.selectedItem = null;
    ENGINE.lastWalkTarget = { x: px, y: py };
    ENGINE.lastHotspotId = null;
    startWalkToPoint(st, px, py, null, isDouble);
  }
}

function handleCanvasRightClick(px, py) {
  var st = ENGINE.state;
  var audio = window.MARROW.audio;
  audio.unlock();
  st.mouse.x = px; st.mouse.y = py;
  if (st.mode !== 'playing') return;
  if (st.tideLock.open) { st.tideLock.open = false; return; }
  if (st.selectedItem) { st.selectedItem = null; audio.playUiBlip(320); return; }
  if (py >= window.MARROW.ui.UI_LAYOUT.barY) {
    var slot = window.MARROW.ui.getInventorySlotAtPoint(px, py);
    if (slot !== -1 && st.inventory[slot]) {
      var id = st.inventory[slot];
      if (id === 'tidenote') st.flags.readTideNote = true;
      var def = window.MARROW.items.getItemDefinition(id);
      var lc = window.MARROW.state.incrementLookCount(st, 'item:' + id);
      audio.playUiBlip(450); window.MARROW.dialogue.sayLine(st, 'Wren', def.examine[(lc - 1) % def.examine.length]); return;
    }
  }
  var hs = findHotspotAtPoint(st, px, py);
  if (hs && !st.dialogue.choices) { window.MARROW.scenes.executeHotspotAction(st, hs, 'look', null, transitionToScene); return; }
  var order = ['use', 'look', 'take', 'talk'];
  st.activeVerb = order[(order.indexOf(st.activeVerb) + 1) % order.length];
  audio.playUiBlip(390);
}

function handleKeyDown(ev) {
  var st = ENGINE.state;
  var audio = window.MARROW.audio;
  audio.unlock();

  if (st.mode === 'title' && (ev.key === 'Enter' || ev.key === ' ')) { ev.preventDefault(); handleCanvasClick(640, 480, false); return; }
  if (ev.key === 'Escape') {
    if (st.tideLock.open) st.tideLock.open = false;
    else if (st.dialogue.choices) window.MARROW.dialogue.closeChoiceMenu(st);
    else if (st.selectedItem) st.selectedItem = null;
    else st.activeVerb = 'use';
    audio.playUiBlip(310); return;
  }
  if ((ev.key === ' ' || ev.key === 'Enter') && st.dialogue.current) { ev.preventDefault(); window.MARROW.dialogue.advanceDialogue(st); return; }
  var low = ev.key.toLowerCase();
  if (low === 'h' && st.mode === 'playing' && !st.dialogue.choices && !st.tideLock.open) {
    st.hintsUsed++; audio.playUiBlip(540);
    window.MARROW.dialogue.sayLine(st, 'Wren', window.MARROW.state.getContextHint(st)); return;
  }
  if (low === 'm') { st.muted = !st.muted; audio.setMuted(st.muted); if (!st.muted) audio.playUiBlip(480); return; }
  if (st.mode === 'playing' && !st.dialogue.choices && !st.tideLock.open) {
    if (ev.key === 'ArrowLeft') startWalkToPoint(st, st.wren.x - 95, st.wren.y, null, false);
    if (ev.key === 'ArrowRight') startWalkToPoint(st, st.wren.x + 95, st.wren.y, null, false);
    if (ev.key === 'ArrowUp') startWalkToPoint(st, st.wren.x, st.wren.y - 45, null, false);
    if (ev.key === 'ArrowDown') startWalkToPoint(st, st.wren.x, st.wren.y + 45, null, false);
  }
}

function updateGameFrame(dt) {
  var st = ENGINE.state;
  st.time += dt;
  if (st.fadeTarget > st.fadeAlpha) {
    st.fadeAlpha = Math.min(1, st.fadeAlpha + dt * 6.5);
    if (st.fadeAlpha >= 1 && typeof st.fadeCallback === 'function') { var cb = st.fadeCallback; st.fadeCallback = null; cb(); }
  } else if (st.fadeTarget < st.fadeAlpha) {
    st.fadeAlpha = Math.max(0, st.fadeAlpha - dt * 6.5);
  }
  if (st.mode === 'ending') st.endingTimer += dt;
  if (st.dialogue.current && st.dialogue.current.duration < 90) {
    st.dialogue.timer -= dt;
    if (st.dialogue.timer <= 0) window.MARROW.dialogue.advanceDialogue(st);
  }

  var w = st.wren;
  var sc = window.MARROW.scenes.getCurrentScene(st);
  if (w.isWalking && w.walkPath.length > 0) {
    var pt = w.walkPath[0];
    var dx = pt.x - w.x; var dy = pt.y - w.y;
    var dist = Math.hypot(dx, dy);
    if (Math.abs(dx) > 1) w.facing = dx >= 0 ? 1 : -1;
    if (dist <= 460 * dt) {
      w.x = pt.x; w.y = pt.y; w.walkPath.shift();
      if (w.walkPath.length === 0) {
        w.isWalking = false;
        var pending = w.pendingAction; w.pendingAction = null;
        if (typeof pending === 'function') pending();
      }
    } else {
      w.x += (dx / dist) * 460 * dt; w.y += (dy / dist) * 460 * dt;
      w.walkPhase += dt * 13.5;
      ENGINE.stepSoundAccum += dt;
      if (ENGINE.stepSoundAccum >= 0.24) { ENGINE.stepSoundAccum = 0; window.MARROW.audio.playFootstepSound(sc.surface); }
    }
  }
  w.scale = computeDepthScale(sc, w.y);
  updateHoverState(st);
}

function renderGameFrame() {
  var ctx = ENGINE.ctx;
  var st = ENGINE.state;
  var ui = window.MARROW.ui;
  var dlg = window.MARROW.dialogue;
  st.debugBounds = [];

  ctx.drawImage(window.MARROW.artScenes.getSceneBackground(st.scene), 0, 0);
  window.MARROW.artScenes.renderDynamicSceneProps(ctx, st);
  if (st.mode === 'playing' && !st.tideLock.open && !st.dialogue.choices) {
    ui.renderHotspotGlints(ctx, st, window.MARROW.scenes.getSceneHotspots(st));
  }
  window.MARROW.characters.drawWrenCharacter(ctx, st.wren.x, st.wren.y, st.wren.scale, st.wren.facing, st.wren.walkPhase, st.wren.isWalking, st.time);
  if (st.fadeAlpha > 0.01) { ctx.fillStyle = 'rgba(7,12,18,' + st.fadeAlpha.toFixed(3) + ')'; ctx.fillRect(0, 0, 1280, 640); }
  dlg.renderDialoguePlate(ctx, st);
  dlg.renderChoicePanel(ctx, st);
  ui.renderTideLockModal(ctx, st);
  ui.renderBottomBar(ctx, st);
  ui.renderTitleOverlay(ctx, st);
  ui.renderEndingSummary(ctx, st);
  ui.renderHoverLabel(ctx, st);
  ui.renderCustomCursor(ctx, st);
}

function verifyLayoutBounds() {
  var st = ENGINE.state;
  if (!st || !st.debugBounds) return { checked: 0, overflows: [] };
  var ov = [];
  for (var i = 0; i < st.debugBounds.length; i++) if (st.debugBounds[i].overflow) ov.push(st.debugBounds[i]);
  return { checked: st.debugBounds.length, overflows: ov };
}

function animationLoop(ts) {
  if (!ENGINE.lastTs) ENGINE.lastTs = ts;
  var dt = Math.min(0.05, (ts - ENGINE.lastTs) / 1000);
  ENGINE.lastTs = ts;
  updateGameFrame(dt);
  renderGameFrame();
  window.requestAnimationFrame(animationLoop);
}

function startMarrowBayGame() {
  var canvas = document.getElementById('game-canvas');
  if (!canvas) return;
  ENGINE.canvas = canvas;
  ENGINE.ctx = canvas.getContext('2d');
  ENGINE.state = window.MARROW.state.createGameState();
  window.MARROW.artScenes.buildSceneBackgrounds();
  window.MARROW.audio.createAudioEngine();
  window.MARROW.state.applyUrlQueryState(ENGINE.state, window.location.search);
  if (window.location.search && window.location.search.indexOf('shot=memory') !== -1) {
    window.MARROW.scenes.openBramDialogue(ENGINE.state, true);
  }
  ENGINE.state.wren.scale = computeDepthScale(window.MARROW.scenes.getCurrentScene(ENGINE.state), ENGINE.state.wren.y);

  canvas.addEventListener('mousemove', function (ev) {
    var pt = mapClientToCanvas(canvas, ev.clientX, ev.clientY);
    ENGINE.state.mouse.x = pt.x; ENGINE.state.mouse.y = pt.y; ENGINE.state.mouse.inside = true;
  });
  canvas.addEventListener('mouseleave', function () { ENGINE.state.mouse.inside = false; });
  canvas.addEventListener('mousedown', function (ev) {
    var pt = mapClientToCanvas(canvas, ev.clientX, ev.clientY);
    if (ev.button === 2) { handleCanvasRightClick(pt.x, pt.y); return; }
    if (ev.button === 0) {
      var now = performance.now();
      var dbl = (now - ENGINE.lastClickTime < 340) && Math.hypot(pt.x - ENGINE.lastClickPos.x, pt.y - ENGINE.lastClickPos.y) < 32;
      ENGINE.lastClickTime = now; ENGINE.lastClickPos = pt;
      handleCanvasClick(pt.x, pt.y, dbl);
    }
  });
  canvas.addEventListener('contextmenu', function (ev) { ev.preventDefault(); });
  window.addEventListener('keydown', handleKeyDown);
  window.MARROW.debug = {
    getState: function () { return ENGINE.state; },
    verifyLayoutBounds: verifyLayoutBounds,
    getHotspots: function () { return window.MARROW.scenes.getSceneHotspots(ENGINE.state); },
  };
  window.requestAnimationFrame(animationLoop);
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', startMarrowBayGame);
else startMarrowBayGame();

window.MARROW.engine = {
  mapClientToCanvas: mapClientToCanvas, startWalkToPoint: startWalkToPoint,
  handleCanvasClick: handleCanvasClick, handleCanvasRightClick: handleCanvasRightClick,
  handleKeyDown: handleKeyDown, updateGameFrame: updateGameFrame,
  renderGameFrame: renderGameFrame, verifyLayoutBounds: verifyLayoutBounds,
  startMarrowBayGame: startMarrowBayGame,
};
