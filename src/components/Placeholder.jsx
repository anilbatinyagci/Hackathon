// Henüz yapılmamış ekranlar için geçici kutu. Görev tamamlanınca kaldırılır.
export default function Placeholder({ gorev, sahip, children }) {
  return (
    <div className="placeholder">
      <p className="placeholder-tag">
        Yapım aşamasında · {gorev} · {sahip}
      </p>
      <p>{children}</p>
    </div>
  )
}
