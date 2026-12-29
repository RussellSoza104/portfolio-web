const spanishCountries = new Set('AR BO CL CO CR CU DO EC ES GQ GT HN MX NI PA PE PR PY SV UY VE'.split(' '));

export function regionalLanguage(country?: string) {
  if (!country || !/^[A-Z]{2}$/.test(country) || country === 'XX') return;
  return spanishCountries.has(country) ? 'es' : 'en';
}

export function browserLanguage(languages: readonly string[]) {
  for (const tag of languages) {
    try {
      const locale = new Intl.Locale(tag);
      const region = regionalLanguage(locale.region);
      if (region) return region;
      if (locale.language === 'es' || locale.language === 'en') return locale.language;
    } catch { /* Try the next browser preference. */ }
  }
  return 'en';
}
