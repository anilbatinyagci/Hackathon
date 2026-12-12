export type OdakEsyaKategorisi =
  | "telefon"
  | "kablosuz-kulaklik"
  | "sarj-kablosu-adaptor"
  | "bisiklet"
  | "elektrikli-scooter";

export type KaynakReferansi = {
  baslik: string;
  kurumVeyaSite: string;
  url: string | null;
  dogrulandiMi: boolean;
};

export type EsyaEtkiKatsayisi = {
  id: string;
  kategori: OdakEsyaKategorisi;
  ad: string;
  ortalamaAgirlikKg: number | null;
  ortalamaYeniFiyatTl: number | null;
  ortalamaKarbonKgCo2e: number | null;
  tahminiTamirMaliyetiTl: number | null;
  not: string;
  kaynaklar: {
    agirlik: KaynakReferansi;
    fiyat: KaynakReferansi;
    karbon: KaynakReferansi;
  };
};

export type TamirciGencProfili = {
  id: string;
  ad: string;
  semt: string;
  uzaklikKm: number;
  puan: number;
  tamamlananTamirSayisi: number;
  beceriler: string[];
  uygunKategoriler: OdakEsyaKategorisi[];
  musaitlikNotu: string;
  not?: string;
};

export type TamirBulusmasi = {
  id: string;
  ad: string;
  tur: "repair-cafe" | "kampus-bulusmasi" | "atolye";
  sehir: string;
  semt: string;
  adres: string | null;
  koordinat: { lat: number | null; lng: number | null };
  zamanBilgisi: string | null;
  guncellikDurumu: "dogrulandi" | "donemsel-veya-iletisim-gerekli";
  odakKategoriler: OdakEsyaKategorisi[];
  kaynak: KaynakReferansi;
  not: string;
};
