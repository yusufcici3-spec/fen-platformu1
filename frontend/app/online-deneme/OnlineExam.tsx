"use client";

import { FormEvent, useCallback, useEffect, useRef, useState } from "react";
import { apiFetch } from "@/lib/api";
import { useAuth } from "@/context/AuthContext";

interface Row { rank: number; name: string; correct: number; wrong: number; net: number; me?: boolean; blank?: number; }
interface Result {
  correct: number; wrong: number; blank: number; net: number;
  questions: { image: string; answer: string; given: string | null; topic: string; code: string }[];
  topics: { code: string; topic: string; correct: number; total: number }[];
}
interface State {
  title: string; start: number; end: number; rankingAt: number; now: number;
  name?: string;
  finished?: boolean;
  questions?: string[];
  answers?: Record<string, string>;
  result?: Result;
  ranking?: { total: number; myRank: number; list: Row[] };
}

const CHOICES = ["A", "B", "C", "D"];
const card = "rounded-card border border-lab-paperLine bg-white p-5 dark:border-white/10 dark:bg-lab-inkSoft";
const primary = "rounded-full bg-beaker px-6 py-3 font-semibold text-white hover:bg-beaker-dark disabled:opacity-50";

const clock = (ms: number) => {
  const s = Math.max(0, Math.ceil(ms / 1000));
  const days = Math.floor(s / 86400);
  const two = (n: number) => String(n).padStart(2, "0");
  const time = `${two(Math.floor(s / 3600) % 24)}:${two(Math.floor(s / 60) % 60)}:${two(s % 60)}`;
  return days > 0 ? `${days} gün ${time}` : time;
};
const when = (t: number) =>
  new Date(t).toLocaleString("tr-TR", { timeZone: "Europe/Istanbul", day: "numeric", month: "long", weekday: "long", hour: "2-digit", minute: "2-digit" });
const hour = (t: number) => new Date(t).toLocaleTimeString("tr-TR", { timeZone: "Europe/Istanbul", hour: "2-digit", minute: "2-digit" });

export function OnlineExam({ slug }: { slug: string }) {
  const tokenKey = `online-deneme-${slug}`;
  const [state, setState] = useState<State | null>(null);
  const [error, setError] = useState("");
  const [offset, setOffset] = useState(0);
  const [tick, setTick] = useState(Date.now());
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [unsaved, setUnsaved] = useState<Record<string, string>>({});
  const [finishing, setFinishing] = useState(false);
  const [finishError, setFinishError] = useState("");
  const loadedPhase = useRef("");
  const queue = useRef<Promise<unknown>>(Promise.resolve());

  const headers = useCallback((): Record<string, string> => {
    let token: string | null = null;
    try { token = window.localStorage.getItem(tokenKey); } catch {}
    return token ? { "X-Exam-Token": token } : {};
  }, [tokenKey]);

  const load = useCallback(async () => {
    try {
      const res = await apiFetch<State>(`/online-deneme/${slug}`, { headers: headers() });
      const data = res.data as State;
      setOffset(data.now - Date.now());
      setState(data);
      if (data.answers) setAnswers((local) => ({ ...data.answers, ...local }));
      setError("");
      return true;
    } catch (e) {
      setError(e instanceof Error ? e.message : "Bağlantı kurulamadı.");
      return false;
    }
  }, [slug, headers]);

  useEffect(() => { load(); }, [load]);
  useEffect(() => {
    const id = window.setInterval(() => setTick(Date.now()), 500);
    return () => window.clearInterval(id);
  }, []);

  const now = tick + offset;
  const phase = !state ? "" : now < state.start ? "before" : now < state.end ? "during" : now < state.rankingAt ? "after" : "ranking";

  // Aşama değişince (başlama, bitiş, sıralama) sayfa kendini yeniler. Küçük rastgele gecikme yükü dağıtır.
  useEffect(() => {
    if (!phase) return;
    if (!loadedPhase.current) { loadedPhase.current = phase; return; }
    if (loadedPhase.current === phase) return;
    let timer = 0;
    const attempt = async () => {
      if (await load()) loadedPhase.current = phase;
      else timer = window.setTimeout(attempt, 4000);
    };
    timer = window.setTimeout(attempt, 1000 + Math.random() * 2500);
    return () => window.clearTimeout(timer);
  }, [phase, load]);

  const save = useCallback((index: string, choice: string) => {
    // Sırayla gönderilir; son seçim her zaman en son kaydedilir.
    queue.current = queue.current.then(async () => {
      try {
        await apiFetch(`/online-deneme/${slug}/cevap`, {
          method: "POST", headers: headers(), body: JSON.stringify({ index: Number(index), choice }),
        });
        setUnsaved((u) => { if (u[index] !== choice) return u; const next = { ...u }; delete next[index]; return next; });
      } catch {}
    });
  }, [slug, headers]);

  // Kaydedilemeyen cevapları sınav devam ederken 5 saniyede bir yeniden gönder.
  // tick bağımlılığı kullanılmaz; aksi halde her 500 ms'de timeout sıfırlanıp hiç çalışmayabilir.
  useEffect(() => {
    if (phase !== "during" || Object.keys(unsaved).length === 0) return;
    const retry = () => Object.entries(unsaved).forEach(([i, c]) => save(i, c));
    const id = window.setInterval(retry, 5000);
    return () => window.clearInterval(id);
  }, [unsaved, phase, save]);

  function choose(index: number, letter: string) {
    const choice = answers[index] === letter ? "" : letter;
    setAnswers((a) => ({ ...a, [index]: choice }));
    setUnsaved((u) => ({ ...u, [index]: choice }));
    save(String(index), choice);
  }

  async function finishExam() {
    if (finishing || !state || state.finished) return;
    if (!window.confirm("Sınavı bitirmek istediğine emin misin? Onayladığında cevapların kilitlenecek.")) return;
    setFinishing(true);
    setFinishError("");
    try {
      await queue.current;
      if (Object.keys(unsaved).length > 0) {
        throw new Error("Bazı cevapların henüz kaydedilmedi. İnternet bağlantını kontrol edip tekrar dene.");
      }
      await apiFetch(`/online-deneme/${slug}/bitir`, { method: "POST", headers: headers() });
      await load();
    } catch (e) {
      setFinishError(e instanceof Error ? e.message : "Sınav bitirilemedi. Tekrar dene.");
    } finally {
      setFinishing(false);
    }
  }

  if (!state) {
    return (
      <div className="mx-auto max-w-xl px-4 py-16 text-center">
        <p>{error || "Yükleniyor…"}</p>
        {error && <button className={`${primary} mt-4`} onClick={load}>Tekrar dene</button>}
      </div>
    );
  }

  const answeredCount = Object.values(answers).filter(Boolean).length;

  return (
    <div className="mx-auto max-w-3xl space-y-5 px-4 py-8">
      <style>{`@media print { header, footer, nav, .no-print { display: none !important; } .print-block { break-inside: avoid; } * { -webkit-print-color-adjust: exact; print-color-adjust: exact; } .karne { zoom: .78; box-shadow: none !important; } @page { margin: 8mm; } body { background: #fff !important; color: #000 !important; } }`}</style>
      <div className={state.result ? "no-print" : ""}>
        <h1 className="font-display text-2xl font-bold">{state.title}</h1>
        <p className="mt-1 text-sm text-lab-inkMuted dark:text-lab-paper/60">
          {when(state.start)} · {Math.round((state.end - state.start) / 60000)} dakika
          {state.name ? ` · ${state.name}` : ""}
        </p>
      </div>
      {error && <p className="rounded-card border border-red-300 bg-red-50 p-3 text-sm text-red-700">{error}</p>}

      {!state.name && (phase === "before" || phase === "during") && (
        <JoinForm slug={slug} tokenKey={tokenKey} onJoined={load} />
      )}
      {!state.name && (phase === "after" || phase === "ranking") && (
        <div className={card}>Sınav sona erdi. Sınava girdiysen sonucunu, katıldığın telefondan veya bilgisayardan görebilirsin.</div>
      )}

      {phase === "before" && (
        <div className={`${card} text-center`}>
          <p className="text-sm">Sınavın başlamasına kalan süre</p>
          <p className="mt-2 font-mono text-3xl font-bold text-beaker">{clock(state.start - now)}</p>
          {state.name && <p className="mt-3 text-sm">Kaydın alındı. Saati gelince sorular bu sayfada kendiliğinden açılır.</p>}
        </div>
      )}

      {phase === "during" && state.name && !state.questions && !state.finished && <div className={card}>Sorular yükleniyor…</div>}

      {state.finished && !state.result && (
        <div className={`${card} space-y-3 text-center`}>
          <div className="text-4xl">✓</div>
          <h2 className="text-xl font-bold">Sınavın tamamlandı!</h2>
          <p className="text-sm text-lab-inkMuted dark:text-lab-paper/70">Cevapların kaydedildi. Sonuçların ve genel sıralama şu saatte açılacak: <b>{hour(state.rankingAt)}</b></p>
          <p className="font-mono text-3xl font-bold text-beaker">{clock(state.rankingAt - now)}</p>
          <button className={primary} onClick={load}>Durumu yenile</button>
        </div>
      )}

      {phase === "during" && state.questions && (
        <>
          <div className="sticky top-16 z-30 flex items-center justify-between rounded-full bg-lab-ink px-5 py-3 text-white shadow-lg">
            <span className="text-sm">{answeredCount}/{state.questions.length} işaretlendi</span>
            <span className="font-mono text-xl font-bold">{clock(state.end - now)}</span>
          </div>
          {Object.keys(unsaved).length > 0 && (
            <p className="text-center text-xs text-amber-600">Bazı cevaplar henüz kaydedilmedi; otomatik olarak tekrar deneniyor. İnternet bağlantını kontrol et.</p>
          )}
          {state.questions.map((image, i) => (
            <div key={i} className={card}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={image} alt={`Soru ${i + 1}`} className="w-full rounded-lg bg-white" />
              <div className="mt-3 grid grid-cols-4 gap-2">
                {CHOICES.map((letter) => (
                  <button
                    key={letter}
                    onClick={() => choose(i, letter)}
                    aria-pressed={answers[i] === letter}
                    className={`rounded-xl border-2 py-3 text-lg font-bold ${answers[i] === letter ? "border-beaker bg-beaker text-white" : "border-lab-paperLine dark:border-white/20"}`}
                  >
                    {letter}
                  </button>
                ))}
              </div>
            </div>
          ))}
          <p className="text-center text-sm">Cevapların her işaretlemede kaydedilir. Sınavı erken tamamlamak istersen aşağıdaki tuşu kullanabilirsin.</p>
          {finishError && <p className="rounded-xl bg-red-50 p-3 text-sm text-red-700">{finishError}</p>}
          <button type="button" disabled={finishing || Object.keys(unsaved).length > 0} onClick={finishExam} className="no-print w-full rounded-xl bg-rose-600 px-6 py-4 text-lg font-bold text-white shadow-lg hover:bg-rose-700 disabled:opacity-50">
            {finishing ? "Sınav tamamlanıyor…" : "Sınavı Bitir"}
          </button>
        </>
      )}

      {state.result && (
        <>
          <section className="mx-auto w-full max-w-[760px] overflow-hidden rounded-[28px] border border-slate-200 bg-white text-slate-900 shadow-xl print-block karne">
            <div className="border-b border-slate-200 bg-white px-5 py-4">
              <div className="flex items-center gap-4">
                <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-full border-4 border-sky-100 bg-sky-50">
                  {/* eslint-disable-next-line @next/next/no-img-element */}<img src="/karne-logo.webp" alt="fenvebilimkulübü logosu" className="h-full w-full object-cover" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xl font-black tracking-tight text-[#10264b]">fenvebilim<span className="text-teal-600">kulübü</span></p>
                  <p className="text-xs font-semibold text-slate-500">fenvebilimkulubu.com</p>
                </div>
              </div>
            </div>
            <div className="relative overflow-hidden bg-gradient-to-r from-[#0d376c] to-[#14508b] px-5 py-6 text-center text-white">
              <p className="inline-flex rounded-full bg-sky-100 px-5 py-1.5 text-sm font-black tracking-wide text-[#10264b]">{slug === "deneme-8" || slug === "deneme-1" ? "LGS FEN BİLİMLERİ" : "FEN BİLİMLERİ"}</p>
              <h2 className="mt-3 text-2xl font-black tracking-tight sm:text-3xl">DİJİTAL DENEME KARNESİ</h2>
              <p className="mt-1 text-sm text-sky-100">Sınav performansın ve konu gelişimin</p>
            </div>
            <div className="space-y-4 bg-slate-50 p-4 sm:p-6">
              <div className="grid grid-cols-1 gap-3 rounded-2xl border border-slate-200 bg-white p-4 sm:grid-cols-3">
                <div><p className="text-xs text-slate-500">Öğrenci</p><p className="font-bold">{state.name || "Öğrenci"}</p></div>
                <div><p className="text-xs text-slate-500">Sınav</p><p className="font-bold">{state.title}</p></div>
                <div><p className="text-xs text-slate-500">Sınav tarihi</p><p className="font-bold">{new Date(state.start).toLocaleDateString("tr-TR", { timeZone: "Europe/Istanbul", day: "numeric", month: "long", year: "numeric" })}</p></div>
              </div>
              <div className="grid grid-cols-1 gap-3 rounded-2xl border border-slate-200 bg-white p-4 sm:grid-cols-[1fr_2fr]">
                <div className="flex flex-col items-center justify-center rounded-2xl bg-emerald-50 p-4 text-center">
                  <p className="text-4xl font-black text-emerald-700">%{Math.round(state.result.correct / Math.max(1, state.result.questions.length) * 100)}</p>
                  <p className="font-bold text-emerald-900">Başarı Oranı</p>
                </div>
                <div className="space-y-3">
                  <div className="grid grid-cols-3 gap-2 text-center">
                    <div className="rounded-xl bg-emerald-50 p-3"><p className="text-3xl font-black text-emerald-700">{state.result.correct}</p><p className="text-xs font-bold text-emerald-900">DOĞRU</p></div>
                    <div className="rounded-xl bg-rose-50 p-3"><p className="text-3xl font-black text-rose-700">{state.result.wrong}</p><p className="text-xs font-bold text-rose-900">YANLIŞ</p></div>
                    <div className="rounded-xl bg-slate-100 p-3"><p className="text-3xl font-black text-slate-700">{state.result.blank}</p><p className="text-xs font-bold text-slate-800">BOŞ</p></div>
                  </div>
                  <div className="rounded-xl bg-sky-100 px-4 py-3 text-center text-2xl font-black text-[#10264b]">Net: {state.result.net} / {state.result.questions.length}</div>
                </div>
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="rounded-2xl border border-slate-200 bg-white p-4">
                  <h3 className="font-extrabold text-[#10264b]">Genel sıralama</h3>
                  {state.ranking ? <div className="mt-2 rounded-xl bg-amber-50 p-3"><p className="text-xs text-slate-600">{state.ranking.total} kişi arasında</p><p className="text-2xl font-black text-amber-700">{state.ranking.myRank}. sıra 🏆</p></div> : <p className="mt-2 text-sm text-slate-600">Sıralama açılış saati: {hour(state.rankingAt)}</p>}
                </div>
                <div className="rounded-2xl border border-slate-200 bg-white p-4">
                  <h3 className="font-extrabold text-[#10264b]">Sınav bilgisi</h3>
                  <p className="mt-2 text-sm text-slate-600">{state.result.questions.length} soru · {Math.round((state.end - state.start) / 60000)} dakika</p>
                  <p className="mt-1 text-sm text-slate-600">Net hesabı: 3 yanlış 1 doğruyu götürür.</p>
                </div>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-4">
                <h3 className="font-extrabold text-[#10264b]">KONU ANALİZİ</h3>
                <div className="mt-4 space-y-4">
                  {state.result.topics.map((t) => { const percent = Math.round(t.correct / Math.max(1, t.total) * 100); return <div key={t.topic}><div className="mb-1 flex items-center justify-between gap-2 text-sm"><span className="font-semibold">{t.topic}</span><span className="font-black">{percent}%</span></div><div className="h-3 overflow-hidden rounded-full bg-slate-200"><div className={`h-full rounded-full ${percent >= 70 ? "bg-emerald-500" : percent >= 50 ? "bg-amber-400" : "bg-rose-500"}`} style={{ width: `${percent}%` }} /></div></div>; })}
                </div>
              </div>
              <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4">
                <h3 className="font-extrabold text-emerald-900">Öğretmeninden Öneri</h3>
                <p className="mt-2 text-sm leading-relaxed text-emerald-950">{state.result.topics.filter((t) => t.correct < t.total).length > 0 ? `${state.result.topics.filter((t) => t.correct < t.total).map((t) => t.topic).join(", ")} konularını tekrar et; ardından konu tarama testi çöz.` : "Tebrikler! Tüm konu başlıklarında başarılısın. Bilgilerini pekiştirmek için yeni nesil sorular çözmeye devam et."}</p>
              </div>
              <p className="text-center text-xs font-semibold text-slate-500">Başarı, düzenli çalışma ve tekrar ile gelişir. · fenvebilimkulubu.com</p>
              <button className="no-print w-full rounded-xl bg-emerald-600 px-5 py-3 font-bold text-white hover:bg-emerald-700" onClick={() => window.print()}>PDF Olarak İndir / Karneyi Yazdır</button>
            </div>
          </section>
          <div className="mx-auto w-full max-w-[430px] rounded-2xl border border-lab-paperLine bg-white p-4 text-lab-ink dark:border-white/10 dark:bg-lab-inkSoft dark:text-lab-paper print-block">
            <h3 className="font-display text-lg font-bold">Kazanım ve ünite detayları</h3>
            <table className="mt-2 w-full text-sm"><tbody>{state.result.topics.map((t) => <tr key={t.topic} className="border-t border-lab-paperLine dark:border-white/10"><td className="py-2 pr-2">{t.topic}{t.code !== "-" && <span className="block text-xs opacity-60">{t.code}</span>}</td><td className="whitespace-nowrap py-2 pr-2">{t.correct}/{t.total}</td><td className={`py-2 text-right font-semibold ${t.correct === t.total ? "text-green-600" : "text-amber-600"}`}>{t.correct === t.total ? "Tamam" : t.correct / t.total >= 0.5 ? "Pekiştir" : "Tekrar et"}</td></tr>)}</tbody></table>
            <button className={`${primary} no-print mt-4 w-full`} onClick={() => window.print()}>Karnemi yazdır / PDF kaydet</button>
          </div>
          <h3 className="font-display text-lg font-bold">Sorular ve cevapların</h3>
          {state.result.questions.map((q, i) => <div key={i} className={`${card} print-block`}><img src={q.image} alt={`Soru ${i + 1}`} className="w-full rounded-lg bg-white" /><p className={`mt-2 font-semibold ${q.given === q.answer ? "text-green-600" : "text-red-600"}`}>{i + 1}. soru: {q.given === null ? "Boş" : q.given === q.answer ? "Doğru" : "Yanlış"} · Senin cevabın: {q.given ?? "–"} · Doğru cevap: {q.answer}</p>{q.given !== q.answer && <p className="text-sm">Tekrar et: {q.topic}</p>}</div>)}
        </>
      )}

      {state.ranking && (
        <div className={`${card} no-print`}>
          <h3 className="font-display text-lg font-bold">Genel sıralama ({state.ranking.total} kişi)</h3>
          <RankingTable rows={state.ranking.list} />
        </div>
      )}

      {slug === "prova" && state.name && (phase === "after" || phase === "ranking") && (
        <button
          className={`${primary} no-print w-full`}
          onClick={() => { try { window.localStorage.removeItem(tokenKey); } catch {} window.location.reload(); }}
        >
          Provayı yeniden dene
        </button>
      )}

      <AdminResults slug={slug} />
    </div>
  );
}

function RankingTable({ rows }: { rows: Row[] }) {
  return (
    <table className="mt-2 w-full text-sm">
      <thead>
        <tr className="text-left"><th className="py-1">Sıra</th><th>Ad</th><th>D</th><th>Y</th><th>Net</th></tr>
      </thead>
      <tbody>
        {rows.map((r, i) => (
          <tr key={i} className={`border-t border-lab-paperLine dark:border-white/10 ${r.me ? "bg-beaker/15 font-bold" : ""}`}>
            <td className="py-1.5">{r.rank}</td><td>{r.name}</td><td>{r.correct}</td><td>{r.wrong}</td><td>{r.net}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function JoinForm({ slug, tokenKey, onJoined }: { slug: string; tokenKey: string; onJoined: () => void }) {
  const [name, setName] = useState("");
  const [suggestion, setSuggestion] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  async function join(value: string) {
    setBusy(true);
    setMessage("");
    try {
      const res = await apiFetch<{ taken: boolean; suggestion?: string; token?: string }>(`/online-deneme/${slug}/katil`, {
        method: "POST", body: JSON.stringify({ name: value }),
      });
      if (res.data?.taken) {
        setSuggestion(res.data.suggestion ?? "");
      } else if (res.data?.token) {
        try { window.localStorage.setItem(tokenKey, res.data.token); } catch {
          setMessage("Tarayıcın kayıt tutmuyor. Gizli sekme kullanma ve tekrar dene.");
          return;
        }
        onJoined();
      }
    } catch (e) {
      setMessage(e instanceof Error ? e.message : "Katılım alınamadı.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form className={card} onSubmit={(e: FormEvent) => { e.preventDefault(); join(name); }}>
      <label className="block font-semibold" htmlFor="ad">Adın ve soyadın</label>
      <input
        id="ad" value={name} maxLength={40} autoComplete="name"
        onChange={(e) => { setName(e.target.value); setSuggestion(""); }}
        className="mt-2 w-full rounded-xl border border-lab-paperLine bg-white px-4 py-3 text-black"
      />
      {message && <p className="mt-2 text-sm text-red-600">{message}</p>}
      {suggestion ? (
        <div className="mt-3 rounded-xl border border-amber-400 bg-amber-50 p-3 text-sm text-amber-900">
          <p>Bu isimle biri zaten katılmış. Adın <b>{suggestion}</b> olarak kaydedilecek.</p>
          <button type="button" disabled={busy} className={`${primary} mt-2`} onClick={() => join(suggestion)}>Tamam, katıl</button>
        </div>
      ) : (
        <button disabled={busy || !name.trim()} className={`${primary} mt-3 w-full`}>Sınava katıl</button>
      )}
      <p className="mt-2 text-xs opacity-70">Sınav boyunca aynı cihazı ve tarayıcıyı kullan.</p>
    </form>
  );
}

/** Yalnızca yönetici hesabıyla giriş yapılmışsa görünür. */
export function AdminResults({ slug }: { slug: string }) {
  const { user, accessToken } = useAuth();
  const [rows, setRows] = useState<Row[] | null>(null);
  const [message, setMessage] = useState("");
  if (user?.role !== "ADMIN" && user?.role !== "TEACHER") return null;

  async function show() {
    try {
      const res = await apiFetch<{ list: Row[] }>(`/online-deneme/${slug}/yonetici`, { token: accessToken });
      setRows(res.data?.list ?? []);
      setMessage("");
    } catch (e) {
      setMessage(e instanceof Error ? e.message : "Liste alınamadı.");
    }
  }

  return (
    <div className={`${card} no-print`}>
      <button className={primary} onClick={show}>Deneme sonuç listesini göster / yenile</button>
      {message && <p className="mt-2 text-sm text-red-600">{message}</p>}
      {rows && (rows.length ? <RankingTable rows={rows} /> : <p className="mt-2 text-sm">Henüz sınavını bitiren yok.</p>)}
    </div>
  );
}
