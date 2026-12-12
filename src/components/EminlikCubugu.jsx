// Teşhis eminliği çubuğu. Değer değişince çubuk kayarak dolar.
function eminlikEtiketi(eminlik) {
  if (eminlik >= 80) return 'Yüksek'
  if (eminlik >= 50) return 'Orta'
  return 'Düşük'
}

export default function EminlikCubugu({ eminlik }) {
  return (
    <div className="eminlik">
      <div className="eminlik-ust">
        <span>Teşhis eminliği</span>
        <strong>
          %{eminlik} · {eminlikEtiketi(eminlik)}
        </strong>
      </div>
      <div
        className="eminlik-cubuk"
        role="meter"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={eminlik}
        aria-label="Teşhis eminliği"
      >
        <span style={{ width: `${eminlik}%` }} />
      </div>
    </div>
  )
}
