export const nf = (v, d = 2) => Number(v).toLocaleString('ru-RU', { maximumFractionDigits: d })

export const fR = (o) => (o >= 1e6 ? nf(o / 1e6) + ' МОм' : o >= 1e3 ? nf(o / 1e3) + ' кОм' : nf(o) + ' Ом')

export const fHz = (f) => (f >= 1e3 ? nf(f / 1e3) + ' кГц' : nf(f) + ' Гц')

export const fTime = (s) => (s >= 1 ? nf(s) + ' с' : s >= 1e-3 ? nf(s * 1e3) + ' мс' : nf(s * 1e6) + ' мкс')

const E24 = [1, 1.1, 1.2, 1.3, 1.5, 1.6, 1.8, 2, 2.2, 2.4, 2.7, 3, 3.3, 3.6, 3.9, 4.3, 4.7, 5.1, 5.6, 6.2, 6.8, 7.5, 8.2, 9.1]

/** Ближайший номинал ряда E24, не меньше v */
export const nextE24 = (v) => {
  const d = 10 ** Math.floor(Math.log10(v))
  const m = E24.find((x) => x * d >= v - 1e-9)
  return m ? m * d : 10 * d
}

/** Число из поля ввода; понимает запятую как десятичный разделитель */
export const num = (s) => parseFloat(String(s).replace(',', '.'))

export const pos = (...a) => a.every((x) => Number.isFinite(x) && x > 0)

/** Расшифровка SMD-кода резистора: 103, 4702, 4R7 */
export const smdCode = (raw) => {
  const s = raw.trim().toUpperCase().replace(',', '.')
  if (/^\d*R\d*$/.test(s) && s !== 'R') return parseFloat(s.replace('R', '.'))
  if (/^\d{3}$/.test(s)) return +s.slice(0, 2) * 10 ** +s[2]
  if (/^\d{4}$/.test(s)) return +s.slice(0, 3) * 10 ** +s[3]
  return null
}

export const shuffle = (a) => a.map((x) => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map((p) => p[1])
