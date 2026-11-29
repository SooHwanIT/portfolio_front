import { useSyncExternalStore } from 'react';

/**
 * 암실 소리 — 파일 없이 WebAudio 로 합성한다.
 *  shutter : 탭(섹션) 전환. 셔터막 + 미러 슬랩 두 번의 짧은 노이즈.
 *  advance : 컷·프로젝트 바꿀 때. 필름 감기는 래칫 소리(짧은 틱 3–4번).
 * 기본은 꺼짐. 설정은 localStorage 에 남긴다.
 */
export type SoundName = 'shutter' | 'advance';

const KEY = 'dk-sound';
let enabled = (() => {
  try { return localStorage.getItem(KEY) === '1'; } catch { return false; }
})();
const subs = new Set<() => void>();
const emit = () => subs.forEach((f) => f());

export function setSound(on: boolean) {
  enabled = on;
  try { localStorage.setItem(KEY, on ? '1' : '0'); } catch { /* 무시 */ }
  emit();
  if (on) ctx()?.resume();
}
export const toggleSound = () => setSound(!enabled);
export const soundOn = () => enabled;

export function useSound() {
  return useSyncExternalStore((f) => { subs.add(f); return () => { subs.delete(f); }; }, () => enabled, () => false);
}

let ac: AudioContext | null = null;
let noise: AudioBuffer | null = null;
function ctx(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!ac) {
    const C = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!C) return null;
    ac = new C();
    // 0.5초 백색소음 한 장을 만들어 두고 잘라 쓴다.
    noise = ac.createBuffer(1, ac.sampleRate / 2, ac.sampleRate);
    const d = noise.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  return ac;
}

/** 짧은 노이즈 한 조각. at(초, ctx 기준) 에 시작, dur 초, gain 최대치, 밴드패스 중심 hz */
function burst(c: AudioContext, at: number, dur: number, gain: number, hz: number, q = 1) {
  if (!noise) return;
  const src = c.createBufferSource();
  src.buffer = noise;
  src.loop = true;
  const f = c.createBiquadFilter();
  f.type = 'bandpass';
  f.frequency.value = hz;
  f.Q.value = q;
  const g = c.createGain();
  g.gain.setValueAtTime(0, at);
  g.gain.linearRampToValueAtTime(gain, at + 0.002);
  g.gain.exponentialRampToValueAtTime(0.0005, at + dur);
  src.connect(f).connect(g).connect(c.destination);
  src.start(at, Math.random() * 0.4);
  src.stop(at + dur + 0.02);
}

let lastAdvance = 0;

export function play(name: SoundName) {
  if (!enabled) return;
  const c = ctx();
  if (!c) return;
  if (c.state === 'suspended') c.resume();
  const t = c.currentTime + 0.005;
  if (name === 'shutter') {
    burst(c, t, 0.045, 0.22, 3200, 0.8);          // 셔터막
    burst(c, t + 0.07, 0.11, 0.3, 900, 0.7);      // 미러 슬랩(낮고 둔탁)
    burst(c, t + 0.075, 0.03, 0.08, 5000, 1.2);   // 금속 잔향 한 점
  } else {
    const now = performance.now();
    if (now - lastAdvance < 90) return;           // 썸네일 위를 빠르게 지날 때 과하지 않게
    lastAdvance = now;
    for (let i = 0; i < 4; i++) {
      burst(c, t + i * 0.034, 0.016, 0.11 - i * 0.02, 2400 + i * 300, 2);
    }
  }
}
