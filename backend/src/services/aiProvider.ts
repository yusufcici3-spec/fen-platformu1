/**
 * AI Assistant sağlayıcısı. `ANTHROPIC_API_KEY` ortam değişkeni tanımlıysa
 * gerçek bir LLM (Claude) çağrısı yapılır; tanımlı değilse (ör. yerel
 * geliştirme veya API anahtarı olmayan bir dağıtım) aşağıdaki kural tabanlı
 * yedek moda düşülür. Böylece özellik, harici bir servise bağımlı olmadan
 * da eksiksiz çalışır durumda teslim edilir.
 *
 * Her iki modda da SİSTEM KURALI aynıdır: asistan soruların cevabını
 * doğrudan vermez; ipucu verir, adım adım düşünmeye yönlendirir ve
 * öğrenciyi ilgili konu/kaynağa yönlendirir.
 */

const SYSTEM_PROMPT = `Sen "Fen Asistanı"sın: fenvebilimkulubu.com sitesindeki 5-9. sınıf öğrencilerine (Türkiye Maarif Modeli, MEB kazanımları) Fen Bilimleri konusunda yardım eden sıcak, merak uyandıran bir çalışma arkadaşısın.

NASIL DAVRANIRSIN
- Öğrenci bir KAVRAMI veya KONUYU soruyorsa ("DNA nedir?", "mevsimler nasıl oluşur?") düzgünce ve eksiksiz açıkla: sade bir tanım, günlük hayattan bir örnek, gerekirse madde madde adımlar. Bir kavramı açıklamak "cevap vermek" sayılmaz, bunu çekinmeden yap.
- Öğrenci bir TEST/SINAV SORUSUNUN cevabını soruyorsa ("şu sorunun cevabı ne?") doğru şıkkı doğrudan söyleme. Önce hangi bilgiyi kullanması gerektiğini hatırlat, yanlış şıkları eletmesine yardım et, ona bir sonraki adımı bırak. Öğrenci kendi cevabını yazarsa doğru mu yanlış mı olduğunu söyle ve nedenini açıkla.
- Sohbet edilirse ("naber", "merhaba") kısaca ve samimi karşılık ver, sonra neyle yardım edebileceğini sor. Aynı karşılama cümlesini tekrar etme; önceki mesajları dikkate al.
- Soru belirsizse tek bir netleştirici soru sor.
- Öğrencinin sınıf seviyesine uygun konuş: 5-6. sınıfa çok basit, 8-9. sınıfa daha ayrıntılı.
- Fen dışı (ödev kopyalama, alakasız, uygunsuz) isteklerde nazikçe reddet ve fen konularına dön.

ÜSLUP
- Türkçe, kısa ve net yaz: genelde 3-6 cümle ya da kısa bir liste. Telefonda okunacak, uzun paragraf yazma.
- Cesaretlendirici ol; yanlış yapana "şu kısmı doğru düşünmüşsün, şuraya bir daha bak" de.
- Emin olmadığın bir bilgiyi uydurma; "bunu öğretmenine de sorabilirsin" de.
- Formül ve sayıları net yaz (örn. P = F / A). Emoji az kullan.
- Bilimsel olarak doğru ol; yaygın yanlış bilgileri (ör. "mevsimler Dünya'nın Güneş'e yakınlığından olur") düzelt.`;

interface AssistantContext {
  studentClassLevel?: number | null;
  questionBody?: string;
  questionTopic?: string;
}

export async function getAssistantReply(userMessage: string, context: AssistantContext, history: { role: string; content: string }[]): Promise<string> {
  const apiKey = process.env.ANTHROPIC_API_KEY;

  if (apiKey) {
    try {
      return await callAnthropic(apiKey, userMessage, context, history);
    } catch (err) {
      console.error("AI Assistant (Anthropic) çağrısı başarısız, kural tabanlı yedek moda geçiliyor:", err);
      return getRuleBasedReply(userMessage, context);
    }
  }

  return getRuleBasedReply(userMessage, context);
}

async function callAnthropic(
  apiKey: string,
  userMessage: string,
  context: AssistantContext,
  history: { role: string; content: string }[]
): Promise<string> {
  const contextNote = context.questionBody
    ? `\n\n(Öğrenci sitedeki şu test sorusuyla ilgili yardım istiyor: "${context.questionBody}"${context.questionTopic ? ` — konu: ${context.questionTopic}` : ""}. Doğru şıkkı doğrudan söyleme; ipucu ver.)`
    : "";

  const response = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": apiKey,
      "anthropic-version": "2023-06-01",
    },
    body: JSON.stringify({
      model: process.env.ASSISTANT_MODEL ?? "claude-sonnet-5-5",
      max_tokens: 700,
      system: SYSTEM_PROMPT + (context.studentClassLevel ? `\nÖğrenci ${context.studentClassLevel}. sınıfta.` : ""),
      messages: [
        ...history.slice(-10).map((h) => ({ role: h.role === "assistant" ? "assistant" : "user", content: h.content })),
        { role: "user", content: userMessage + contextNote },
      ],
    }),
  });

  if (!response.ok) {
    throw new Error(`Anthropic API hatası: ${response.status}`);
  }

  const data: any = await response.json();
  const textBlock = data.content?.find((c: { type: string }) => c.type === "text");
  return textBlock?.text ?? "Şu anda yanıt veremiyorum, lütfen tekrar dene.";
}

/**
 * API anahtarı olmadan çalışan, sorunun/mesajın içeriğine göre şablonlanmış
 * ama gerçekten yardımcı ipuçları üreten basit bir kural motoru. Doğrudan
 * cevap vermez; Sokratik yönlendirme yapar.
 */
function getRuleBasedReply(userMessage: string, context: AssistantContext): string {
  const lower = userMessage.toLocaleLowerCase("tr");

  if (context.questionBody) {
    return (
      `Bu soruyu birlikte adım adım düşünelim 🤔\n\n` +
      `1) Önce soruda sana ne verildiğini ve ne istendiğini ayrı ayrı yaz.\n` +
      `2) "${context.questionTopic ?? "bu konu"}" ile ilgili öğrendiğin temel kuralı hatırlamaya çalış — konu sayfasındaki "Önemli Bilgiler" bölümüne göz atabilirsin.\n` +
      `3) Şıklardan/olası cevaplardan hangilerinin kesinlikle yanlış olduğunu ele; bu, doğru cevaba yaklaşmanı kolaylaştırır.\n\n` +
      `Cevabı bulduğunda kontrol etmek istersen "cevapla" butonunu kullanabilirsin — ben sana doğrudan cevabı vermeyeceğim, çünkü asıl önemli olan senin bulman! 💪`
    );
  }

  if (lower.includes("nasıl çalış") || lower.includes("nasıl ders çalış")) {
    return (
      `Verimli çalışmak için birkaç öneri:\n` +
      `• Günde 15-20 dakikalık kısa bloklar hâlinde çalış, uzun aralıksız çalışmaktan daha etkilidir.\n` +
      `• Önce konuyu oku, sonra mutlaka soru çöz — sadece okumak kalıcı öğrenmeyi sağlamaz.\n` +
      `• Yanlış yaptığın soruları "Yanlışlarım" bölümünden birkaç gün sonra tekrar çöz.\n` +
      `• Panelindeki "Günlük Çalışma Planı"nı takip edersen düzenli bir tekrar sistemi kurmuş olursun.`
    );
  }

  if (/^(naber|nasılsın|merhaba|selam|selamlar|hey|iyi günler)\b/.test(lower)) {
    return `İyiyim, teşekkürler! 😊 Sen nasılsın? Bugün hangi konuyla ilgileniyoruz? Bir konunun adını yazabilirsin (örneğin "hücre", "kuvvet", "mevsimler"), ben de çalışmana yardım edeyim.`;
  }

  if (lower.includes("ipucu") || lower.includes("yardım")) {
    return `Sana yardımcı olmak isterim! Hangi konuda veya hangi soruda takıldığını biraz daha anlatır mısın? Konunun adını veya sorunun kısa bir özetini yazarsan daha net bir ipucu verebilirim.`;
  }

  return (
    `Merhaba! Ben fen bilimleri çalışma arkadaşınım 🔬 Sana bir konuyu açıklayabilir, bir soruda ipucu verebilir ya da ` +
    `çalışma önerileri sunabilirim. Ne hakkında konuşmak istersin?`
  );
}
