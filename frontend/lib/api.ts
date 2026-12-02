const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000/api";

interface ApiResponse<T> {
  success: boolean;
  message: string;
  data?: T;
  details?: unknown;
}

interface RequestOptions extends RequestInit {
  // Geriye dönük uyumluluk için kabul edilir; token hiçbir zaman JS storage'dan okunmaz.
  token?: string | null;
}

async function renewAccessToken(): Promise<boolean> {
  if (typeof window === "undefined") return false;
  try {
    const response = await fetch(`${API_URL}/auth/yenile`, {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      cache: "no-store",
    });
    return response.ok;
  } catch {
    return false;
  }
}

/**
 * Kimlik doğrulama yalnızca HttpOnly çerezlerle yapılır.
 * 401 durumunda refresh çerezi bir kez yenilenir ve istek tekrar edilir.
 */
export async function apiFetch<T>(path: string, options: RequestOptions = {}): Promise<ApiResponse<T>> {
  const { token: _ignoredLegacyToken, headers, ...rest } = options;

  const send = () =>
    fetch(`${API_URL}${path}`, {
      ...rest,
      headers: {
        "Content-Type": "application/json",
        ...headers,
      },
      credentials: "include",
      cache: options.cache ?? "no-store",
    });

  let res = await send();
  if (
    res.status === 401 &&
    typeof window !== "undefined" &&
    path !== "/auth/yenile" &&
    path !== "/auth/giris" &&
    path !== "/auth/kayit"
  ) {
    if (await renewAccessToken()) res = await send();
  }

  const json = (await res.json().catch(() => ({ success: false, message: "Sunucu yanıtı okunamadı." }))) as ApiResponse<T>;
  if (!res.ok) throw new Error(json.message ?? "Bir hata oluştu.");
  return json;
}
