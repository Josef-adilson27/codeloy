const YOUTUBE_ID = /^[\w-]{11}$/;

export const extractYoutubeId = (input: string): string | null => {
  const value = input.trim();
  if (YOUTUBE_ID.test(value)) return value;

  try {
    const url = new URL(value);
    const host = url.hostname.replace(/^(www|m)\./, '');
    let id: string | null = null;

    if (host === 'youtu.be') {
      id = url.pathname.slice(1).split('/')[0];
    } else if (host === 'youtube.com' || host === 'youtube-nocookie.com') {
      id =
        url.pathname === '/watch'
          ? url.searchParams.get('v')
          : (url.pathname.match(/^\/(?:embed|shorts|live|v)\/([\w-]{11})/)?.[1] ?? null);
    }

    return id && YOUTUBE_ID.test(id) ? id : null;
  } catch {
    return null;
  }
};

// YouTube отдаёт длительность в формате ISO 8601: "PT1H2M3S"
export const parseIsoDuration = (iso: string): number => {
  const match = iso.match(
    /^P(?:(\d+)D)?(?:T(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?)?$/,
  );
  if (!match) return 0;
  const [, d = '0', h = '0', m = '0', s = '0'] = match;
  return +d * 86400 + +h * 3600 + +m * 60 + +s;
};

export const normalizeTags = (tags?: string[]): string[] => {
  const seen = new Set<string>();
  return (tags ?? [])
    .map((tag) => tag.trim().replace(/^#/, '').toLowerCase())
    .filter((tag) => {
      if (!tag || seen.has(tag)) return false;
      seen.add(tag);
      return true;
    })
    .slice(0, 5);
};