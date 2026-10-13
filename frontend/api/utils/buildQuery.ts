// utils/buildQuery.ts
export function buildQuery(params: Record<string, any>): string {
  const sp = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value === undefined || value === null || value === '') return;

    if (Array.isArray(value)) {
      value.forEach((v) => sp.append(key, String(v)));
    } else {
      sp.set(key, String(value));
    }
  });

  const query = sp.toString();
  return query ? `?${query}` : '';
}