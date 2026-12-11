// Service data (JSON-LD) for pages that describe one of our services.
import { site } from '../config';
import { routes, type Lang, type PageKey } from '../i18n';

export const serviceSchema = (lang: Lang, page: PageKey, name: string, serviceType: string, description: string) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  name,
  serviceType,
  description,
  url: new URL(routes[page][lang], site.url).href,
  inLanguage: lang,
  provider: { '@type': 'EmploymentAgency', '@id': `${site.url}/#organization`, name: site.name, url: `${site.url}/` },
  areaServed: { '@type': 'Country', name: lang === 'de' ? 'Deutschland' : 'Germany' },
  audience: { '@type': 'BusinessAudience', name: lang === 'de' ? 'Unternehmen in Deutschland' : 'Companies in Germany' },
});
