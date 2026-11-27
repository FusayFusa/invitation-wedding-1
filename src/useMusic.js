import { useEffect, useRef, useState } from "react";

export function useMusic(initialSrc = "") {
  const audioRef = useRef(null);
  const synthRef = useRef({ ctx: null, timer: null, active: false });
  const [playing, setPlaying] = useState(false);

  const stopSynth = () => {
    const s = synthRef.current;
    s.active = false;
    if (s.timer) {
      clearInterval(s.timer);
      s.timer = null;
    }
    if (s.ctx && s.ctx.state === "running") {
      s.ctx.suspend().catch(() => {});
    }
  };

  const startSynth = () => {
    const s = synthRef.current;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    if (!s.ctx) s.ctx = new AudioCtx();
    if (s.ctx.state === "suspended") s.ctx.resume().catch(() => {});
    if (s.active) return;
    s.active = true;

    const chords = [
      [293.66, 369.99, 440.0, 587.33, 659.25],
      [246.94, 293.66, 369.99, 440.0, 587.33],
      [196.0, 293.66, 369.99, 440.0, 493.88],
      [220.0, 293.66, 329.63, 440.0, 554.37],
    ];

    let step = 0;
    const playNote = () => {
      if (!s.active || !s.ctx) return;
      const now = s.ctx.currentTime;
      const chord = chords[Math.floor(step / 6) % chords.length];
      const pattern = [0, 1, 2, 3, 4, 2];
      const freq = chord[pattern[step % 6]];
      step += 1;

      const osc = s.ctx.createOscillator();
      const sub = s.ctx.createOscillator();
      const gain = s.ctx.createGain();
      const filter = s.ctx.createBiquadFilter();

      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now);

      sub.type = "triangle";
      sub.frequency.setValueAtTime(freq * 0.5, now);

      filter.type = "lowpass";
      filter.frequency.setValueAtTime(1050, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.042, now + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.4);

      osc.connect(filter);
      sub.connect(filter);
      filter.connect(gain);
      gain.connect(s.ctx.destination);

      osc.start(now);
      sub.start(now);
      osc.stop(now + 2.5);
      sub.stop(now + 2.5);
    };

    playNote();
    s.timer = setInterval(playNote, 680);
  };

  useEffect(() => {
    if (initialSrc) {
      const audio = new Audio(initialSrc);
      audio.loop = true;
      audio.preload = "auto";
      audioRef.current = audio;
    }
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
      stopSynth();
      if (synthRef.current.ctx) {
        synthRef.current.ctx.close().catch(() => {});
        synthRef.current.ctx = null;
      }
    };
  }, [initialSrc]);

  const play = () => {
    if (audioRef.current && audioRef.current.src) {
      audioRef.current
        .play()
        .then(() => setPlaying(true))
        .catch(() => {
          startSynth();
          setPlaying(true);
        });
    } else {
      startSynth();
      setPlaying(true);
    }
  };

  const toggle = () => {
    if (playing) {
      if (audioRef.current && audioRef.current.src) audioRef.current.pause();
      stopSynth();
      setPlaying(false);
    } else {
      play();
    }
  };

  const loadFile = (file) => {
    if (!file) return;
    stopSynth();
    if (!audioRef.current) {
      audioRef.current = new Audio();
      audioRef.current.loop = true;
    }
    audioRef.current.src = URL.createObjectURL(file);
    audioRef.current
      .play()
      .then(() => setPlaying(true))
      .catch(() => {});
  };

  return { playing, play, toggle, loadFile };
}

export default useMusic;