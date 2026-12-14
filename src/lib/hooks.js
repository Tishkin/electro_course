import { useCallback, useEffect, useState } from 'react'

const KEY = 'elcourse.v1'

function load() {
  try {
    const s = JSON.parse(localStorage.getItem(KEY) || 'null')
    if (s && s.best) return { best: s.best, seen: s.seen || {} }
  } catch {
    /* хранилище недоступно — начинаем с нуля */
  }
  return { best: {}, seen: {} }
}

/** Прогресс: лучший результат теста по каждому модулю и отметка «открывал». */
export function useProgress() {
  const [st, setSt] = useState(load)

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(st))
    } catch {
      /* приватный режим и т.п. — работаем без сохранения */
    }
  }, [st])

  const setScore = useCallback(
    (id, score) => setSt((s) => ({ ...s, best: { ...s.best, [id]: Math.max(s.best[id] || 0, score) } })),
    [],
  )
  const markSeen = useCallback(
    (id) => setSt((s) => (s.seen[id] ? s : { ...s, seen: { ...s.seen, [id]: true } })),
    [],
  )
  const passed = useCallback((id) => (st.best[id] || 0) >= 80, [st])

  return { best: st.best, seen: st.seen, setScore, markSeen, passed }
}

/** Текущий #hash без решётки; обновляется при навигации. */
export function useHash() {
  const [hash, setHash] = useState(() => location.hash.slice(1))
  useEffect(() => {
    const on = () => setHash(location.hash.slice(1))
    addEventListener('hashchange', on)
    return () => removeEventListener('hashchange', on)
  }, [])
  return hash
}
