import { useRef, useState } from 'react'

/**
 * Тест с одиночным выбором. После проверки под каждым вопросом
 * показывается объяснение, верный вариант подсвечивается.
 * Сбросить тест извне можно сменой key у компонента.
 */
export default function Quiz({ questions, name, onResult, passText, failText }) {
  const [answers, setAnswers] = useState({})
  const [score, setScore] = useState(null)
  const resRef = useRef(null)
  const checked = score !== null

  const check = (e) => {
    e.preventDefault()
    const ok = questions.filter((q, i) => answers[i] === q.a).length
    const s = Math.round((ok / questions.length) * 100)
    setScore(s)
    onResult?.(s)
    requestAnimationFrame(() => resRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' }))
  }

  const reset = () => {
    setAnswers({})
    setScore(null)
  }

  return (
    <form onSubmit={check}>
      {questions.map((q, i) => {
        const right = answers[i] === q.a
        return (
          <fieldset key={i} className={'q' + (checked ? (right ? ' right' : ' wrong') : '')}>
            <legend>{i + 1}. {q.q}</legend>
            {q.o.map((o, j) => (
              <label key={j} className={checked && j === q.a ? 'isa' : undefined}>
                <input type="radio" name={`${name}-${i}`} checked={answers[i] === j} onChange={() => setAnswers((a) => ({ ...a, [i]: j }))} />
                <span>{o}</span>
              </label>
            ))}
            {checked && (
              <p className="ex">
                <b>{right ? 'Верно.' : answers[i] == null ? 'Нет ответа.' : 'Неверно.'}</b> {q.e}
              </p>
            )}
          </fieldset>
        )
      })}
      <button className="go" type="submit">Проверить</button>
      <button className="go alt" type="button" onClick={reset}>Пройти заново</button>
      {checked && (
        <div className="res" ref={resRef} aria-live="polite">
          <b style={{ color: score >= 80 ? 'var(--ok)' : 'var(--bad)' }}>{score}%</b>
          {score >= 80 ? passText : failText}
        </div>
      )}
    </form>
  )
}
