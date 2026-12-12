import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="page center">
      <h1>Sayfa bulunamadı</h1>
      <p className="lead">Aradığın sayfa burada değil.</p>
      <Link to="/" className="btn btn-primary">Ana sayfaya dön</Link>
    </section>
  )
}
