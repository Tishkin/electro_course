import { useEffect } from 'react'
import { MODULES } from './data/modules.jsx'
import { useHash, useProgress } from './lib/hooks.js'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import ModuleMap from './components/ModuleMap.jsx'
import Tools from './components/Tools.jsx'
import TutorPrompt from './components/TutorPrompt.jsx'
import ModulePage from './components/ModulePage.jsx'
import Exam from './components/Exam.jsx'

export default function App() {
  const hash = useHash()
  const progress = useProgress()
  const mod = MODULES.find((m) => m.id === hash)
  const isExam = hash === 'exam'

  // Модуль и экзамен открываются сверху; якоря главной (#map, #tools, #prompt) — прокруткой к секции.
  useEffect(() => {
    if (mod || isExam || !hash) scrollTo(0, 0)
    else document.getElementById(hash)?.scrollIntoView()
  }, [hash, mod, isExam])

  return (
    <>
      <Header passedCount={MODULES.filter((m) => progress.passed(m.id)).length} total={MODULES.length} />
      {mod ? (
        <ModulePage key={mod.id} mod={mod} progress={progress} />
      ) : isExam ? (
        <Exam progress={progress} />
      ) : (
        <main>
          <Hero progress={progress} />
          <ModuleMap progress={progress} />
          <Tools />
          <TutorPrompt />
          <footer className="band" style={{ paddingBlock: 28 }}>
            <div className="wrap">
              Прогресс хранится только в этом браузере. Температуры и режимы — ориентиры: сверяйтесь с даташитом
              компонента и инструкцией к вашей станции.
            </div>
          </footer>
        </main>
      )}
    </>
  )
}
