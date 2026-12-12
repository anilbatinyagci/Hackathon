// Sunucu tarafının çalıştığını ve yapay zeka anahtarının tanımlı olup olmadığını
// söyler. Anahtarın kendisini ASLA döndürmez.
export default async () => {
  return Response.json({
    sunucu: 'çalışıyor',
    yapayZekaAnahtari: Boolean(process.env.GEMINI_API_KEY),
  })
}

export const config = { path: '/api/durum' }
