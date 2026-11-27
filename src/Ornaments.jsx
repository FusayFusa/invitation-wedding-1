import { useMemo } from "react";

/* ─────────────────────────────────────────────
   CUSTOM س ك MONOGRAM
───────────────────────────────────────────── */

export function MonogramSK({
  className = "",
  color = "#dcebd4",
}) {
  return (
    <svg
      className={className}
      viewBox="0 0 120 175"
      fill="none"
      aria-label="سمر و كريم"
    >
      <path
        d="
          M78 24
          C73 35, 67 43, 62 47
          C64 38, 66 30, 67 23
          C62 34, 56 42, 51 46
          C53 37, 55 29, 55 22
          C49 34, 43 44, 42 54
        "
        stroke={color}
        strokeWidth="4.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      <path
        d="
          M55 24
          C53 56, 61 88, 69 114
          C75 133, 67 154, 47 154
          C28 154, 21 136, 26 117
          C30 101, 44 92, 62 86
          C75 82, 86 73, 91 61
        "
        stroke={color}
        strokeWidth="5.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      <path
        d="
          M55 26
          C53 58, 61 88, 69 114
          C74 131, 67 151, 48 151
        "
        stroke="#f0f5e9"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.52"
      />
    </svg>
  );
}

/* ─────────────────────────────────────────────
   ROCOCO FRAME
───────────────────────────────────────────── */

export function RococoFrame({
  detailedCenter = false,
}) {
  return (
    <svg
      className="rococo-svg"
      viewBox="0 0 360 510"
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id="frameGold"
          x1="0"
          y1="0"
          x2="1"
          y2="1"
        >
          <stop
            offset="0%"
            stopColor="#7d986d"
          />
          <stop
            offset="48%"
            stopColor="#b4c9a7"
          />
          <stop
            offset="100%"
            stopColor="#506f45"
          />
        </linearGradient>
      </defs>

      {/* outer architecture */}

      <rect
        x="8"
        y="8"
        width="344"
        height="494"
        rx="2"
        fill="none"
        stroke="url(#frameGold)"
        strokeWidth="1"
        opacity=".72"
      />

      <rect
        x="13"
        y="13"
        width="334"
        height="484"
        rx="2"
        fill="none"
        stroke="#6c8d5d"
        strokeWidth=".55"
        opacity=".5"
      />

      <g
        fill="none"
        stroke="url(#frameGold)"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* TOP FLEUR DE LIS */}

        <path
          d="
            M180 18
            C176 28 174 36 180 46
            C186 36 184 28 180 18 Z
          "
          fill="#6b8c59"
          fillOpacity=".25"
        />

        <path
          d="
            M180 34
            C170 26 160 28 162 37
            C164 43 173 43 180 40
          "
        />

        <path
          d="
            M180 34
            C190 26 200 28 198 37
            C196 43 187 43 180 40
          "
        />

        <line
          x1="166"
          y1="44"
          x2="194"
          y2="44"
          strokeWidth="1.5"
        />

        {/* TOP SCROLLS */}

        <path
          d="
            M162 42
            C136 32 114 48 108 72
            C102 92 76 96 54 88
            C32 80 18 98 22 126
          "
        />

        <path
          d="
            M198 42
            C224 32 246 48 252 72
            C258 92 284 96 306 88
            C328 80 342 98 338 126
          "
        />

        {/* BOTANICAL VINES */}

        <path
          d="
            M148 54
            C122 54 104 74 96 98
          "
          opacity=".8"
        />

        <path
          d="
            M212 54
            C238 54 256 74 264 98
          "
          opacity=".8"
        />

        <ellipse
          cx="94"
          cy="105"
          rx="4.5"
          ry="7"
          fill="#486b3c"
          fillOpacity=".35"
        />

        <ellipse
          cx="266"
          cy="105"
          rx="4.5"
          ry="7"
          fill="#486b3c"
          fillOpacity=".35"
        />

        {/* SIDE GARLANDS */}

        <path
          d="
            M22 126
            C16 188 26 250 20 315
            C16 355 24 395 34 422
          "
        />

        <path
          d="
            M338 126
            C344 188 334 250 340 315
            C344 355 336 395 326 422
          "
        />

        <path
          d="
            M21 168
            C32 162 38 154 34 148

            M22 222
            C34 216 40 208 35 202

            M21 278
            C33 272 39 264 34 258

            M21 338
            C33 332 38 324 33 318
          "
        />

        <path
          d="
            M339 168
            C328 162 322 154 326 148

            M338 222
            C326 216 320 208 325 202

            M339 278
            C327 272 321 264 326 258

            M339 338
            C327 332 322 324 327 318
          "
        />

        {/* BOTTOM ACANTHUS */}

        <path
          d="
            M34 422
            C46 446 78 446 98 430
            C118 414 144 424 162 446
            C170 456 176 468 180 484
          "
        />

        <path
          d="
            M326 422
            C314 446 282 446 262 430
            C242 414 216 424 198 446
            C190 456 184 468 180 484
          "
        />

        <path
          d="
            M84 442
            C108 466 144 464 168 450
          "
          opacity=".85"
        />

        <path
          d="
            M276 442
            C252 466 216 464 192 450
          "
          opacity=".85"
        />

        <circle
          cx="180"
          cy="488"
          r="2.5"
          fill="#6f965e"
        />
      </g>

      {/* CENTRAL CARTOUCHE */}

      {detailedCenter && (
        <g
          fill="none"
          stroke="url(#frameGold)"
          strokeLinecap="round"
        >
          <path
            d="
              M180 134
              C162 134 150 144 142 156
              C130 156 122 168 124 184
              C118 206 118 238 124 260
              C120 278 130 294 148 296
              C158 306 170 312 180 318
              C190 312 202 306 212 296
              C230 294 240 278 236 260
              C242 238 242 206 236 184
              C238 168 230 156 218 156
              C210 144 198 134 180 134 Z
            "
            strokeWidth="1.25"
          />

          <path
            d="
              M180 143
              C165 143 155 151 148 162
              C138 162 131 172 133 186
              C128 206 128 236 133 256
              C130 272 138 285 153 287
              C162 296 171 301 180 306
              C189 301 198 296 207 287
              C222 285 230 272 227 256
              C232 236 232 206 227 186
              C229 172 222 162 212 162
              C205 151 195 143 180 143 Z
            "
            strokeWidth=".7"
            opacity=".7"
          />

          <path
            d="M180 122 L183 130 L180 134 L177 130 Z"
            fill="#6e925c"
          />
        </g>
      )}
    </svg>
  );
}

/* ─────────────────────────────────────────────
   ARCHITECTURAL CREST
───────────────────────────────────────────── */

export function ArchitecturalCrest() {
  return (
    <svg
      className="arch-crest"
      viewBox="0 0 300 70"
      aria-hidden="true"
    >
      <path
        d="
          M20 55
          C55 55 78 32 104 22
          C130 12 145 9 150 9
          C155 9 170 12 196 22
          C222 32 245 55 280 55
        "
        fill="none"
        stroke="#718e63"
        strokeWidth="1"
      />

      <path
        d="
          M47 51
          C73 41 93 25 117 18
          C132 13 143 12 150 12
          C157 12 168 13 183 18
          C207 25 227 41 253 51
        "
        fill="none"
        stroke="#9caf8f"
        strokeWidth=".65"
        opacity=".7"
      />

      <path
        d="
          M150 12
          L156 21
          L150 30
          L144 21 Z
        "
        fill="none"
        stroke="#b4c7a8"
        strokeWidth="1"
      />

      <circle
        cx="150"
        cy="21"
        r="1.8"
        fill="#b4c7a8"
      />

      <path
        d="
          M107 23
          C101 17 96 17 91 22
          C96 24 101 27 107 23

          M193 23
          C199 17 204 17 209 22
          C204 24 199 27 193 23
        "
        fill="none"
        stroke="#6f8d60"
        strokeWidth=".8"
      />
    </svg>
  );
}

/* ─────────────────────────────────────────────
   WAX SEAL
───────────────────────────────────────────── */

const OUTER_WAX_PATH = (() => {
  let path = "";

  for (let i = 0; i <= 140; i++) {
    const angle =
      (i / 140) * 2 * Math.PI;

    const radius =
      43 +
      2.3 * Math.sin(2 * angle + 0.5) +
      1.8 * Math.sin(3 * angle + 1.9) +
      1.3 * Math.sin(5 * angle + 0.9) +
      0.7 * Math.sin(7 * angle + 2.4);

    path += `${
      i ? "L" : "M"
    }${(
      50 +
      radius * Math.cos(angle)
    ).toFixed(2)} ${(
      50 +
      radius * Math.sin(angle)
    ).toFixed(2)}`;
  }

  return `${path}Z`;
})();

const INNER_LIP_PATH = (() => {
  let path = "";

  for (let i = 0; i <= 120; i++) {
    const angle =
      (i / 120) * 2 * Math.PI;

    const radius =
      34.5 +
      0.9 * Math.sin(3 * angle + 1.4) +
      0.6 * Math.sin(5 * angle + 0.4);

    path += `${
      i ? "L" : "M"
    }${(
      50 +
      radius * Math.cos(angle)
    ).toFixed(2)} ${(
      50 +
      radius * Math.sin(angle)
    ).toFixed(2)}`;
  }

  return `${path}Z`;
})();

export function WaxSeal() {
  const beads = useMemo(
    () =>
      Array.from(
        { length: 36 },
        (_, index) => {
          const angle =
            (index / 36) *
            2 *
            Math.PI;

          return {
            cx: (
              50 +
              27.2 *
                Math.cos(angle)
            ).toFixed(2),

            cy: (
              50 +
              27.2 *
                Math.sin(angle)
            ).toFixed(2),
          };
        }
      ),
    []
  );

  return (
    <svg
      className="wax-svg"
      viewBox="0 0 100 100"
      overflow="visible"
      aria-hidden="true"
    >
      <defs>
        <radialGradient
          id="wxPool"
          gradientUnits="userSpaceOnUse"
          cx="35"
          cy="28"
          r="76"
        >
          <stop
            offset="0%"
            stopColor="#587c4a"
          />
          <stop
            offset="38%"
            stopColor="#2d5420"
          />
          <stop
            offset="76%"
            stopColor="#17310f"
          />
          <stop
            offset="100%"
            stopColor="#091606"
          />
        </radialGradient>

        <radialGradient
          id="wxRim"
          gradientUnits="userSpaceOnUse"
          cx="65"
          cy="70"
          r="68"
        >
          <stop
            offset="0%"
            stopColor="#0b1907"
          />
          <stop
            offset="55%"
            stopColor="#345d27"
          />
          <stop
            offset="100%"
            stopColor="#70945e"
          />
        </radialGradient>

        <radialGradient
          id="wxWell"
          gradientUnits="userSpaceOnUse"
          cx="42"
          cy="36"
          r="46"
        >
          <stop
            offset="0%"
            stopColor="#355d28"
          />
          <stop
            offset="72%"
            stopColor="#17310f"
          />
          <stop
            offset="100%"
            stopColor="#0c1c08"
          />
        </radialGradient>

        <filter
          id="wxSculpt"
          x="-12%"
          y="-12%"
          width="124%"
          height="124%"
        >
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.045"
            numOctaves="2"
            seed="9"
            result="noise"
          />

          <feDisplacementMap
            in="SourceGraphic"
            in2="noise"
            scale="2.1"
            result="displaced"
          />

          <feGaussianBlur
            in="displaced"
            stdDeviation="0.85"
            result="blur"
          />

          <feSpecularLighting
            in="blur"
            surfaceScale="4.5"
            specularConstant=".75"
            specularExponent="28"
            lightingColor="#d6e6ce"
            result="spec"
          >
            <fePointLight
              x="20"
              y="12"
              z="55"
            />
          </feSpecularLighting>

          <feComposite
            in="spec"
            in2="displaced"
            operator="in"
            result="specClip"
          />

          <feComposite
            in="displaced"
            in2="specClip"
            operator="arithmetic"
            k1="0"
            k2="1"
            k3=".95"
            k4="0"
          />
        </filter>

        <filter
          id="wxStampRelief"
          x="-10%"
          y="-10%"
          width="120%"
          height="120%"
        >
          <feGaussianBlur
            in="SourceAlpha"
            stdDeviation=".6"
            result="blur"
          />

          <feSpecularLighting
            in="blur"
            surfaceScale="2.6"
            specularConstant=".7"
            specularExponent="20"
            lightingColor="#bad0b0"
            result="light"
          >
            <fePointLight
              x="18"
              y="12"
              z="40"
            />
          </feSpecularLighting>

          <feComposite
            in="light"
            in2="SourceAlpha"
            operator="in"
            result="lit"
          />

          <feMerge>
            <feMergeNode in="SourceGraphic" />
            <feMergeNode in="lit" />
          </feMerge>
        </filter>
      </defs>

      <path
        d={OUTER_WAX_PATH}
        fill="url(#wxPool)"
        stroke="#091606"
        strokeWidth=".9"
        filter="url(#wxSculpt)"
      />

      <path
        d={INNER_LIP_PATH}
        fill="none"
        stroke="url(#wxRim)"
        strokeWidth="3.6"
        opacity=".9"
        filter="url(#wxSculpt)"
      />

      <circle
        cx="50"
        cy="50"
        r="30.5"
        fill="url(#wxWell)"
        stroke="#0a1806"
        strokeWidth="1.2"
      />

      <g filter="url(#wxStampRelief)">
        <circle
          cx="50"
          cy="50"
          r="29.5"
          fill="none"
          stroke="#0a1806"
          strokeWidth="1.8"
        />

        <circle
          cx="50"
          cy="50"
          r="24.2"
          fill="none"
          stroke="#0a1806"
          strokeWidth=".9"
          opacity=".8"
        />

        {beads.map((bead, index) => (
          <circle
            key={index}
            cx={bead.cx}
            cy={bead.cy}
            r=".85"
            fill="#0a1806"
          />
        ))}
      </g>

      <path
        d="
          M27 34
          C33 23 46 19 58 21
        "
        fill="none"
        stroke="#e5f1de"
        strokeWidth="2.1"
        strokeLinecap="round"
        opacity=".2"
      />
    </svg>
  );
}

/* ─────────────────────────────────────────────
   STATIONERY
───────────────────────────────────────────── */

export function StationerySheet({
  children,
  className = "",
  variant = "",
}) {
  return (
    <div
      className={[
        "sheet",
        variant ? `sheet-${variant}` : "",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div className="sheet-inner">
        <span
          className="corner-ornament tl"
          aria-hidden="true"
        />
        <span
          className="corner-ornament tr"
          aria-hidden="true"
        />
        <span
          className="corner-ornament bl"
          aria-hidden="true"
        />
        <span
          className="corner-ornament br"
          aria-hidden="true"
        />

        {children}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   FLEURON
───────────────────────────────────────────── */

export function Fleuron({
  compact = false,
}) {
  return (
    <svg
      className={`fleuron ${
        compact ? "compact" : ""
      }`}
      viewBox="0 0 220 22"
      aria-hidden="true"
    >
      <line
        x1="12"
        y1="11"
        x2="88"
        y2="11"
        stroke="#5c7c50"
        strokeWidth="1"
      />

      <circle
        cx="88"
        cy="11"
        r="1.3"
        fill="#819b72"
      />

      <path
        d="
          M110 3
          L117 11
          L110 19
          L103 11 Z
        "
        fill="none"
        stroke="#9eae91"
        strokeWidth="1"
      />

      <circle
        cx="110"
        cy="11"
        r="1.8"
        fill="#b4c7a8"
      />

      <circle
        cx="132"
        cy="11"
        r="1.3"
        fill="#819b72"
      />

      <line
        x1="132"
        y1="11"
        x2="208"
        y2="11"
        stroke="#5c7c50"
        strokeWidth="1"
      />
    </svg>
  );
}

/* ─────────────────────────────────────────────
   WEDDING RINGS
───────────────────────────────────────────── */

export function Rings() {
  return (
    <svg
      className="rings"
      viewBox="0 0 200 115"
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id="ringMetal"
          x1="0"
          y1="0"
          x2="1"
          y2="1"
        >
          <stop
            offset="0%"
            stopColor="#728b63"
          />
          <stop
            offset="45%"
            stopColor="#b9c9af"
          />
          <stop
            offset="100%"
            stopColor="#607951"
          />
        </linearGradient>
      </defs>

      <g
        fill="none"
        stroke="url(#ringMetal)"
        strokeWidth="1.35"
      >
        <ellipse
          cx="82"
          cy="68"
          rx="34"
          ry="38"
          transform="rotate(-22 82 68)"
        />

        <ellipse
          cx="82"
          cy="68"
          rx="26"
          ry="30"
          transform="rotate(-22 82 68)"
          opacity=".5"
        />

        <ellipse
          cx="122"
          cy="74"
          rx="32"
          ry="36"
          transform="rotate(18 122 74)"
        />

        <ellipse
          cx="122"
          cy="74"
          rx="24"
          ry="28"
          transform="rotate(18 122 74)"
          opacity=".5"
        />

        <path
          d="
            M66 23
            L77 13
            L92 15
            L100 25
            L84 39 Z
          "
          stroke="#a8ba9c"
        />

        <path
          d="
            M66 23 L100 25
            M77 13 L84 39
            M92 15 L84 39
          "
          strokeWidth="1"
          opacity=".6"
        />
      </g>
    </svg>
  );
}