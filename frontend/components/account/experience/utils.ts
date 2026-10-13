export function calculateDuration(startDate: string, endDate?: string): string {
  const start = new Date(startDate);
  const end = endDate ? new Date(endDate) : new Date();

  const months =
    (end.getFullYear() - start.getFullYear()) * 12 +
    (end.getMonth() - start.getMonth());

  if (months <= 0) return 'менее месяца';

  const years = Math.floor(months / 12);
  const remainingMonths = months % 12;

  const parts: string[] = [];
  if (years > 0) {
    const yearWord =
      years === 1 ? 'год' : years < 5 ? 'года' : 'лет';
    parts.push(`${years} ${yearWord}`);
  }
  if (remainingMonths > 0) {
    parts.push(`${remainingMonths} мес`);
  }

  return parts.join(' ');
}

// components/profile/experience/utils/formatPeriod.ts
export function formatPeriod(
  startDate: string,
  endDate?: string,
  isCurrent?: boolean,
): string {
  const start = new Date(startDate).toLocaleDateString('ru-RU', {
    month: 'short',
    year: 'numeric',
  });

  if (isCurrent) return `${start} — настоящее время`;

  const end = endDate
    ? new Date(endDate).toLocaleDateString('ru-RU', {
        month: 'short',
        year: 'numeric',
      })
    : '—';

  return `${start} — ${end}`;
}

// components/profile/experience/utils/getCompanyLogo.ts

export type LogoSource = 'uploaded' | 'clearbit' | 'favicon' | 'fallback';

export type CompanyLogoResult = {
  url: string | null;
  source: LogoSource;
};

/**
 * Умный выбор логотипа компании из 3 источников:
 * 1. Загруженный пользователем (companyLogo)
 * 2. Clearbit Logo API (по домену)
 * 3. Google Favicon API (по домену)
 * 4. Fallback — null (покажем первую букву)
 */
export function getCompanyLogo(
  companyLogo?: string,
  companyUrl?: string,
): CompanyLogoResult {
  // 🥇 Источник 1: Загруженный логотип
  if (companyLogo && companyLogo.trim()) {
    return { url: companyLogo, source: 'uploaded' };
  }

  // 🥈 Источник 2: Clearbit Logo API
  const domain = extractDomain(companyUrl);
  if (domain) {
    return {
      url: `https://logo.clearbit.com/${domain}?size=200`,
      source: 'clearbit',
    };
  }

  // 🥉 Источник 3: Google Favicon API (высокое разрешение)
  if (domain) {
    return {
      url: `https://www.google.com/s2/favicons?domain=${domain}&sz=128`,
      source: 'favicon',
    };
  }

  // 🏳️ Fallback
  return { url: null, source: 'fallback' };
}

// components/profile/experience/utils/extractDomain.ts
export function extractDomain(url?: string): string | null {
  if (!url) return null;
  try {
    const u = new URL(url.startsWith('http') ? url : `https://${url}`);
    return u.hostname.replace('www.', '');
  } catch {
    return null;
  }
}