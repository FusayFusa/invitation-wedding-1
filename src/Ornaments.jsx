import { Fragment } from "react";

/* ---------- shared SVG defs: painted edges, paper, zellige tiles, wax ---------- */
export function Defs() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
      <defs>
        {/* wax seal: dark burgundy + glossy lighting */}
        <radialGradient id="waxDark" cx="35%" cy="28%" r="80%">
          <stop offset="0" stopColor="#50062b" />
          <stop offset=".45" stopColor="#50062b" />
          <stop offset="1" stopColor="#50062b" />
        </radialGradient>
        <filter id="wax" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur in="SourceAlpha" stdDeviation="1.6" result="blur" />
          <feSpecularLighting in="blur" surfaceScale="4" specularConstant=".75" specularExponent="22" lightingColor="#ffd6d6" result="spec">
            <feDistantLight azimuth="235" elevation="50" />
          </feSpecularLighting>
          <feComposite in="spec" in2="SourceAlpha" operator="in" result="specIn" />
          <feComposite in="SourceGraphic" in2="specIn" operator="arithmetic" k1="0" k2="1" k3="1" k4="0" />
        </filter>

        <filter id="rough" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="3" seed="4" />
          <feDisplacementMap in="SourceGraphic" scale="7" />
        </filter>
        <filter id="rough2" x="-3%" y="-3%" width="106%" height="106%">
          <feTurbulence type="fractalNoise" baseFrequency=".022" numOctaves="3" seed="7" />
          <feDisplacementMap in="SourceGraphic" scale="5" />
        </filter>
        <filter id="paint">
          <feTurbulence type="fractalNoise" baseFrequency=".05" numOctaves="3" seed="9" />
          <feDisplacementMap in="SourceGraphic" scale="6" />
        </filter>
        <radialGradient id="pg" cx="50%" cy="20%" r="80%">
          <stop offset="0" stopColor="#f0b6c4" /><stop offset=".55" stopColor="#c4788c" /><stop offset="1" stopColor="#8f2b45" />
        </radialGradient>
        <linearGradient id="paper" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fbf1e2" /><stop offset=".7" stopColor="#f1e3d0" /><stop offset="1" stopColor="#e8cfc0" />
        </linearGradient>
        <radialGradient id="wc" cx="75%" cy="88%" r="60%">
          <stop offset="0" stopColor="#d79aa8" stopOpacity=".55" /><stop offset="1" stopColor="#d79aa8" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="wc2" cx="20%" cy="25%" r="50%">
          <stop offset="0" stopColor="#e8c978" stopOpacity=".45" /><stop offset="1" stopColor="#e8c978" stopOpacity="0" />
        </radialGradient>
        {/* zellige: 8-point star tile */}
        <pattern id="zel" width="40" height="40" patternUnits="userSpaceOnUse">
          <rect width="40" height="40" fill="#5a2a3d" />
          <path d="M0 0h7L0 7zM40 0h-7l7 7zM0 40h7L0 33zM40 40h-7l7-7z" fill="#2f6f7a" />
          <g fill="none" stroke="#c9a24b" strokeWidth="1.2">
            <rect x="9" y="9" width="22" height="22" />
            <rect x="9" y="9" width="22" height="22" transform="rotate(45 20 20)" />
          </g>
          <circle cx="20" cy="20" r="3.5" fill="#d9b45b" />
        </pattern>
        <radialGradient id="gold" cx="35%" cy="30%" r="75%">
          <stop offset="0" stopColor="#f3d98c" /><stop offset=".55" stopColor="#c9a24b" /><stop offset="1" stopColor="#8a6a22" />
        </radialGradient>
        <linearGradient id="tl1" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f6b3c0" /><stop offset=".5" stopColor="#c0305a" /><stop offset="1" stopColor="#74122e" />
        </linearGradient>
        <linearGradient id="tl2" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e58aa0" /><stop offset="1" stopColor="#8f2b45" />
        </linearGradient>
        {/* 8-point star (khatam) */}
        <symbol id="star8" viewBox="0 0 40 40">
          <rect x="8" y="8" width="24" height="24" fill="currentColor" />
          <rect x="8" y="8" width="24" height="24" fill="currentColor" transform="rotate(45 20 20)" />
        </symbol>
        <symbol id="star8g" viewBox="0 0 40 40">
          <g fill="url(#gold)" stroke="#7a5a1c" strokeWidth=".8">
            <rect x="8" y="8" width="24" height="24" />
            <rect x="8" y="8" width="24" height="24" transform="rotate(45 20 20)" />
          </g>
          <circle cx="20" cy="20" r="7" fill="none" stroke="#7a5a1c" strokeWidth=".7" />
        </symbol>
        <symbol id="crescent" viewBox="0 0 40 40">
          <path d="M26 4A16 16 0 1 0 26 36A12.5 12.5 0 1 1 26 4Z" fill="currentColor" />
        </symbol>
        {/* fanous lantern */}
        <symbol id="fanous" viewBox="0 0 40 74">
          <circle cx="20" cy="4" r="3" fill="none" stroke="currentColor" strokeWidth="1.6" />
          <path d="M20 8L29 19H11Z" fill="currentColor" />
          <path d="M11 19C4 31 4 46 13 58H27C36 46 36 31 29 19Z" fill="currentColor" />
          <path d="M15 47V34A5 5 0 0 1 25 34V47Z" fill="#fff2c2" />
          <path d="M12 58H28L26 64H14Z" fill="currentColor" />
          <path d="M20 64V72" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="20" cy="72" r="2" fill="currentColor" />
        </symbol>
        {/* Ottoman tulip */}
        <symbol id="tulip" viewBox="0 0 80 160">
          <g filter="url(#paint)">
            <path d="M40 160V74" stroke="#4d6a49" strokeWidth="3" fill="none" />
            <path d="M40 152C20 142 14 114 20 94C34 108 40 130 40 152Z" fill="#7f9a76" stroke="#4d6a49" strokeWidth="1.2" />
            <path d="M40 76C18 70 10 44 16 16C32 30 42 52 40 76Z" fill="url(#tl2)" />
            <path d="M40 76C62 70 70 44 64 16C48 30 38 52 40 76Z" fill="url(#tl2)" />
            <path d="M40 78C26 62 24 34 40 4C56 34 54 62 40 78Z" fill="url(#tl1)" stroke="#f0d28a" strokeWidth="1.2" />
            <path d="M40 68C35 52 35 32 40 14" stroke="#f9e2a0" strokeWidth="1.4" fill="none" opacity=".8" />
          </g>
        </symbol>
        <symbol id="jasmine" viewBox="0 0 40 40">
          <g fill="#fff6e6" stroke="#c9a24b" strokeWidth="1">
            {[0, 45, 90, 135, 180, 225, 270, 315].map((r) => (
              <ellipse key={r} cx="20" cy="10" rx="4.2" ry="8" transform={`rotate(${r} 20 20)`} />
            ))}
          </g>
          <circle cx="20" cy="20" r="3.6" fill="#c9a24b" />
        </symbol>
        <symbol id="leaf" viewBox="0 0 40 80">
          <path d="M20 78C2 50 4 20 20 2C36 20 38 50 20 78Z" fill="#7f9a76" stroke="#4d6a49" strokeWidth="1.5" filter="url(#paint)" />
          <path d="M20 72V14" stroke="#4d6a49" strokeWidth="1.2" fill="none" />
        </symbol>
      </defs>
    </svg>
  );
}

/* ---------- mihrab (pointed Arabic arch) painted card ---------- */
const OUTER = "M24 680V350C24 230 100 172 158 120C184 96 196 64 200 20C204 64 216 96 242 120C300 172 376 230 376 350V680Z";
const INNER = "M64 680V358C64 268 116 216 168 170C190 148 198 118 200 90C202 118 210 148 232 170C284 216 336 268 336 358V680Z";

export function Mihrab({ children }) {
  return (
    <>
      <svg className="mihrab-svg" viewBox="0 0 400 680" aria-hidden="true">
        <g filter="url(#rough2)">
          <path d={OUTER} fill="#4a2234" className="fadein f1" />
          <path d={OUTER} fill="url(#zel)" className="fadein f1" />
          <path d={INNER} fill="url(#paper)" className="fadein f2" />
          <path d={INNER} fill="url(#wc)" className="fadein f2" />
          <path d={INNER} fill="url(#wc2)" className="fadein f2" />
          <path d={OUTER} pathLength="1" className="draw gold" />
          <path d={INNER} pathLength="1" className="draw gold thin" />
        </g>
      </svg>
      <div className="mihrab-body">{children}</div>
      <Bunch side="l" />
      <Bunch side="r" />
    </>
  );
}

/* ---------- tulip + jasmine bouquet ---------- */
export function Bunch({ side }) {
  return (
    <svg className={`bunch ${side}`} viewBox="0 0 160 200" aria-hidden="true">
      <use href="#leaf" x="38" y="132" width="26" height="60" transform="rotate(-52 51 192)" />
      <use href="#leaf" x="98" y="132" width="26" height="60" transform="rotate(52 111 192)" />
      <use href="#tulip" x="20" y="95" width="50" height="100" transform="rotate(-20 45 195)" />
      <use href="#tulip" x="100" y="105" width="44" height="88" transform="rotate(24 122 193)" />
      <use href="#tulip" x="56" y="68" width="62" height="124" transform="rotate(3 87 192)" />
      <use href="#jasmine" x="4" y="150" width="24" height="24" />
      <use href="#jasmine" x="130" y="120" width="22" height="22" />
      <use href="#jasmine" x="64" y="38" width="18" height="18" />
    </svg>
  );
}

/* ---------- henna mandala, drawn stroke by stroke ---------- */
const PET = "M0 0C9 -12 9 -30 0 -44C-9 -30 -9 -12 0 0Z";
const INN = "M0 -8C4 -16 4 -26 0 -34C-4 -26 -4 -16 0 -8Z";

function petals(n, r, s, t0, rot = 0) {
  return Array.from({ length: n }, (_, i) => {
    const t = t0 + i * 0.05;
    return (
      <g key={`p${t0}-${i}`} transform={`rotate(${rot + (i * 360) / n}) translate(0 ${-r}) scale(${s})`}>
        <path d={PET} pathLength="1" strokeWidth={1.6 / s} className="draw" style={{ "--t": `${t}s` }} />
        <path d={INN} pathLength="1" strokeWidth={1.2 / s} className="draw" style={{ "--t": `${t + 0.3}s` }} />
      </g>
    );
  });
}
function dots(n, r, size, t0, rot = 0) {
  return Array.from({ length: n }, (_, i) => {
    const a = ((rot + (i * 360) / n) * Math.PI) / 180;
    return <circle key={`d${t0}-${i}`} cx={Math.sin(a) * r} cy={-Math.cos(a) * r} r={size} className="pop" style={{ "--t": `${t0 + i * 0.03}s` }} />;
  });
}

export function Mandala() {
  return (
    <svg className="mandala" viewBox="-195 -195 390 390" role="img" aria-label="مندلا الحناء">
      <circle r="190" fill="url(#paper)" filter="url(#rough2)" />
      <circle r="190" fill="url(#wc)" />
      <circle r="190" pathLength="1" className="draw gold thin" fill="none" />
      <g className="ink">
        <circle r="9" pathLength="1" className="draw" style={{ "--t": ".1s" }} />
        <circle r="3.5" className="pop" style={{ "--t": ".4s" }} />
        {petals(8, 9, 0.6, 0.3)}
        {dots(8, 40, 2.4, 0.9, 22.5)}
        {petals(12, 42, 0.9, 1.0)}
        <circle r="86" pathLength="1" className="draw" style={{ "--t": "1.8s" }} />
        {petals(24, 88, 0.42, 1.9)}
        {dots(24, 114, 2.2, 3.0, 7.5)}
        {petals(16, 122, 0.95, 2.6, 11.25)}
        <circle r="168" pathLength="1" className="draw" style={{ "--t": "3.6s" }} />
        {dots(48, 176, 1.8, 3.8)}
      </g>
    </svg>
  );
}

/* ---------- vine divider ---------- */
export function Vine() {
  return (
    <svg className="vine" viewBox="0 0 320 44" aria-hidden="true">
      <path className="draw" pathLength="1" d="M0 22C40 2 60 42 100 22S150 2 160 22S220 42 260 22S300 2 320 22" />
      {[50, 110, 210, 270].map((x, i) => (
        <Fragment key={x}>
          <ellipse cx={x} cy={i % 2 ? 36 : 8} rx="9" ry="4.5" transform={`rotate(${i % 2 ? -35 : 35} ${x} ${i % 2 ? 36 : 8})`} className="pop leafdot" style={{ "--t": `${0.8 + i * 0.25}s` }} />
        </Fragment>
      ))}
      <circle cx="160" cy="22" r="4" className="pop" style={{ "--t": "0.6s" }} />
    </svg>
  );
}