import { useEffect, useRef, useState } from "react";
import { CONFIG } from "./config";
import { useMusic } from "./useMusic";
import "./App.css";

/* ---------- date (Arabic words, Western digits) ---------- */
const d = new Date(CONFIG.date);
const MONTHS = ["جانفي", "فيفري", "مارس", "أفريل", "ماي", "جوان", "جويلية", "أوت", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"];
const DAYS = ["الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"];
const MONTH = MONTHS[d.getMonth()];
const WEEKDAY = DAYS[d.getDay()];
const TIME = (() => {
  const h = d.getHours(), m = d.getMinutes();
  return `${h % 12 || 12}${m ? ":" + String(m).padStart(2, "0") : ""} ${h < 12 ? "صباحًا" : "مساءً"}`;
})();

/* ---------- helpers ---------- */
function Reveal({ className = "", children }) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setSeen(true), { threshold: 0.25 });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return <div ref={ref} className={`reveal ${className} ${seen ? "in" : ""}`}>{children}</div>;
}

function useCountdown() {
  const calc = () => Math.max(0, Math.floor((d - new Date()) / 1000));
  const [s, setS] = useState(calc);
  useEffect(() => { const t = setInterval(() => setS(calc()), 1000); return () => clearInterval(t); }, []);
  return [Math.floor(s / 86400), Math.floor((s % 86400) / 3600), Math.floor((s % 3600) / 60), s % 60];
}

/* ---------- the painted door (drawn once, split into two halves) ---------- */
function Art() {
  const sq = Array.from({ length: 9 }, (_, i) => <rect key={i} x={16 + i * 30} y="14" width="20" height="16" rx="3" opacity={i % 2 ? 0.7 : 0.95} />);
  return (
    <svg viewBox="0 0 300 420" preserveAspectRatio="none" aria-hidden="true">
      <rect width="300" height="420" fill="#fffaf3" />
      <g fill="#ec8f93">{sq}</g>
      <path d="M40 420V190C40 120 110 90 150 40C190 90 260 120 260 190V420Z" fill="#fde7e2" stroke="#f1aaa6" strokeWidth="9" />
      <path d="M62 420V200C62 150 120 125 150 70C180 125 238 150 238 200V420Z" fill="#d6e5cb" stroke="#a9c39a" strokeWidth="3" />
      <g fill="none" stroke="#7f9f70" strokeWidth="3" strokeLinecap="round" strokeDasharray="0.1 7">
        <rect x="80" y="205" width="62" height="95" /><rect x="158" y="205" width="62" height="95" />
        <rect x="80" y="312" width="62" height="80" /><rect x="158" y="312" width="62" height="80" />
      </g>
      <g fill="#f08a9a">
        {[[70, 150], [86, 120], [104, 100], [196, 100], [214, 120], [230, 150], [60, 185], [240, 185]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="5" />)}
      </g>
      <g fill="#7f9f70">
        {[[66, 160], [92, 108], [208, 108], [234, 160]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx="7" ry="3" transform={`rotate(${i % 2 ? 40 : -40} ${x} ${y})`} />)}
      </g>
      <path d="M78 372h38c4 14 2 34-6 44H84c-8-10-10-30-6-44z" fill="#ec9c86" />
      <path d="M184 372h38c4 14 2 34-6 44h-26c-8-10-10-30-6-44z" fill="#f0a994" />
      <g stroke="#6f8f5f" strokeWidth="2" fill="#8fae7f">
        <path d="M97 372V335M203 372V335" fill="none" />
        {[[97, 345, -30], [97, 355, 30], [97, 337, -10], [203, 345, 30], [203, 355, -30], [203, 337, 10]].map(([x, y, r], i) => <ellipse key={i} cx={x + (r < 0 ? -8 : 8)} cy={y} rx="9" ry="3.5" transform={`rotate(${r} ${x} ${y})`} />)}
      </g>
      <line x1="150" y1="70" x2="150" y2="420" stroke="#b9c9ac" strokeWidth="1.5" />
    </svg>
  );
}

/* ---------- pink wax seal with a rose ---------- */
const SEAL = (() => {
  let p = "";
  for (let i = 0; i <= 120; i++) {
    const a = (i / 120) * 2 * Math.PI;
    const r = 33 + 1.8 * Math.sin(2 * a + 0.6) + 1.4 * Math.sin(3 * a + 2) + 1 * Math.sin(5 * a + 1);
    p += `${i ? "L" : "M"}${(40 + r * Math.cos(a)).toFixed(1)} ${(40 + r * Math.sin(a)).toFixed(1)}`;
  }
  return p + "Z";
})();
const Rose = () => (
  <>
    <path d="M40 40c-2-2-5 0-4 3 2 4 8 3 9-2 1-6-6-9-11-5-6 5-2 14 6 15 9 1 14-8 9-15" />
    <path d="M26 36c-3 8 1 19 12 21M54 38c1 9-5 17-14 18M32 24c4-6 14-6 18 0" />
  </>
);
function Seal({ onClick }) {
  return (
    <button className="seal" onClick={onClick} aria-label="افتح الدعوة">
      <svg viewBox="0 0 80 80">
        <defs>
          <radialGradient id="wxg" cx="35%" cy="28%" r="80%">
            <stop offset="0" stopColor="#ebb9bf" /><stop offset=".55" stopColor="#c98791" /><stop offset="1" stopColor="#a35f6c" />
          </radialGradient>
        </defs>
        <path d={SEAL} fill="#8f4d5a" transform="translate(0 1.5)" />
        <path d={SEAL} fill="url(#wxg)" />
        <circle cx="40" cy="40" r="25" fill="none" stroke="#a35f6c" strokeWidth="1.6" />
        <circle cx="40" cy="40" r="26.2" fill="none" stroke="#f3cdd1" strokeWidth=".6" opacity=".8" />
        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
          <g stroke="#f5d3d7" strokeWidth="2.2" transform="translate(-.7 -.7)"><Rose /></g>
          <g stroke="#8f4d5a" strokeWidth="1.6"><Rose /></g>
        </g>
      </svg>
    </button>
  );
}

/* ---------- app ---------- */
export default function App() {
  const [stage, setStage] = useState("closed"); // closed → open → fade → gone
  const music = useMusic(CONFIG.musicFile);
  const v = useCountdown();
  const revealed = stage === "fade" || stage === "gone";

  const open = () => {
    setStage("open");
    music.play(); // inside the click so browsers allow sound
    setTimeout(() => setStage("fade"), 1800);
    setTimeout(() => setStage("gone"), 3000);
  };

  useEffect(() => { document.documentElement.lang = "ar"; document.documentElement.dir = "rtl"; }, []);
  useEffect(() => { document.body.classList.toggle("locked", !revealed); }, [revealed]);

  return (
    <>
      <div className="paint" aria-hidden="true" />

      {stage !== "gone" && (
        <div className={`intro ${stage !== "closed" ? "open" : ""} ${stage === "fade" ? "fade" : ""}`}>
          <div className="gate">
            <div className="door l"><Art /></div>
            <div className="door r"><Art /></div>
            <Seal onClick={open} />
          </div>
          <p className="hint">اضغط على الختم لفتح الدعوة</p>
        </div>
      )}

      <main className={revealed ? "revealed" : ""}>
        {/* 1. the invitation */}
        <section>
          <Reveal className="card">
            <p className="bism">بسم الله الرحمن الرحيم</p>
            <div className="fams">
              <div><h2>{CONFIG.brideFamily}</h2><p>{CONFIG.brideParents}</p></div>
              <i className="vline" />
              <div><h2>{CONFIG.groomFamily}</h2><p>{CONFIG.groomParents}</p></div>
            </div>
            <p className="invite">{CONFIG.invite}</p>
            <div className="couple">
              <span className="nm">{CONFIG.bride}</span>
              <span className="and"><i />و<i /></span>
              <span className="nm">{CONFIG.groom}</span>
            </div>
            <p className="dateline">{WEEKDAY} {d.getDate()} {MONTH} {d.getFullYear()}</p>
          </Reveal>
        </section>

        <div className="tiles" />

        {/* 2. date, time, place */}
        <section>
          <Reveal className="card info">
            <div className="row"><span className="lbl">التاريخ</span><span className="big">{WEEKDAY} {d.getDate()} {MONTH}</span><span className="sub">{d.getFullYear()}</span></div>
            <i className="sep" />
            <div className="row"><span className="lbl">الموعد</span><span className="big">{TIME}</span></div>
            <i className="sep" />
            <div className="row"><span className="lbl">المكان</span><span className="venue">{CONFIG.venue}</span><span className="sub">{CONFIG.city}</span></div>
            <a className="btn" href={CONFIG.mapUrl} target="_blank" rel="noopener noreferrer">عرض الموقع</a>
          </Reveal>
        </section>

        <div className="tiles" />

        {/* 3. countdown */}
        <section>
          <Reveal className="count">
            {["أيام", "ساعات", "دقائق", "ثواني"].map((l, i) => (
              <div key={l}><b>{String(v[i]).padStart(2, "0")}</b><span>{l}</span></div>
            ))}
          </Reveal>
        </section>

        <footer>
          <p className="nm small">{CONFIG.bride} و{CONFIG.groom}</p>
          <p>بكل الحب والفرحة</p>
        </footer>
      </main>

      <div className={`music ${revealed ? "show" : ""}`}>
        <button onClick={music.toggle} title="تشغيل / إيقاف الموسيقى" aria-label="تشغيل أو إيقاف الموسيقى">
          {music.playing ? "🔊" : "🔇"}
        </button>
      </div>
    </>
  );
}