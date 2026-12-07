/* Dialogue runner, non-overlapping upper dialogue plates, memory choices, and clipping guards. */
'use strict';

var M = window.MARROW = window.MARROW || {};

var DLG_FONT = 'Georgia, serif';
var SPEAKER_COLORS = { Wren: '#f7cf7c', Bram: '#9ad6f0', Mackerel: '#f4a86e', Orin: '#d4c39b', Bay: '#b8e0d2' };

function estimateReadingTime(text) { return Math.max(3.2, Math.min(8.5, 1.8 + text.trim().split(/\s+/).length * 0.28)); }

function startDialogueQueue(state, lines, onDone) {
  var d = state.dialogue;
  d.queue = lines.map(function (e) {
    var sp = e.speaker || 'Wren';
    return { speaker: sp, color: e.color || SPEAKER_COLORS[sp] || '#f7cf7c', text: e.text, x: e.x !== undefined ? e.x : state.wren.x, y: e.y !== undefined ? e.y : 18, duration: e.duration || estimateReadingTime(e.text), onStart: e.onStart || null };
  });
  d.onDone = onDone || null; d.current = null; d.choices = null;
  advanceDialogue(state);
}

function sayLine(state, speaker, text, x, y, onDone) { startDialogueQueue(state, [{ speaker: speaker, text: text, x: x, y: y }], onDone); }

function advanceDialogue(state) {
  var d = state.dialogue;
  if (d.queue.length > 0) {
    d.current = d.queue.shift(); d.timer = d.current.duration;
    if (typeof d.current.onStart === 'function') d.current.onStart();
    return true;
  }
  d.current = null; d.timer = 0;
  var cb = d.onDone; d.onDone = null;
  if (typeof cb === 'function') cb();
  return false;
}

function openChoiceMenu(state, speaker, prompt, choices) {
  var d = state.dialogue;
  d.current = null; d.queue = []; d.onDone = null;
  d.choiceSpeaker = speaker; d.choicePrompt = prompt; d.choices = choices; d.hoveredChoice = -1;
}

function closeChoiceMenu(state) {
  var d = state.dialogue;
  d.choices = null; d.choiceSpeaker = null; d.choicePrompt = null; d.hoveredChoice = -1;
}

function selectDialogueChoice(state, index) {
  var d = state.dialogue;
  if (!d.choices || index < 0 || index >= d.choices.length) return false;
  var picked = d.choices[index];
  closeChoiceMenu(state);
  if (M.audio) M.audio.playUiBlip(picked.remembered ? 560 : 420);
  if (typeof picked.action === 'function') picked.action(state);
  return true;
}

function wrapCanvasText(ctx, text, maxW) {
  var words = String(text || '').split(/\s+/), lines = [], line = '';
  for (var i = 0; i < words.length; i++) {
    var probe = line ? line + ' ' + words[i] : words[i];
    if (ctx.measureText(probe).width > maxW && line) { lines.push(line); line = words[i]; }
    else line = probe;
  }
  if (line) lines.push(line);
  return lines;
}

function recordBound(state, label, textW, boxW) {
  if (state.debugBounds) state.debugBounds.push({ label: label, textW: Math.round(textW), boxW: Math.round(boxW), overflow: textW > boxW + 1 });
}

function renderDialoguePlate(ctx, state) {
  var cur = state.dialogue.current;
  if (!cur) return;
  ctx.save();
  ctx.font = '600 28px ' + DLG_FONT;
  var lines = wrapCanvasText(ctx, cur.text, 860), longest = 0;
  for (var i = 0; i < lines.length; i++) longest = Math.max(longest, ctx.measureText(lines[i]).width);
  ctx.font = 'bold 21px ' + DLG_FONT;
  var sp = cur.speaker.toUpperCase(), spW = ctx.measureText(sp).width;
  var boxW = Math.min(920, Math.max(420, Math.max(longest, spW + 140) + 52)), boxH = 56 + lines.length * 34;
  var bx = Math.max(24, Math.min(1256 - boxW, Math.round(cur.x - boxW * 0.5))), by = 18;
  state.dialogue.lastRect = { x: bx, y: by, w: boxW, h: boxH };

  M.artCore.drawPill(ctx, bx, by, boxW, boxH, 14, 'rgba(10,18,28,0.90)', 'rgba(238,198,120,0.80)', 2.2);
  ctx.textBaseline = 'top';
  ctx.font = 'bold 21px ' + DLG_FONT; ctx.fillStyle = cur.color || '#f7cf7c'; ctx.fillText(sp, bx + 26, by + 14);
  ctx.font = 'italic 20px ' + DLG_FONT; ctx.fillStyle = 'rgba(216,210,196,0.64)';
  var cueW = ctx.measureText('Space / click').width;
  if (boxW > spW + cueW + 76) ctx.fillText('Space / click', bx + boxW - 26 - cueW, by + 14);
  ctx.font = '600 28px ' + DLG_FONT; ctx.fillStyle = '#faf3e2';
  for (var j = 0; j < lines.length; j++) {
    ctx.fillText(lines[j], bx + 26, by + 40 + j * 34);
    recordBound(state, 'dialogue-line-' + j, ctx.measureText(lines[j]).width, boxW - 52);
  }
  ctx.restore();
}

function getChoiceRects(ctx, state) {
  var d = state.dialogue;
  if (!d.choices || !d.choices.length) return [];
  var panelW = 900, panelX = 190, innerW = 852;
  ctx.save(); ctx.font = '600 23px ' + DLG_FONT;
  var measured = [], totalH = 0;
  for (var i = 0; i < d.choices.length; i++) {
    var ch = d.choices[i], wrapped = wrapCanvasText(ctx, ch.label, innerW - 30 - (ch.tag ? 226 : 0));
    var h = Math.max(52, wrapped.length * 28 + 20);
    measured.push({ choice: ch, lines: wrapped, h: h }); totalH += h + (i > 0 ? 10 : 0);
  }
  ctx.font = 'italic 22px ' + DLG_FONT;
  var pLines = d.choicePrompt ? wrapCanvasText(ctx, d.choicePrompt, innerW) : [];
  var headerH = 38 + pLines.length * 28 + (pLines.length ? 10 : 0);
  var panel = { x: panelX, y: 18, w: panelW, h: headerH + totalH + 22, promptLines: pLines };
  var rects = [], curY = 18 + headerH;
  for (var j = 0; j < measured.length; j++) {
    rects.push({ index: j, x: panelX + 24, y: curY, w: innerW, h: measured[j].h, lines: measured[j].lines, choice: measured[j].choice, panel: panel });
    curY += measured[j].h + 10;
  }
  ctx.restore(); return rects;
}

function renderChoicePanel(ctx, state) {
  var d = state.dialogue;
  if (!d.choices || !d.choices.length) return;
  var rects = getChoiceRects(ctx, state);
  if (!rects.length) return;
  var p = rects[0].panel, c = M.artCore;
  ctx.save();
  c.drawPill(ctx, p.x, p.y, p.w, p.h, 16, 'rgba(9,17,27,0.92)', 'rgba(228,190,116,0.82)', 2.4);
  ctx.textBaseline = 'top';
  ctx.font = 'bold 21px ' + DLG_FONT; ctx.fillStyle = SPEAKER_COLORS[d.choiceSpeaker] || '#9ad6f0';
  ctx.fillText((d.choiceSpeaker || 'Bram').toUpperCase(), p.x + 24, p.y + 14);
  ctx.font = 'italic 22px ' + DLG_FONT; ctx.fillStyle = '#e7dec9';
  for (var k = 0; k < p.promptLines.length; k++) {
    ctx.fillText(p.promptLines[k], p.x + 24, p.y + 40 + k * 28);
    recordBound(state, 'choice-prompt-' + k, ctx.measureText(p.promptLines[k]).width, p.w - 48);
  }
  for (var i = 0; i < rects.length; i++) {
    var r = rects[i], hov = d.hoveredChoice === i, mem = !!r.choice.remembered;
    c.drawPill(ctx, r.x, r.y, r.w, r.h, 10,
      mem ? (hov ? 'rgba(104,72,22,0.95)' : 'rgba(56,40,15,0.90)') : (hov ? 'rgba(38,62,86,0.92)' : 'rgba(20,34,50,0.88)'),
      mem ? (hov ? '#ffea94' : '#e8bb52') : (hov ? '#b7dff4' : 'rgba(148,178,198,0.45)'), mem ? 2.8 : 1.8);
    if (r.choice.tag) {
      ctx.font = 'bold 20px ' + DLG_FONT;
      var pw = Math.min(216, ctx.measureText(r.choice.tag).width + 20), py = r.y + Math.round((r.h - 32) * 0.5);
      c.drawPill(ctx, r.x + r.w - pw - 12, py, pw, 32, 8, '#f2c14e');
      ctx.fillStyle = '#1b1306'; ctx.fillText(r.choice.tag, r.x + r.w - pw - 2, py + 5);
    }
    ctx.font = '600 23px ' + DLG_FONT; ctx.fillStyle = mem ? '#fff2c2' : '#f7f1e3';
    for (var l = 0; l < r.lines.length; l++) {
      ctx.fillText(r.lines[l], r.x + 16, r.y + 11 + l * 28);
      recordBound(state, 'choice-' + i + '-line-' + l, ctx.measureText(r.lines[l]).width, r.w - (r.choice.tag ? 248 : 32));
    }
  }
  ctx.restore();
}

M.dialogue = {
  SPEAKER_COLORS: SPEAKER_COLORS, startDialogueQueue: startDialogueQueue, sayLine: sayLine, advanceDialogue: advanceDialogue,
  openChoiceMenu: openChoiceMenu, closeChoiceMenu: closeChoiceMenu, selectDialogueChoice: selectDialogueChoice,
  wrapCanvasText: wrapCanvasText, getChoiceRects: getChoiceRects, renderDialoguePlate: renderDialoguePlate, renderChoicePanel: renderChoicePanel,
};
