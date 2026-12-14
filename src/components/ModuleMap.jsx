import { MODULES } from '../data/modules.jsx'

/** Статус модуля как контактная площадка: пустая → начатая → пропаянная. */
function Pad({ state }) {
  if (state === 'done')
    return (
      <svg viewBox="0 0 44 44" aria-hidden="true">
        <defs>
          <radialGradient id="padShine" cx=".35" cy=".3"><stop offset="0" stopColor="#fff" /><stop offset="1" stopColor="#8f999d" /></radialGradient>
        </defs>
        <circle cx="22" cy="22" r="20" fill="#e6a25e" />
        <circle cx="22" cy="22" r="15" fill="url(#padShine)" />
      </svg>
    )
  return (
    <svg viewBox="0 0 44 44" aria-hidden="true">
      <circle cx="22" cy="22" r="17" fill="none" stroke="#d9873f" strokeWidth="6" />
      {state === 'seen' && <circle cx="22" cy="22" r="5" fill="#d9873f" />}
    </svg>
  )
}

export default function ModuleMap({ progress }) {
  const { best, seen, passed } = progress
  return (
    <section className="band" id="map">
      <div className="wrap">
        <h2>Восемь модулей, около двух месяцев</h2>
        <p className="lead">
          Темп — 3–5 часов в неделю. Сначала теория и тест, затем практика на столе. Контактная площадка на карточке
          «пропаивается», когда тест сдан.
        </p>
        <div className="mods">
          {MODULES.map((m, i) => {
            const done = passed(m.id)
            const b = best[m.id]
            const status = done ? `Пройден · тест ${b}%` : b != null ? `Тест ${b}% — нужно 80%` : seen[m.id] ? 'Изучается' : 'Не начат'
            return (
              <a key={m.id} className={'mod' + (done ? ' done' : '')} href={'#' + m.id}>
                <Pad state={done ? 'done' : seen[m.id] ? 'seen' : ''} />
                <small>Модуль {i + 1} · {m.week}</small>
                <b>{m.title}</b>
                <span>{m.desc}</span>
                <em>{status}</em>
              </a>
            )
          })}
        </div>
      </div>
    </section>
  )
}
