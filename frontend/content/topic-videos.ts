// Hangi ünitenin (veya tek konunun) sayfasında hangi video oynatılır.
// Anahtar: "sınıf/ünite-slug" ya da "sınıf/ünite-slug/konu-slug". Değer: content/videos.ts içindeki video id'si.
export const TOPIC_VIDEOS: Record<string, { videoId: string; note?: string }> = {
  "5/kuvveti-taniyalim/kutle-ve-agirlik": { videoId: "yercekimi", note: "Yerçekimi olmasaydı ağırlığa ve cisimlere ne olurdu?" },
  "5/canlilarin-yapisina-yolculuk": { videoId: "5-sinif-3-unite" },
  "5/canlilarin-yapisina-yolculuk/bitki-ve-hayvan-hucreleri": { videoId: "5-sinif-3-unite", note: "Bu konu videoda 0:39'da başlar." },
  "5/canlilarin-yapisina-yolculuk/hucreden-organizmaya": { videoId: "5-sinif-3-unite", note: "Bu konu videoda 2:46'da başlar." },
  "5/canlilarin-yapisina-yolculuk/destek-ve-hareket-sistemi": { videoId: "5-sinif-3-unite", note: "Bu konu videoda 4:17'de başlar." },
  "5/canlilarin-yapisina-yolculuk/destek-ve-hareket-sistemi-sagligi": { videoId: "5-sinif-3-unite", note: "Bu konu videoda 6:56'da başlar." },
  "5/isigin-dunyasi": { videoId: "5-sinif-4-unite" },
  "6/gunes-sistemi-ve-tutulmalar": { videoId: "6-sinif-1-unite" },
  "6/kuvvetin-etkisinde-hareket": { videoId: "6-sinif-2-unite" },
  "6/canlilarda-sistemler": { videoId: "6-sinif-3-unite" },
  "6/isigin-yansimasi-ve-renkler": { videoId: "6-sinif-4-unite" },
  "7/uzay-cagi": { videoId: "7-sinif-1-unite" },
  "7/kuvvet-ve-enerjiyi-kesfedelim": { videoId: "7-sinif-2-unite" },
  "7/vucudumuzdaki-sistemler": { videoId: "7-sinif-3-unite" },
  "7/isigin-kirilmasi-ve-mercekler": { videoId: "7-sinif-4-unite" },
  "7/isigin-kirilmasi-ve-mercekler/mercekler": { videoId: "7-sinif-4-unite", note: "Bu konu videoda 1:55'te başlar." },
  "7/isigin-kirilmasi-ve-mercekler/merceklerin-gunluk-hayatta-kullanimi": { videoId: "7-sinif-4-unite", note: "Bu konu videoda 2:57'de başlar." },
  "7/maddenin-dogasina-yolculuk": { videoId: "7-sinif-5-unite" },
  "8/mevsimler-ve-iklim": { videoId: "8-sinif-1-unite" },
  "8/dna-ve-genetik-kod": { videoId: "8-sinif-2-unite" },
  "8/basinc": { videoId: "8-sinif-3-unite" },
  "8/madde-ve-endustri": { videoId: "8-sinif-4-unite" },
  "8/basit-makineler": { videoId: "8-sinif-5-unite" },
  "8/besin-zinciri-ve-enerji-akisi": { videoId: "8-sinif-6-unite" },
  "8/elektrik-yukleri-ve-elektrik-enerjisi": { videoId: "8-sinif-7-unite" },
};

export function getTopicVideo(level: number, unitSlug: string, topicSlug?: string) {
  return (topicSlug && TOPIC_VIDEOS[`${level}/${unitSlug}/${topicSlug}`]) || TOPIC_VIDEOS[`${level}/${unitSlug}`] || null;
}
