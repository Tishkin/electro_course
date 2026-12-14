// Иллюстрация первого экрана: печатная плата с NE555, резистором, конденсатором,
// светодиодом и паяльником, который пропаивает разъём.
const txt = { fill: '#f3f7f5', fontSize: 13, fontFamily: 'Inter,sans-serif' }
const holes = [[48, 58], [432, 58], [48, 322], [432, 322]]
const pinsY = [155, 173, 191, 209]

export default function BoardArt() {
  return (
    <svg viewBox="0 0 520 380" role="img" aria-label="Печатная плата с микросхемой NE555, резистором, конденсатором, светодиодом и паяльником">
      <defs>
        <linearGradient id="gb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#1c8a63" /><stop offset="1" stopColor="#0e6247" /></linearGradient>
        <linearGradient id="gs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#9ea7ab" /></linearGradient>
        <linearGradient id="gst" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e9eef0" /><stop offset="1" stopColor="#7d878c" /></linearGradient>
        <radialGradient id="gl"><stop offset="0" stopColor="#ff4b3a" stopOpacity=".75" /><stop offset="1" stopColor="#ff4b3a" stopOpacity="0" /></radialGradient>
        <radialGradient id="gled" cx=".35" cy=".35"><stop offset="0" stopColor="#ffd2c9" /><stop offset=".35" stopColor="#ff3b2a" /><stop offset="1" stopColor="#9c130b" /></radialGradient>
      </defs>

      {/* плата */}
      <rect x="32" y="44" width="440" height="320" rx="18" fill="#000" opacity=".28" />
      <rect x="20" y="30" width="440" height="320" rx="18" fill="url(#gb)" />
      <rect x="20" y="30" width="440" height="320" rx="18" fill="none" stroke="#2fae80" strokeOpacity=".5" strokeWidth="2" />

      {/* дорожки */}
      <g fill="none" stroke="#e6a25e" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" opacity=".9">
        <path d="M190 90 H230 L250 110 V160 H275" />
        <path d="M90 90 V140 L110 160 H195" />
        <path d="M195 178 H130 L100 208 V224" />
        <path d="M195 214 H160 L140 234 V300 H330 L360 270 H400" />
        <path d="M318 160 H340 L370 130 V110" />
        <path d="M318 196 H350 L380 226 V260 H400" />
        <path d="M318 214 H340 L360 234 V320 H400" />
        <path d="M100 276 V316 H130" />
      </g>

      {/* крепёжные отверстия */}
      {holes.map(([x, y]) => (
        <g key={x + '-' + y}><circle cx={x} cy={y} r="12" fill="#e6a25e" /><circle cx={x} cy={y} r="6" fill="#0d4a36" /></g>
      ))}

      {/* площадки */}
      <g fill="#e6a25e">
        <circle cx="90" cy="90" r="10" /><circle cx="190" cy="90" r="10" /><circle cx="355" cy="110" r="9" /><circle cx="385" cy="110" r="9" />
        <circle cx="400" cy="260" r="10" /><circle cx="400" cy="290" r="10" /><circle cx="400" cy="320" r="10" />
      </g>
      <g fill="url(#gs)"><circle cx="90" cy="90" r="7" /><circle cx="190" cy="90" r="7" /><circle cx="400" cy="290" r="7" /><circle cx="400" cy="320" r="7" /></g>

      {/* R1 */}
      <line x1="90" y1="90" x2="190" y2="90" stroke="#b9c1c4" strokeWidth="3" />
      <rect x="112" y="78" width="56" height="24" rx="11" fill="#e3c59a" />
      <rect x="112" y="90" width="56" height="12" rx="6" fill="#000" opacity=".12" />
      <rect x="122" y="78" width="6" height="24" fill="#7b3f1d" /><rect x="132" y="78" width="6" height="24" fill="#111" />
      <rect x="142" y="78" width="6" height="24" fill="#d42a1f" /><rect x="155" y="78" width="5" height="24" fill="#c9a227" />
      <text x="140" y="70" textAnchor="middle" {...txt}>R1</text>

      {/* D1 */}
      <circle cx="370" cy="95" r="46" fill="url(#gl)" />
      <circle cx="370" cy="95" r="17" fill="url(#gled)" />
      <text x="370" y="140" textAnchor="middle" {...txt}>D1</text>

      {/* C1 */}
      <g fill="#e6a25e"><circle cx="100" cy="224" r="9" /><circle cx="100" cy="276" r="9" /></g>
      <circle cx="105" cy="256" r="30" fill="#000" opacity=".25" />
      <circle cx="100" cy="250" r="30" fill="#1e3d66" />
      <path d="M100 220 A30 30 0 0 1 130 250 L118 250 A18 18 0 0 0 100 232 Z" fill="#9db6d6" />
      <path d="M90 240 L110 260 M110 240 L90 260" stroke="#0f2340" strokeWidth="3" />
      <text x="148" y="262" {...txt}>C1</text>

      {/* U1 — SOIC-8 */}
      <g fill="#e6a25e">
        {pinsY.map((y) => <rect key={'l' + y} x="186" y={y} width="20" height="10" rx="2" />)}
        {pinsY.map((y) => <rect key={'r' + y} x="304" y={y} width="20" height="10" rx="2" />)}
      </g>
      <g fill="url(#gs)">
        {pinsY.map((y) => <rect key={'l' + y} x="192" y={y + 2} width="14" height="6" />)}
        {pinsY.map((y) => <rect key={'r' + y} x="304" y={y + 2} width="14" height="6" />)}
      </g>
      <rect x="208" y="153" width="102" height="80" rx="4" fill="#000" opacity=".3" />
      <rect x="204" y="148" width="102" height="80" rx="4" fill="#1d2221" />
      <rect x="204" y="148" width="102" height="8" rx="3" fill="#3a4241" />
      <circle cx="218" cy="166" r="4" fill="#4b5352" />
      <text x="255" y="196" fill="#d7dcdc" fontSize="16" fontWeight="700" textAnchor="middle" fontFamily="Manrope,Inter,sans-serif">NE555</text>
      <rect x="198" y="142" width="114" height="92" rx="6" fill="none" stroke="#f3f7f5" strokeOpacity=".7" strokeWidth="1.5" />
      <text x="255" y="252" textAnchor="middle" {...txt}>U1</text>
      <text x="428" y="294" {...txt}>J1</text>

      {/* капля припоя, дымок и паяльник */}
      <ellipse cx="400" cy="261" rx="11" ry="8" fill="url(#gs)" />
      <g fill="none" stroke="#ffffff" strokeOpacity=".45" strokeWidth="3" strokeLinecap="round">
        <path d="M392 246 C380 230 400 220 388 200" />
        <path d="M406 244 C418 226 404 214 414 196" />
      </g>
      <g transform="translate(404 256) rotate(-42)">
        <path d="M0 0 L34 -6 L34 6 Z" fill="url(#gst)" />
        <rect x="34" y="-7" width="62" height="14" fill="url(#gst)" />
        <rect x="96" y="-10" width="16" height="20" rx="2" fill="#3b4140" />
        <rect x="112" y="-15" width="130" height="30" rx="13" fill="#232827" />
        <rect x="112" y="-15" width="130" height="10" rx="5" fill="#3d4443" />
        <g stroke="#111" strokeWidth="3">
          <line x1="130" y1="-12" x2="130" y2="12" /><line x1="142" y1="-12" x2="142" y2="12" /><line x1="154" y1="-12" x2="154" y2="12" />
        </g>
      </g>
    </svg>
  )
}
