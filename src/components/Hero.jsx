import { MODULES } from '../data/modules.jsx'
import BoardArt from './BoardArt.jsx'

export default function Hero({ progress }) {
  const n = MODULES.filter((m) => progress.passed(m.id)).length
  const pct = Math.round((n / MODULES.length) * 100)
  const next = MODULES.find((m) => !progress.passed(m.id))

  return (
    <section className="band hero">
      <div className="wrap">
        <div>
          <h1>Электроника: от закона Ома до пайки микросхем</h1>
          <p>
            Восемь модулей с теорией, схемами и тестами. Идите по порядку: модуль засчитывается, когда тест сдан на
            80% и выше. В конце каждого — задание, которое делается руками на столе.
          </p>
          <div className="ptxt">
            <span>Пройдено {n} из {MODULES.length} модулей</span>
            <span>{pct}%</span>
          </div>
          <div className="bar"><i style={{ width: pct + '%' }} /></div>
          <div className="btns">
            {next ? (
              <a className="btn p" href={'#' + next.id}>
                {progress.seen[next.id] ? 'Продолжить: ' : 'Начать: '}модуль {MODULES.indexOf(next) + 1}
              </a>
            ) : (
              <a className="btn p" href="#exam">Все модули пройдены — к экзамену</a>
            )}
            <a className="btn g" href="#exam">Итоговый экзамен</a>
          </div>
        </div>
        <BoardArt />
      </div>
    </section>
  )
}
