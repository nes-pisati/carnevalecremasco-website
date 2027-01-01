const PAGE_SIZE = "100";

export async function fetchAll<T>(endpoint: string): Promise<T[]> {
  const baseUrl = process.env.NEXT_PUBLIC_WP_API_URL;
  if (!baseUrl) throw new Error("NEXT_PUBLIC_WP_API_URL non configurata");

  const items: T[] = [];
  let page = 1;
  let totalPages = 1;

  do {
    const url = new URL(`${baseUrl.replace(/\/+$/, "")}/${endpoint}`);
    url.searchParams.set("per_page", PAGE_SIZE);
    url.searchParams.set("page", String(page));
    url.searchParams.set("_embed", "1");
    url.searchParams.set("acf_format", "standard");

    const response = await fetch(url);
    if (!response.ok) throw new Error(`WordPress ${endpoint}: ${response.status} ${response.statusText}`);

    totalPages = Number(response.headers.get("X-WP-TotalPages") ?? "1");
    items.push(...((await response.json()) as T[]));
    page += 1;
  } while (page <= totalPages);

  return items;
}

export function memoize<T>(load: () => Promise<T>): () => Promise<T> {
  let pending: Promise<T> | null = null;
  return () => {
    pending ??= load().catch((error: unknown) => {
      pending = null;
      throw error;
    });
    return pending;
  };
}
