// Строительные блоки уроков: формула, предупреждение, совет, таблица и схемы.
import { Fragment } from 'react'

export const F = ({ children, note }) => (
  <div className="f">
    {children}
    {note && <small>{note}</small>}
  </div>
)
export const Warn = ({ children }) => <p className="warn">{children}</p>
export const Tip = ({ children }) => <p className="tip">{children}</p>

/** Таблица, которая на узком экране складывается в карточки (подписи из шапки). */
export const Table = ({ head, rows }) => (
  <div className="scroll">
    <table className="stack">
      <thead><tr>{head.map((h) => <th key={h}>{h}</th>)}</tr></thead>
      <tbody>
        {rows.map((r, i) => (
          <tr key={i}>{r.map((c, j) => <td key={j} data-l={head[j]}>{c}</td>)}</tr>
        ))}
      </tbody>
    </table>
  </div>
)

const label = { fill: 'currentColor', fontSize: 15, fontFamily: 'Inter,sans-serif' }
const wire = { fill: 'none', stroke: 'currentColor', strokeWidth: 2.5 }

export const DividerSchematic = () => (
  <svg className="sch" viewBox="0 0 280 230" role="img" aria-label="Схема делителя напряжения">
    <g {...wire}>
      <path d="M30 20 H120 V40" />
      <rect x="108" y="40" width="24" height="54" />
      <path d="M120 94 V130" />
      <rect x="108" y="130" width="24" height="54" />
      <path d="M120 184 V200 M98 200 H142 M106 208 H134 M114 216 H126" />
      <path d="M120 112 H230" />
      <circle cx="30" cy="20" r="5" />
      <circle cx="234" cy="112" r="5" />
    </g>
    <circle cx="120" cy="112" r="5" fill="currentColor" />
    <text x="20" y="48" {...label}>Uвх</text>
    <text x="142" y="72" {...label}>R1</text>
    <text x="142" y="162" {...label}>R2</text>
    <text x="200" y="100" {...label}>Uвых</text>
  </svg>
)

export const LedSchematic = () => (
  <svg className="sch" viewBox="0 0 320 160" role="img" aria-label="Схема: источник 5 В, резистор и светодиод">
    <g {...wire}>
      <path d="M40 60 V20 H100" />
      <rect x="100" y="8" width="60" height="24" />
      <path d="M160 20 H200" />
      <path d="M200 2 V38 L236 20 Z" fill="currentColor" />
      <path d="M236 2 V38" />
      <path d="M236 20 H280 V140 H40 V80" />
      <path d="M24 60 H56 M32 72 H48" />
    </g>
    <g {...label} fontSize="14">
      <text x="62" y="56">+</text>
      <text x="4" y="112">5 В</text>
      <text x="116" y="52">R</text>
      <text x="202" y="62">LED</text>
      <text x="236" y="58">анод → катод</text>
    </g>
  </svg>
)

export const PinoutSchematic = () => (
  <svg className="sch" viewBox="0 0 300 200" role="img" aria-label="Нумерация выводов DIP-8, вид сверху">
    <g {...wire}>
      <rect x="95" y="20" width="110" height="160" rx="6" />
      <path d="M135 20 A15 15 0 0 0 165 20" />
    </g>
    <circle cx="112" cy="42" r="5" fill="currentColor" />
    {[0, 1, 2, 3].map((i) => (
      <g key={i}>
        <rect x="72" y={38 + i * 38} width="23" height="10" fill="currentColor" />
        <rect x="205" y={38 + i * 38} width="23" height="10" fill="currentColor" />
        <text x="54" y={49 + i * 38} {...label} fontSize="16" fontWeight="700">{i + 1}</text>
        <text x="236" y={49 + i * 38} {...label} fontSize="16" fontWeight="700">{8 - i}</text>
      </g>
    ))}
    <text x="150" y="110" textAnchor="middle" {...label} fontSize="13">вид сверху</text>
    <text x="150" y="128" textAnchor="middle" {...label} fontSize="13">против часовой</text>
  </svg>
)

function Joint({ cx, kind }) {
  const shapes = {
    good: <path d={`M${cx - 28} 104 Q${cx - 6} 102 ${cx - 4} 56 L${cx + 4} 56 Q${cx + 6} 102 ${cx + 28} 104 Z`} fill="url(#js)" />,
    cold: (
      <>
        <path d={`M${cx - 22} 104 C${cx - 28} 92 ${cx - 14} 86 ${cx - 17} 76 C${cx - 12} 64 ${cx + 12} 68 ${cx + 15} 78 C${cx + 26} 84 ${cx + 19} 96 ${cx + 24} 104 Z`} fill="#8f9598" />
        <g fill="#6d7376"><circle cx={cx - 9} cy="88" r="2" /><circle cx={cx + 10} cy="94" r="2" /><circle cx={cx + 7} cy="80" r="1.6" /></g>
      </>
    ),
    ball: <circle cx={cx} cy="76" r="22" fill="url(#js)" />,
    low: <path d={`M${cx - 12} 104 Q${cx - 4} 103 ${cx - 4} 94 L${cx + 4} 94 Q${cx + 4} 103 ${cx + 12} 104 Z`} fill="url(#js)" />,
  }
  return (
    <g>
      <rect x={cx - 55} y="110" width="110" height="18" fill="#0e6247" />
      <rect x={cx - 30} y="104" width="60" height="6" fill="#d98c45" />
      <rect x={cx - 3} y="22" width="6" height="106" fill="#8d979b" />
      {shapes[kind]}
    </g>
  )
}

export const JointsSchematic = () => (
  <svg className="sch wide" viewBox="0 0 480 160" role="img" aria-label="Профили паек: хорошая, холодная, шарик, мало припоя">
    <defs>
      <linearGradient id="js" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" /><stop offset="1" stopColor="#9aa3a7" /></linearGradient>
    </defs>
    {[['good', 60, 'хорошо'], ['cold', 180, 'холодная'], ['ball', 300, 'шарик'], ['low', 420, 'мало припоя']].map(([k, x, t]) => (
      <g key={k}>
        <Joint cx={x} kind={k} />
        <text x={x} y="150" textAnchor="middle" {...label} fontSize="14">{t}</text>
      </g>
    ))}
  </svg>
)

const PACKAGES = [
  ['DIP', 'шаг 2,54 мм, выводы в отверстия', 10],
  ['SOIC', 'шаг 1,27 мм, паяльник', 30],
  ['TSSOP / SSOP', 'шаг 0,65 мм, флюс и протяжка', 50],
  ['TQFP / LQFP', 'шаг 0,5 мм, протяжка, лупа', 62],
  ['QFN', 'площадки под корпусом, фен или паста', 80],
  ['BGA', 'шарики под корпусом, нужна ИК-станция или печь', 96],
]

/** Корпуса микросхем по сложности пайки. */
export const PackageBars = () => (
  <div className="pk">
    {PACKAGES.map(([n, d, w]) => (
      <Fragment key={n}>
        <span>{n}</span>
        <div><i style={{ width: w + '%' }} /></div>
        <small>{d}</small>
      </Fragment>
    ))}
  </div>
)
