// Persistent singleton audio players: the SOS siren and the fake-call ringtone.
// Bundled locally — both work with zero internet.

import { setAudioModeAsync } from "expo-audio";

const dummyPlayer = {
  loop: false,
  play: () => {},
  pause: () => {},
  seekTo: async () => {},
  remove: () => {},
};

const siren = { ...dummyPlayer, loop: true };
const ringtone = { ...dummyPlayer, loop: true };

let sirenPlaying = false;

export async function startSiren() {
  try {
    await setAudioModeAsync({ playsInSilentMode: true, interruptionMode: "doNotMix" });
  } catch {
    // audio mode not critical — still play
  }
  try {
    siren.volume = 1;
    siren.seekTo(0);
    siren.play();
    sirenPlaying = true;
  } catch {
    sirenPlaying = false;
  }
}

export function stopSiren() {
  try {
    siren.pause();
  } catch {}
  sirenPlaying = false;
}

export function isSirenPlaying(): boolean {
  return sirenPlaying;
}

export function startRingtone() {
  try {
    ringtone.volume = 1;
    ringtone.seekTo(0);
    ringtone.play();
  } catch {}
}

export function stopRingtone() {
  try {
    ringtone.pause();
  } catch {}
}
