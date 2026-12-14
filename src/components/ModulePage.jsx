import { useEffect } from 'react'
import { MODULES } from '../data/modules.jsx'
import Quiz from './Quiz.jsx'

const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

export default function ModulePage({ mod, progress }) {
  const i = MODULES.indexOf(mod)
  const prev = MODULES[i - 1]
  const next = MODULES[i + 1]
  const best = progress.best[mod.id]
  const { markSeen } = progress

  useEffect(() => markSeen(mod.id), [mod.id, markSeen])

  return (
    <main>
      <section className="band mh">
        <div className="wrap">
          <a className="back" href="#map">← Все модули</a>
          <p className="wk">Модуль {i + 1} · {mod.week}</p>
          <h1>{mod.title}</h1>
          <p>{mod.desc}</p>
          <div className="toc scroll">
            {mod.lessons.map((l, k) => <button key={k} onClick={() => go('l' + k)}>{l.title}</button>)}
            <button onClick={() => go('test')}>Тест</button>
            <button onClick={() => go('prac')}>Практика</button>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap lw">
          {mod.lessons.map((l, k) => (
            <article className="ls" id={'l' + k} key={k}>
              <h2>{l.title}</h2>
              {l.body}
            </article>
          ))}
        </div>
      </section>

      <section className="band qz">
        <div className="wrap lw">
          <h2 id="test">Тест модуля</h2>
          <p style={{ color: 'var(--mut)' }}>
            {mod.quiz.length} вопросов. Модуль засчитывается от 80%.
            {best != null && ` Ваш лучший результат: ${best}%.`} После проверки под каждым вопросом появится объяснение.
          </p>
          <Quiz
            questions={mod.quiz}
            name={mod.id}
            onResult={(s) => progress.setScore(mod.id, s)}
            passText="Модуль пройден. Переходите к практике, а затем к следующему модулю."
            failText="Пока ниже 80%. Перечитайте объяснения под вопросами и попробуйте снова."
          />
        </div>
      </section>

      <section className="band">
        <div className="wrap lw ls" style={{ border: 0 }}>
          <h2 id="prac">Практика на столе</h2>
          {mod.practice}
        </div>
      </section>

      <section className="band" style={{ paddingTop: 0 }}>
        <div className="wrap lw pn">
          {prev ? <a href={'#' + prev.id}><small>← Назад</small>{prev.title}</a> : <span />}
          {next ? (
            <a href={'#' + next.id} style={{ textAlign: 'right' }}><small>Дальше →</small>{next.title}</a>
          ) : (
            <a href="#exam" style={{ textAlign: 'right' }}><small>Дальше →</small>Итоговый экзамен</a>
          )}
        </div>
      </section>
    </main>
  )
}
