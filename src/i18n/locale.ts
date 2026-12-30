export function browserLanguage(languages: readonly string[]) {
  for (const tag of languages) {
    try {
      const { language } = new Intl.Locale(tag);
      if (language === 'es' || language === 'en') return language;
    } catch {
      // Ignorar etiquetas inválidas y probar la siguiente preferencia.
    }
  }
  return 'es';
}

export function chooseLanguage() {
  try {
    const saved = localStorage.getItem('portfolio-language');
    if (saved === 'es' || saved === 'en') return saved;
  } catch {
    // El navegador puede bloquear el almacenamiento local.
  }
  return browserLanguage(navigator.languages?.length ? navigator.languages : [navigator.language]);
}
