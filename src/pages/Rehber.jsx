import Placeholder from '../components/Placeholder.jsx'

export default function Rehber() {
  return (
    <section className="page">
      <h1>Tamir rehberi</h1>
      <p className="lead">Adım adım, sade Türkçe tamir talimatları.</p>
      <Placeholder gorev="G-09, G-10" sahip="Yiğit">
        iFixit'ten gelen rehberler ve adım adım tamir ekranı buraya gelecek.
      </Placeholder>
    </section>
  )
}
