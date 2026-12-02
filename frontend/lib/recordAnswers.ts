import { apiFetch } from "@/lib/api";

type Item = { question: string; options: string[]; selected: number; answer: number };

/**
 * Hazır test cevaplarını HttpOnly oturum çereziyle sunucuya gönderir.
 * Oturum yoksa veya istek başarısız olursa test akışı etkilenmez.
 */
export function recordAnswers(quizTitle: string, items: Item[]) {
  if (items.length === 0) return;
  void apiFetch("/analiz/test-sonucu", {
    method: "POST",
    body: JSON.stringify({
      quizTitle,
      answers: items.map((i) => ({
        question: i.question,
        selected: i.options[i.selected] ?? "",
        correct: i.options[i.answer] ?? "",
        isCorrect: i.selected === i.answer,
      })),
    }),
  }).catch(() => {});
}
