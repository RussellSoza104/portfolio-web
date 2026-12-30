import { existsSync } from 'node:fs';

export function cvPath(locale: string | undefined) {
  const path = locale === 'en' ? '/cv-en.pdf' : '/cv-es.pdf';
  return existsSync(`public${path}`) ? path : undefined;
}
