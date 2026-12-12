import { Link } from 'react-router-dom'
import KelimeKelime from '../components/KelimeKelime.jsx'

export default function NotFound() {
  return (
    <section className="page center">
      <h1><KelimeKelime>Sayfa bulunamadı</KelimeKelime></h1>
      <p className="lead">Aradığın sayfa burada değil.</p>
      <Link to="/" className="btn btn-primary">Ana sayfaya dön</Link>
    </section>
  )
}
