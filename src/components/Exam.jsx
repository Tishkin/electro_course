import { useState } from 'react'
import { MODULES } from '../data/modules.jsx'
import { shuffle } from '../lib/format.js'
import Quiz from './Quiz.jsx'

const SIZE = 15
const draw = () => shuffle(MODULES.flatMap((m) => m.quiz)).slice(0, SIZE)

export default function Exam({ progress }) {
  const [round, setRound] = useState(0)
  const [questions, setQuestions] = useState(draw)
  const best = progress.best.exam

  const again = () => {
    setQuestions(draw())
    setRound((r) => r + 1)
    scrollTo(0, 0)
  }

  return (
    <main>
      <section className="band mh">
        <div className="wrap">
          <a className="back" href="#map">← Все модули</a>
          <h1>Итоговый экзамен</h1>
          <p>
            {SIZE} случайных вопросов из всех модулей. Сдан — от 80%. Каждый новый вариант собирается заново.
            {best != null && ` Ваш лучший результат: ${best}%.`}
          </p>
        </div>
      </section>
      <section className="band qz">
        <div className="wrap lw">
          <Quiz
            key={round}
            questions={questions}
            name={'exam' + round}
            onResult={(s) => progress.setScore('exam', s)}
            passText="Экзамен сдан. Теория в порядке — дальше только практика и проекты."
            failText="Посмотрите, из каких модулей ошибки, и вернитесь к ним."
          />
          <p style={{ marginTop: 20 }}>
            <button className="go alt" onClick={again}>Новый вариант</button>
          </p>
        </div>
      </section>
    </main>
  )
}
