// Hanya dipanggil dari Server Component / service; jangan diimpor dari komponen "use client".
const REQUEST_TIMEOUT_MS = 10_000;

export class ApiError extends Error {
  constructor(message: string, readonly status: number | null = null) {
    super(message);
    this.name = "ApiError";
  }
}

type QueryValue = string | number | boolean | null | undefined;

function getApiBaseUrl() {
  // Fetch dilakukan di server Next.js, jadi URL FastAPI tidak perlu diekspos ke browser.
  // NEXT_PUBLIC_API_BASE_URL tetap diterima agar .env.local lama tidak langsung rusak.
  const apiBaseUrl = process.env.API_BASE_URL ?? process.env.NEXT_PUBLIC_API_BASE_URL;

  if (!apiBaseUrl) {
    throw new ApiError("API_BASE_URL belum dikonfigurasi di .env.local.");
  }

  return apiBaseUrl.replace(/\/$/, "");
}

function buildUrl(path: string, query?: Record<string, QueryValue>) {
  const url = new URL(`${getApiBaseUrl()}${path}`);

  for (const [key, value] of Object.entries(query ?? {})) {
    if (value !== null && value !== undefined && value !== "") {
      url.searchParams.set(key, String(value));
    }
  }

  return url;
}

export async function apiGet<T>(path: string, query?: Record<string, QueryValue>): Promise<T> {
  const url = buildUrl(path, query);
  let response: Response;

  try {
    response = await fetch(url, {
      headers: { Accept: "application/json" },
      cache: "no-store",
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });
  } catch (error) {
    const reason = error instanceof Error && error.name === "TimeoutError" ? "waktu habis" : "tidak dapat terhubung";
    throw new ApiError(`Gagal menghubungi API (${reason}): ${url.pathname}`);
  }

  if (!response.ok) {
    throw new ApiError(`API mengembalikan status ${response.status}: ${url.pathname}`, response.status);
  }

  // Kontrak respons mengikuti schema OpenAPI FastAPI; validasi runtime dapat ditambahkan nanti.
  return response.json() as Promise<T>;
}
