import { useCallback, useEffect, useRef, useState } from "react";

const ROOT = 293.66; // D
const SCALE = [0, 1, 4, 5, 7, 8, 10, 12, 13, 16]; // hijaz-style
const hz = (i) => ROOT * Math.pow(2, SCALE[i] / 12);

/** Generated oud-like ambient loop, or an audio file if `file` is given. */
export function useMusic(file) {
  const [playing, setPlaying] = useState(false);
  const s = useRef({ ctx: null, master: null, echo: null, timer: null, nextT: 0, step: 0, last: 3, audio: null });

  const setup = () => {
    const c = new (window.AudioContext || window.webkitAudioContext)();
    const master = c.createGain();
    master.gain.value = 0;
    master.connect(c.destination);
    const echo = c.createDelay();
    echo.delayTime.value = 0.42;
    const fb = c.createGain();
    fb.gain.value = 0.38;
    const ef = c.createGain();
    ef.gain.value = 0.5;
    echo.connect(fb); fb.connect(echo); echo.connect(ef); ef.connect(master);
    [73.4, 110].forEach((f) => {
      const o = c.createOscillator(), g = c.createGain();
      o.type = "sine"; o.frequency.value = f; g.gain.value = 0.05;
      o.connect(g); g.connect(master); o.start();
    });
    Object.assign(s.current, { ctx: c, master, echo, nextT: c.currentTime + 0.2 });
  };

  const pluck = (f, t, vel) => {
    const { ctx, master, echo } = s.current;
    const o = ctx.createOscillator(), o2 = ctx.createOscillator();
    const g = ctx.createGain(), lp = ctx.createBiquadFilter();
    o.type = "triangle"; o2.type = "sine";
    o.frequency.value = f; o2.frequency.value = f * 2;
    lp.type = "lowpass"; lp.frequency.value = 2400;
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(vel, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.001, t + 1.8);
    o.connect(lp); o2.connect(lp); lp.connect(g); g.connect(master); g.connect(echo);
    o.start(t); o2.start(t); o.stop(t + 2); o2.stop(t + 2);
  };

  const schedule = () => {
    const st = s.current;
    while (st.nextT < st.ctx.currentTime + 0.6) {
      const down = Math.random() < 0.55;
      const move = [-2, -1, -1, 0, 1, 1, 2][Math.floor(Math.random() * 7)];
      st.last = Math.min(SCALE.length - 1, Math.max(0, st.last + (down ? -Math.abs(move) : move)));
      if (st.step % 8 === 0) st.last = [0, 3, 4][Math.floor(Math.random() * 3)];
      if (Math.random() > 0.18) pluck(hz(st.last), st.nextT, 0.28 + Math.random() * 0.12);
      if (st.step % 4 === 0) pluck(ROOT / 2, st.nextT, 0.22);
      st.nextT += Math.random() < 0.25 ? 0.25 : 0.5;
      st.step++;
    }
  };

  const fade = (v) => {
    const { ctx, master } = s.current;
    if (master) master.gain.linearRampToValueAtTime(v, ctx.currentTime + 1.5);
  };

  const play = useCallback(() => {
    const st = s.current;
    setPlaying(true);
    if (file) {
      st.audio ??= Object.assign(new Audio(file), { loop: true });
      st.audio.play().catch(() => {});
      return;
    }
    if (!st.ctx) setup();
    st.ctx.resume();
    fade(0.55);
    clearInterval(st.timer);
    st.timer = setInterval(schedule, 150);
  }, [file]); // eslint-disable-line

  const pause = useCallback(() => {
    const st = s.current;
    setPlaying(false);
    st.audio?.pause();
    if (st.ctx) { fade(0); clearInterval(st.timer); }
  }, []);

  const toggle = () => (playing ? pause() : play());

  /** Let a guest play their own audio file instead */
  const loadFile = (f) => {
    pause();
    s.current.audio = Object.assign(new Audio(URL.createObjectURL(f)), { loop: true });
    setPlaying(true);
    s.current.audio.play().catch(() => {});
  };

  useEffect(() => () => { clearInterval(s.current.timer); s.current.ctx?.close(); s.current.audio?.pause(); }, []);

  return { playing, play, pause, toggle, loadFile };
}