export default function Header({ passedCount, total }) {
  return (
    <header className="top">
      <a href="#" className="brand">Электроника с нуля</a>
      <span className="pill">{passedCount} / {total}</span>
      <nav>
        <a href="#map">Модули</a>
        <a href="#tools">Калькуляторы</a>
        <a href="#exam">Экзамен</a>
        <a href="#prompt">ИИ‑репетитор</a>
      </nav>
    </header>
  )
}
