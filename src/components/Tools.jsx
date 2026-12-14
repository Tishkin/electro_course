import { useState } from 'react'
import { fHz, fR, fTime, nextE24, nf, num, pos, smdCode } from '../lib/format.js'

const Field = ({ label, value, onChange, ...rest }) => (
  <label>
    {label}
    <input type="number" step="any" value={value} onChange={(e) => onChange(e.target.value)} {...rest} />
  </label>
)

const Select = ({ label, value, onChange, options }) => (
  <label>
    {label}
    <select value={value} onChange={(e) => onChange(+e.target.value)}>
      {options.map((o, i) => <option key={o[0]} value={i}>{o[0]}</option>)}
    </select>
  </label>
)

/* ---------- Закон Ома ---------- */
function OhmTool() {
  const [find, setFind] = useState('I')
  const [v, setV] = useState({ U: '9', I: '9', R: '1000' })
  const set = (k) => (x) => setV((s) => ({ ...s, [k]: x }))

  let U = num(v.U), I = num(v.I) / 1000, R = num(v.R)
  let result = null
  if (find === 'I' && pos(U, R)) { I = U / R; result = `I = ${nf(I * 1000)} мА` }
  if (find === 'U' && pos(I, R)) { U = I * R; result = `U = ${nf(U)} В` }
  if (find === 'R' && pos(U, I)) { R = U / I; result = `R = ${fR(R)}` }
  const P = U * I
  const rated = P * 2 <= 0.125 ? '0,125' : P * 2 <= 0.25 ? '0,25' : P * 2 <= 0.5 ? '0,5' : P * 2 <= 1 ? '1' : nf(Math.ceil(P * 2))
  const shown = { U: find === 'U' && result ? +U.toFixed(3) : v.U, I: find === 'I' && result ? +(I * 1000).toFixed(3) : v.I, R: find === 'R' && result ? +R.toFixed(2) : v.R }

  return (
    <div className="tool">
      <h3>Закон Ома</h3>
      <label>
        Что найти
        <select value={find} onChange={(e) => setFind(e.target.value)}>
          <option value="I">Ток I</option>
          <option value="U">Напряжение U</option>
          <option value="R">Сопротивление R</option>
        </select>
      </label>
      <div className="row">
        <Field label="U, В" value={shown.U} onChange={set('U')} disabled={find === 'U'} />
        <Field label="I, мА" value={shown.I} onChange={set('I')} disabled={find === 'I'} />
        <Field label="R, Ом" value={shown.R} onChange={set('R')} disabled={find === 'R'} />
      </div>
      <div className="out">
        {result ?? <small>Введите два значения</small>}
        {result && <small>Мощность P = U·I = {P >= 1 ? nf(P) + ' Вт' : nf(P * 1000) + ' мВт'}; берите резистор от {rated} Вт</small>}
      </div>
    </div>
  )
}

/* ---------- Цветовая маркировка ---------- */
const COLORS = [['чёрный', '#111111'], ['коричневый', '#7b3f1d'], ['красный', '#d42a1f'], ['оранжевый', '#f07c12'], ['жёлтый', '#f2d21b'], ['зелёный', '#1f9a4a'], ['синий', '#1d5fd1'], ['фиолетовый', '#7b3fc4'], ['серый', '#8a8a8a'], ['белый', '#f4f4f4']]
const MULT = COLORS.slice(0, 8).map((c, i) => [`${c[0]} ×${fR(10 ** i)}`, c[1], 10 ** i]).concat([['золотой ×0,1', '#c9a227', 0.1], ['серебряный ×0,01', '#b9bcc4', 0.01]])
const TOL = [['золотой ±5%', '#c9a227', 5], ['серебряный ±10%', '#b9bcc4', 10], ['коричневый ±1%', '#7b3f1d', 1], ['красный ±2%', '#d42a1f', 2], ['зелёный ±0,5%', '#1f9a4a', 0.5]]

function ColorCodeTool() {
  const [b1, setB1] = useState(0) // индекс в COLORS.slice(1): первая цифра не бывает нулём
  const [b2, setB2] = useState(0)
  const [m, setM] = useState(2)
  const [t, setT] = useState(0)
  const d1 = b1 + 1
  const bands = [[72, 11, COLORS[d1][1]], [93, 11, COLORS[b2][1]], [114, 11, MULT[m][1]], [158, 9, TOL[t][1]]]
  return (
    <div className="tool">
      <h3>Цветовая маркировка резистора</h3>
      <svg viewBox="0 0 240 60" style={{ width: '100%', maxWidth: 320, height: 'auto' }} aria-hidden="true">
        <line x1="0" y1="30" x2="240" y2="30" stroke="#9aa3a6" strokeWidth="5" />
        <rect x="50" y="12" width="140" height="36" rx="16" fill="#e3c59a" />
        {bands.map(([x, w, c]) => <rect key={x} x={x} y="12" width={w} height="36" fill={c} />)}
      </svg>
      <div className="row">
        <Select label="1-я полоса" value={b1} onChange={setB1} options={COLORS.slice(1)} />
        <Select label="2-я полоса" value={b2} onChange={setB2} options={COLORS} />
        <Select label="Множитель" value={m} onChange={setM} options={MULT} />
        <Select label="Допуск" value={t} onChange={setT} options={TOL} />
      </div>
      <div className="out">{fR((d1 * 10 + b2) * MULT[m][2])}<small>допуск ±{nf(TOL[t][2])}%</small></div>
    </div>
  )
}

/* ---------- Резистор для светодиода ---------- */
const LED = [['красный ≈ 2,0 В', 2], ['жёлтый / оранжевый ≈ 2,1 В', 2.1], ['зелёный классический ≈ 2,2 В', 2.2], ['белый / синий / яркий зелёный ≈ 3,0 В', 3], ['инфракрасный ≈ 1,3 В', 1.3]]

function LedTool() {
  const [V, setV] = useState('5')
  const [I, setI] = useState('10')
  const [c, setC] = useState(0)
  const uf = LED[c][1], v = num(V), i = num(I)
  let out = <small>Питание должно быть выше прямого напряжения светодиода ({nf(uf)} В)</small>
  if (pos(v, i) && v > uf) {
    const r = (v - uf) / (i / 1000), e = nextE24(r)
    out = <>{fR(e)}<small>расчёт {fR(r)} → ближайший больший из ряда E24; ток будет {nf(((v - uf) / e) * 1000)} мА, на резисторе {nf((i / 1000) ** 2 * e * 1000)} мВт</small></>
  }
  return (
    <div className="tool">
      <h3>Резистор для светодиода</h3>
      <div className="row">
        <Field label="Питание, В" value={V} onChange={setV} />
        <Field label="Ток, мА" value={I} onChange={setI} />
      </div>
      <Select label="Цвет светодиода" value={c} onChange={setC} options={LED} />
      <div className="out">{out}</div>
    </div>
  )
}

/* ---------- Делитель ---------- */
function DividerTool() {
  const [V, setV] = useState('12')
  const [r1, setR1] = useState('10')
  const [r2, setR2] = useState('10')
  const v = num(V), a = num(r1), b = num(r2)
  return (
    <div className="tool">
      <h3>Делитель напряжения</h3>
      <div className="row">
        <Field label="Uвх, В" value={V} onChange={setV} />
        <Field label="R1, кОм" value={r1} onChange={setR1} />
        <Field label="R2, кОм" value={r2} onChange={setR2} />
      </div>
      <div className="out">
        {pos(v, a, b) ? <>{nf((v * b) / (a + b))} В<small>ток через делитель {nf(v / (a + b))} мА; без нагрузки на выходе</small></> : <small>Введите три значения</small>}
      </div>
    </div>
  )
}

/* ---------- NE555 ---------- */
function TimerTool() {
  const [a, setA] = useState('1')
  const [b, setB] = useState('10')
  const [c, setC] = useState('10')
  const r1 = num(a) * 1e3, r2 = num(b) * 1e3, cap = num(c) * 1e-6
  let out = <small>Введите три значения</small>
  if (pos(r1, r2, cap)) {
    const f = 1.44 / ((r1 + 2 * r2) * cap)
    out = <>{fHz(f)}<small>импульс {fTime(0.693 * (r1 + r2) * cap)}, пауза {fTime(0.693 * r2 * cap)}, заполнение {nf(((r1 + r2) / (r1 + 2 * r2)) * 100, 0)}%</small></>
  }
  return (
    <div className="tool">
      <h3>Генератор на NE555</h3>
      <div className="row">
        <Field label="R1, кОм" value={a} onChange={setA} />
        <Field label="R2, кОм" value={b} onChange={setB} />
        <Field label="C, мкФ" value={c} onChange={setC} />
      </div>
      <div className="out">{out}</div>
    </div>
  )
}

/* ---------- SMD-код ---------- */
function SmdTool() {
  const [code, setCode] = useState('472')
  const v = smdCode(code)
  return (
    <div className="tool">
      <h3>Код SMD-резистора</h3>
      <p>Три или четыре цифры с корпуса, либо код с R: 103, 4702, 4R7.</p>
      <label>
        Код
        <input type="text" value={code} onChange={(e) => setCode(e.target.value)} autoComplete="off" />
      </label>
      <div className="out">{v != null && Number.isFinite(v) ? fR(v) : <small>Не похоже на стандартный код</small>}</div>
    </div>
  )
}

export default function Tools() {
  return (
    <section className="band" id="tools">
      <div className="wrap">
        <h2>Калькуляторы</h2>
        <p className="lead">Проверяйте ими свои ответы в тестах и расчёты для практики.</p>
        <div className="tg">
          <OhmTool />
          <ColorCodeTool />
          <LedTool />
          <DividerTool />
          <TimerTool />
          <SmdTool />
        </div>
      </div>
    </section>
  )
}
