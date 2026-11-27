import { useEffect, useRef, useState } from "react";
import { CONFIG } from "./config";
import { useMusic } from "./useMusic";
import { WaxSeal } from "./Ornaments";
import "./App.css";

const d = new Date(CONFIG.date);

/* short lines that lead the guest from one surprise to the next
   (override any of them with CONFIG.story) */
const STORY = {
  eyebrow: "بكلّ حبّ",
  teaser: "لدينا خبرٌ جميل",
  cue: "مرّروا لتكتشفوه",
  dateTeaser: "ومتى الموعد؟",
  dateCue: "واصلوا التمرير",
  placeTeaser: "وأين نلتقي؟",
  ...CONFIG.story,
};

/* position in the reveal, read by the CSS */
const at = (value, extra) => ({ "--at": value, ...extra });

/* ─────────────────────────────────────────────
   SCROLL SCENES
   every [data-scene] gets --p, from 0 to 1.
   [data-pin] scenes stay on screen while --p runs
───────────────────────────────────────────── */

function useScrollScenes(rootRef) {
  useEffect(() => {
    const root = rootRef.current;

    // without motion, the CSS defaults show everything
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let frame = 0;

    const update = () => {
      frame = 0;

      const height = window.innerHeight;
      const bottom =
        document.documentElement.scrollHeight - window.scrollY - height;

      root.querySelectorAll("[data-scene]").forEach((node) => {
        const start = Number(node.dataset.start);
        const end = Number(node.dataset.end);
        const rect = node.getBoundingClientRect();
        let raw;

        if (node.hasAttribute("data-pin")) {
          // start: where it begins; end: share of the pinned scroll used
          const travel = Math.max(1, rect.height - height);
          raw =
            (height * start - rect.top) / (height * start + travel * end);
        } else {
          raw = (height * start - rect.top) / (height * (start - end));
        }

        // the last section may never reach its end point
        if (bottom < 2 && rect.top < height) raw = 1;

        raw = Math.min(1, Math.max(0, raw));

        node.style.setProperty("--p", raw.toFixed(4));
      });
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    const observer = new ResizeObserver(schedule);

    observer.observe(root);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    update();

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [rootRef]);
}

/* ─────────────────────────────────────────────
   COUNTDOWN
───────────────────────────────────────────── */

function useCountdown() {
  const calculate = () =>
    Math.max(0, Math.floor((d - new Date()) / 1000));

  const [seconds, setSeconds] = useState(calculate);

  useEffect(() => {
    const timer = setInterval(() => {
      setSeconds(calculate());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return [
    Math.floor(seconds / 86400),
    Math.floor((seconds % 86400) / 3600),
    Math.floor((seconds % 3600) / 60),
    seconds % 60,
  ];
}

/* ─────────────────────────────────────────────
   FULLSCREEN ENVELOPE
───────────────────────────────────────────── */

function EnvelopeIntro({ stage, onOpen }) {
  if (stage === "gone") return null;

  const classes = [
    "env-stage",
    stage !== "closed" ? "is-open" : "",
    stage === "unveil" || stage === "fade" ? "is-unveil" : "",
    stage === "fade" ? "is-gone" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      className={classes}
      aria-hidden={stage === "fade"}
    >
      <div className="env-cavity" />

      <div className="env-envelope">
        <div className="env-paper env-paper-left" />
        <div className="env-paper env-paper-right" />
        <div className="env-paper env-paper-bottom" />
        <div className="env-paper env-paper-top" />

        <div className="env-inner-lining" />

        <svg
          className="env-geometry"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0 0 L50 50 L100 0"
            fill="none"
            stroke="rgba(4,12,3,.75)"
            strokeWidth="1.1"
            vectorEffect="non-scaling-stroke"
          />

          <path
            d="M0 100 L50 50 L100 100"
            fill="none"
            stroke="rgba(4,12,3,.55)"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />

          <path
            d="M0 .5 L50 50.5 L100 .5"
            fill="none"
            stroke="rgba(185,210,172,.35)"
            strokeWidth=".7"
            vectorEffect="non-scaling-stroke"
          />
        </svg>

        <button
          type="button"
          className="seal-btn"
          onClick={onOpen}
          aria-label="افتح الدعوة"
        >
          <WaxSeal />
        </button>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   PEARLS & FLOWERS
───────────────────────────────────────────── */

const PEARL = "/art/pearl.webp";

/* a short graduated necklace, used between lines */
function Strand({ from = 0.5 }) {
  return (
    <span className="strand" aria-hidden="true">
      {Array.from({ length: 15 }, (_, i) => {
        const x = (i - 7) / 7;

        return (
          <img
            key={i}
            src={PEARL}
            alt=""
            style={at(from + Math.abs(x) * 0.12, {
              "--size": `${13 - Math.abs(x) * 7}px`,
              "--drop": `${(1 - x * x) * 16}px`,
            })}
          />
        );
      })}
    </span>
  );
}

/* a quiet invitation to keep going */
function MoreBelow() {
  return <span className="more veil" style={at(0.8)} aria-hidden="true" />;
}

/* an oval of pearls that threads itself as you scroll */
function PearlOval() {
  const count = 58;

  return (
    <span className="oval-pearls" aria-hidden="true">
      {Array.from({ length: count }, (_, i) => {
        const angle = (i / count) * Math.PI * 2 - Math.PI / 2;

        return (
          <img
            key={i}
            src={PEARL}
            alt=""
            style={at((i / count) * 0.6, {
              left: `${50 + 50 * Math.cos(angle)}%`,
              top: `${50 + 50 * Math.sin(angle)}%`,
            })}
          />
        );
      })}
    </span>
  );
}

function Petals() {
  return (
    <div className="petals" aria-hidden="true">
      {Array.from({ length: 9 }, (_, i) => (
        <span
          key={i}
          style={{
            "--x": `${(i * 37 + 7) % 96}%`,
            "--time": `${15 + ((i * 7) % 11)}s`,
            "--delay": `${-((i * 53) % 23)}s`,
            "--size": `${16 + ((i * 5) % 17)}px`,
          }}
        >
          <img src={`/art/petal${(i % 3) + 1}.webp`} alt="" />
        </span>
      ))}
    </div>
  );
}

/* ─────────────────────────────────────────────
   1 · THE BOW: a teaser, nothing more
───────────────────────────────────────────── */

function Opening() {
  return (
    <section
      className="opening chapter"
      data-scene
      data-start="0"
      data-end="-0.75"
    >
      <img className="bow" src="/art/bow.webp" alt="" />

      <p className="whisper">{STORY.eyebrow}</p>
      <h1>{STORY.teaser}</h1>

      <p className="cue">
        {STORY.cue}
        <span aria-hidden="true" />
      </p>
    </section>
  );
}

/* ─────────────────────────────────────────────
   2 · THE NAMES, written among the roses
───────────────────────────────────────────── */

function Names() {
  return (
    <section
      className="names pinned"
      data-scene
      data-pin
      data-start="0.75"
      data-end="0.6"
    >
      <div className="stage">
        <img className="spray spray-top" src="/art/corner.webp" alt="" />
        <img className="spray spray-bottom" src="/art/corner.webp" alt="" />

        <h2>
          <span className="written" style={at(0.28)}>
            {CONFIG.bride}
          </span>
          <span className="and veil" style={at(0.5)}>
            و
          </span>
          <span className="written" style={at(0.62)}>
            {CONFIG.groom}
          </span>
        </h2>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────
   3 · THE FAMILIES (no date yet)
───────────────────────────────────────────── */

function Families() {
  const C = CONFIG.printedCard;

  return (
    <section
      className="families chapter"
      data-scene
      data-start="0.82"
      data-end="0.06"
    >
      <p className="bismillah veil" style={at(0.04)}>
        {C.bismillah}
      </p>

      <Strand from={0.2} />

      <p className="soft veil" style={at(0.3)}>
        {C.intro}
      </p>

      <div className="parents veil" style={at(0.42)}>
        {C.groomParents.map((line) => (
          <p key={line}>{line}</p>
        ))}
      </div>

      <span className="ampersand veil" style={at(0.52)} aria-hidden="true">
        &amp;
      </span>

      <div className="parents veil" style={at(0.6)}>
        {C.brideParents.map((line) => (
          <p key={line}>{line}</p>
        ))}
      </div>

      <p className="soft veil" style={at(0.74)}>
        {C.inviteLine}
      </p>

      <MoreBelow />
    </section>
  );
}

/* ─────────────────────────────────────────────
   4 · A WORD FROM THE HEART
───────────────────────────────────────────── */

function Words() {
  const L = CONFIG.welcomeLetter;

  return (
    <section
      className="words chapter"
      data-scene
      data-start="0.82"
      data-end="0.06"
    >
      <img className="posy veil" style={at(0.05)} src="/art/posy.webp" alt="" />

      <h2 className="veil" style={at(0.25)}>
        {L.title}
      </h2>

      {L.paragraphs.map((text, i) => (
        <p className="veil" style={at(0.42 + i * 0.16)} key={text}>
          {text}
        </p>
      ))}

      <p className="signature veil" style={at(0.74)}>
        {L.signature}
      </p>

      <MoreBelow />
    </section>
  );
}

/* ─────────────────────────────────────────────
   5 · THE DATE, hidden behind silk
───────────────────────────────────────────── */

function DateReveal() {
  const R = CONFIG.reception;
  const weekday = R.dateValue.split(" ")[0];
  const month = R.calendarTitle.split(" ")[0];

  return (
    <section
      className="date pinned"
      data-scene
      data-pin
      data-start="0.35"
      data-end="0.8"
    >
      <div className="stage">
        <div className="secret">
          <p className="soft rise" style={at(0.4)}>
            {CONFIG.printedCard.godWilling}
          </p>

          <p className="weekday rise" style={at(0.46)}>
            {weekday}
          </p>

          <p className="day rise" style={at(0.5)}>
            {d.getDate()}
          </p>

          <p className="month rise" style={at(0.58)}>
            {month} {d.getFullYear()}
          </p>

          <Strand from={0.66} />

          <p className="hour rise" style={at(0.74)}>
            {R.timeValue}
          </p>
        </div>

        <div className="curtain curtain-right" aria-hidden="true">
          <div />
        </div>
        <div className="curtain curtain-left" aria-hidden="true">
          <div />
        </div>

        <img className="tie tie-right" src="/art/bow.webp" alt="" />
        <img className="tie tie-left" src="/art/bow.webp" alt="" />

        <div className="question" aria-hidden="true">
          <img src="/art/bow.webp" alt="" />
          <p>{STORY.dateTeaser}</p>
          <small>{STORY.dateCue}</small>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────
   6 · THE PLACE, framed in pearls
───────────────────────────────────────────── */

function Place() {
  const R = CONFIG.reception;
  const [hall, city] = R.venueValue.split("—").map((part) => part.trim());

  return (
    <section
      className="place chapter"
      data-scene
      data-start="0.85"
      data-end="0.04"
    >
      <h2 className="veil" style={at(0.05)}>
        {STORY.placeTeaser}
      </h2>

      <div className="oval">
        <PearlOval />

        <div className="oval-text">
          <p className="soft veil" style={at(0.42)}>
            {R.venueLabel}
          </p>
          <p className="hall veil" style={at(0.52)}>
            {hall}
          </p>
          {city && (
            <p className="city veil" style={at(0.62)}>
              {city}
            </p>
          )}
        </div>

        <img className="posy veil" style={at(0.55)} src="/art/posy.webp" alt="" />
      </div>


    </section>
  );
}

/* ─────────────────────────────────────────────
   7 · COUNTDOWN IN PEARLS, and goodbye
───────────────────────────────────────────── */

function Countdown() {
  const C = CONFIG.countdown;
  const values = useCountdown();
  const pad = (n) => String(n).padStart(2, "0");

  return (
    <section
      className="countdown"
      data-scene
      data-start="0.85"
      data-end="0.2"
    >
      <p className="soft veil" style={at(0.05)}>
        {C.eyebrow}
      </p>
      <h2 className="veil" style={at(0.12)}>
        {C.title}
      </h2>

      <div className="beads">
        {C.labels.map((label, i) => (
          <div className="veil" style={at(0.28 + i * 0.12)} key={label}>
            <b>{pad(values[i])}</b>
            <span>{label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

function Farewell({ onReplay }) {
  return (
    <footer className="farewell" data-scene data-start="0.95" data-end="0.35">
      <img className="posy veil" style={at(0.05)} src="/art/posy.webp" alt="" />

      <p className="blessing veil" style={at(0.28)}>
        {CONFIG.footer.blessing}
      </p>

      <p className="signature veil" style={at(0.45)}>
        {CONFIG.welcomeLetter.signature}
      </p>

      <button type="button" className="replay" onClick={onReplay}>
        {CONFIG.footer.replay}
      </button>
    </footer>
  );
}

/* ─────────────────────────────────────────────
   APP
───────────────────────────────────────────── */

export default function App() {
  const [stage, setStage] = useState("closed");
  const mainRef = useRef(null);

  useScrollScenes(mainRef);

  const music = useMusic(CONFIG.musicFile);

  const revealed =
    stage === "unveil" ||
    stage === "fade" ||
    stage === "gone";

  const open = () => {
    if (stage !== "closed") return;

    setStage("open");

    music.play();

    window.scrollTo({
      top: 0,
      behavior: "instant",
    });

    setTimeout(() => setStage("unveil"), 800);
    setTimeout(() => setStage("fade"), 1850);
    setTimeout(() => setStage("gone"), 2550);
  };

  const replay = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });

    setStage("closed");
  };

  useEffect(() => {
    document.documentElement.lang = "ar";
    document.body.classList.toggle("locked", !revealed);

    return () => {
      document.body.classList.remove("locked");
    };
  }, [revealed]);

  const bgStyle = CONFIG.damaskTexture
    ? {
        "--damask-img": `url("${CONFIG.damaskTexture}")`,
      }
    : undefined;

  return (
    <div className="app-root" style={bgStyle}>
      {/* BACKGROUND */}
      <div className="backdrop" aria-hidden="true" />

      {revealed && <Petals />}

      {/* ENVELOPE */}
      <EnvelopeIntro stage={stage} onOpen={open} />

      {/* MAIN */}
      <main
        ref={mainRef}
        dir="rtl"
        className={revealed ? "revealed" : ""}
      >
        <Opening />
        <Names />
        <Families />
        <Words />
        <DateReveal />
        <Place />
        <Countdown />
        <Farewell onReplay={replay} />
      </main>

      {/* MUSIC */}
      <div className={`music ${revealed ? "show" : ""}`}>
        <label className="music-button" title="اختيار موسيقى">
          ♫
          <input
            type="file"
            accept="audio/*"
            aria-label="اختيار موسيقى"
            onChange={(event) => {
              const file = event.target.files?.[0];

              if (file) {
                music.loadFile(file);
              }
            }}
          />
        </label>

        <button
          type="button"
          className="music-button"
          onClick={music.toggle}
          title={music.playing ? "إيقاف الموسيقى" : "تشغيل الموسيقى"}
          aria-label={music.playing ? "إيقاف الموسيقى" : "تشغيل الموسيقى"}
        >
          {music.playing ? "Ⅱ" : "▶"}
        </button>
      </div>
    </div>
  );
}
