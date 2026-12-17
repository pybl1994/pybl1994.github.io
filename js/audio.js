/* ============================================================
   js/audio.js — Debussy, Clair de lune (Suite bergamasque,
   1905), a public-domain recording from Wikimedia Commons
   (credited in the footer). The MP3 is only fetched after
   the visitor chooses "Enter with sound", fades in gently,
   and loops; the little switch bottom-right mutes/restores.
   ============================================================ */

import { currentLanguage, pick } from './state.js';

const TARGET_VOLUME = 0.65;   /* background level, never startling */
let audioElement = null;
let fadeTimer = null;
let soundIsOn = false;
let toggleButton = null;

function updateToggleLabel() {
  if (!toggleButton) return;
  toggleButton.setAttribute('aria-pressed', soundIsOn ? 'true' : 'false');
  toggleButton.setAttribute('aria-label', pick(
    soundIsOn ? 'Sound on — tap to mute' : 'Muted — tap for sound',
    soundIsOn ? '声音已开 — 点按静音' : '已静音 — 点按开启声音'));
}

/* Smooth volume ramp with an ease-in-out curve, like light
   changing rather than a knob being turned. */
function fadeVolumeTo(target, milliseconds, whenDone) {
  if (!audioElement) { if (whenDone) whenDone(); return; }
  if (fadeTimer) clearInterval(fadeTimer);
  const from = audioElement.volume;
  const startedAt = Date.now();
  fadeTimer = setInterval(function () {
    const k = Math.min(1, (Date.now() - startedAt) / milliseconds);
    const eased = k * k * (3 - 2 * k);   /* smoothstep */
    try {
      audioElement.volume = Math.max(0, Math.min(1, from + (target - from) * eased));
    } catch (error) { /* volume is read-only on some phones */ }
    if (k >= 1) {
      clearInterval(fadeTimer);
      fadeTimer = null;
      if (whenDone) whenDone();
    }
  }, 40);
}

function playAudio() {
  if (!audioElement) return;
  const promise = audioElement.play();
  /* If playback is refused, a later tap on the switch retries. */
  if (promise && promise.catch) promise.catch(function () {});
}

/* Start the music. Returns false if audio is unavailable. */
export function startClairDeLune(button) {
  toggleButton = button;
  try {
    audioElement = new Audio();
    audioElement.preload = 'auto';
    audioElement.loop = true;
    audioElement.volume = 0;
    audioElement.src = 'assets/audio/clair-de-lune.mp3';
    playAudio();
    fadeVolumeTo(TARGET_VOLUME, 2400);
  } catch (error) {
    audioElement = null;
    return false;
  }
  soundIsOn = true;
  if (toggleButton) {
    toggleButton.hidden = false;
    void toggleButton.offsetWidth;      /* restart the CSS transition */
    toggleButton.classList.add('show');
  }
  updateToggleLabel();
  return true;
}

export function toggleSound() {
  if (!audioElement) return;
  soundIsOn = !soundIsOn;
  updateToggleLabel();
  if (soundIsOn) {
    playAudio();
    fadeVolumeTo(TARGET_VOLUME, 1600);
  } else {
    fadeVolumeTo(0, 800, function () {
      if (!soundIsOn && audioElement) audioElement.pause();
    });
  }
}

/* Re-label the switch when the language changes. */
export function refreshAudioLabel() { updateToggleLabel(); }
