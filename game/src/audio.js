/* Procedural WebAudio soundscape: harbour surf ambience, footsteps, bell, winch, and ending melody. */
'use strict';

window.MARROW = window.MARROW || {};

var audioCtx = null, masterGain = null, ambienceStarted = false, isMuted = false;

function createAudioEngine() {
  return { unlock: unlockAudio, setMuted: setAudioMuted, isMuted: function () { return isMuted; } };
}

function unlockAudio() {
  var Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return;
  if (!audioCtx) {
    try {
      audioCtx = new Ctx();
      masterGain = audioCtx.createGain();
      masterGain.gain.value = isMuted ? 0 : 0.35;
      masterGain.connect(audioCtx.destination);
    } catch (e) { return; }
  }
  if (audioCtx.state === 'suspended') audioCtx.resume().catch(function () {});
  if (!ambienceStarted) startHarbourAmbience();
}

function setAudioMuted(muted) {
  isMuted = !!muted;
  if (masterGain && audioCtx) masterGain.gain.setTargetAtTime(isMuted ? 0 : 0.35, audioCtx.currentTime, 0.04);
}

function tone(type, f1, f2, vol, startOffset, dur) {
  if (!audioCtx || !masterGain || isMuted) return;
  var t = audioCtx.currentTime + (startOffset || 0);
  var osc = audioCtx.createOscillator(), g = audioCtx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(f1, t);
  if (f2 && f2 !== f1) osc.frequency.exponentialRampToValueAtTime(f2, t + dur * 0.9);
  g.gain.setValueAtTime(vol, t);
  g.gain.exponentialRampToValueAtTime(0.0008, t + dur);
  osc.connect(g); g.connect(masterGain);
  osc.start(t); osc.stop(t + dur + 0.02);
}

function startHarbourAmbience() {
  if (!audioCtx || !masterGain || ambienceStarted) return;
  ambienceStarted = true;
  try {
    var sr = audioCtx.sampleRate, len = sr * 4;
    var buf = audioCtx.createBuffer(1, len, sr), data = buf.getChannelData(0), last = 0;
    for (var i = 0; i < len; i++) {
      var w = (Math.sin(i * 12.9898) * 43758.5453) % 1;
      last = (last + 0.02 * (w * 2 - 1)) / 1.02;
      data[i] = last * 2.4;
    }
    var src = audioCtx.createBufferSource(); src.buffer = buf; src.loop = true;
    var filt = audioCtx.createBiquadFilter(); filt.type = 'lowpass'; filt.frequency.value = 340;
    var lfo = audioCtx.createOscillator(), lfoG = audioCtx.createGain();
    lfo.frequency.value = 0.14; lfoG.gain.value = 135;
    lfo.connect(lfoG); lfoG.connect(filt.frequency); lfo.start();
    var ag = audioCtx.createGain(); ag.gain.value = 0.22;
    src.connect(filt); filt.connect(ag); ag.connect(masterGain); src.start();
  } catch (e) {}
}

function playFootstepSound(surface) { tone('triangle', surface === 'wood' ? 112 : 148, 48, 0.11, 0, 0.085); }
function playUiBlip(freq) { var f = freq || 440; tone('sine', f, f * 1.18, 0.14, 0, 0.11); }
function playBellChime() {
  var p = [[528, 0.22, 1.6], [1056, 0.11, 0.85], [1584, 0.06, 0.55], [2120, 0.03, 0.4]];
  for (var i = 0; i < p.length; i++) tone('sine', p[i][0], p[i][0], p[i][1], 0, p[i][2]);
}
function playWinchClank() { for (var k = 0; k < 3; k++) tone('sawtooth', 190 + k * 35, 75, 0.11, k * 0.13, 0.1); }
function playMatchIgnite() { tone('triangle', 320, 640, 0.16, 0, 0.45); }
function playBeaconFanfare() {
  var notes = [293.66, 369.99, 440, 587.33, 659.25, 739.99];
  for (var i = 0; i < notes.length; i++) tone(i % 2 === 0 ? 'triangle' : 'sine', notes[i], notes[i], 0.15, i * 0.16, 2.1);
}

window.MARROW.audio = {
  createAudioEngine: createAudioEngine, unlock: unlockAudio, unlockAudio: unlockAudio,
  setMuted: setAudioMuted, setAudioMuted: setAudioMuted, playFootstep: playFootstepSound,
  playFootstepSound: playFootstepSound, playUiBlip: playUiBlip, playBellChime: playBellChime,
  playWinchClank: playWinchClank, playMatchIgnite: playMatchIgnite, playBeaconFanfare: playBeaconFanfare,
};
