import type { NewsSourceSeed } from '../types';

/**
 * Fontes CANDIDATAS. Em 2026-12-06 as 14 URLs foram conferidas externamente (respondem, são RSS válido e têm itens recentes — ver docs/NEWS.md),
 * mas o nosso parser ainda não foi executado contra os bytes originais desses feeds (`npm run news:verify`). Por isso seguem 'unverified':
 * a Edge Function `news-refresh` promove a 'ok' no primeiro fetch bem-sucedido ou marca 'failing' e desativa após falhas seguidas.
 * Não há Reuters/AP (sem RSS público gratuito oficial) nem Valor Econômico (conteúdo pago).
 */
const AB = 'https://agenciabrasil.ebc.com.br';
const lic = {
  ab: 'Agência Brasil (EBC): reprodução permitida com crédito. O app exibe título, resumo do feed e link para a matéria original.',
  bbc: 'BBC News Brasil: o app exibe apenas título, resumo do feed e link para a matéria original, conforme o uso de RSS permitido pela BBC para fins não comerciais.',
  g1: 'G1: o app exibe apenas título, resumo do feed e link para a matéria original.',
  cam: 'Agência Câmara: conteúdo institucional público; o app exibe título, resumo e link.',
};

export const newsSources: NewsSourceSeed[] = [
  { slug: 'agencia-brasil-ultimas', name: 'Agência Brasil', baseUrl: AB, feedUrl: `${AB}/rss/ultimasnoticias/feed.xml`, category: 'brasil', language: 'pt', minIntervalMinutes: 60, licenseNote: lic.ab },
  { slug: 'agencia-brasil-politica', name: 'Agência Brasil · Política', baseUrl: AB, feedUrl: `${AB}/rss/politica/feed.xml`, category: 'politica', language: 'pt', minIntervalMinutes: 60, licenseNote: lic.ab },
  { slug: 'agencia-brasil-economia', name: 'Agência Brasil · Economia', baseUrl: AB, feedUrl: `${AB}/rss/economia/feed.xml`, category: 'economia', language: 'pt', minIntervalMinutes: 60, licenseNote: lic.ab },
  { slug: 'agencia-brasil-internacional', name: 'Agência Brasil · Internacional', baseUrl: AB, feedUrl: `${AB}/rss/internacional/feed.xml`, category: 'mundo', language: 'pt', minIntervalMinutes: 60, licenseNote: lic.ab },
  { slug: 'agencia-brasil-educacao', name: 'Agência Brasil · Educação', baseUrl: AB, feedUrl: `${AB}/rss/educacao/feed.xml`, category: 'educacao', language: 'pt', minIntervalMinutes: 120, licenseNote: lic.ab },
  { slug: 'bbc-brasil', name: 'BBC News Brasil', baseUrl: 'https://www.bbc.com/portuguese', feedUrl: 'https://feeds.bbci.co.uk/portuguese/rss.xml', category: 'geral', language: 'pt', minIntervalMinutes: 60, licenseNote: lic.bbc },
  { slug: 'g1-geral', name: 'G1', baseUrl: 'https://g1.globo.com', feedUrl: 'https://g1.globo.com/rss/g1/', category: 'geral', language: 'pt', minIntervalMinutes: 60, licenseNote: lic.g1 },
  { slug: 'g1-politica', name: 'G1 · Política', baseUrl: 'https://g1.globo.com/politica/', feedUrl: 'https://g1.globo.com/rss/g1/politica/', category: 'politica', language: 'pt', minIntervalMinutes: 60, licenseNote: lic.g1 },
  { slug: 'g1-economia', name: 'G1 · Economia', baseUrl: 'https://g1.globo.com/economia/', feedUrl: 'https://g1.globo.com/rss/g1/economia/', category: 'economia', language: 'pt', minIntervalMinutes: 60, licenseNote: lic.g1 },
  { slug: 'g1-mundo', name: 'G1 · Mundo', baseUrl: 'https://g1.globo.com/mundo/', feedUrl: 'https://g1.globo.com/rss/g1/mundo/', category: 'mundo', language: 'pt', minIntervalMinutes: 60, licenseNote: lic.g1 },
  { slug: 'g1-tecnologia', name: 'G1 · Tecnologia', baseUrl: 'https://g1.globo.com/tecnologia/', feedUrl: 'https://g1.globo.com/rss/g1/tecnologia/', category: 'tecnologia', language: 'pt', minIntervalMinutes: 120, licenseNote: lic.g1 },
  // O feed do G1 para Ciência e Saúde estava desatualizado na verificação de 2026-12-06 (item mais recente de 2024-08-09, 0 itens nos últimos 30 dias),
  // então foi substituído pelo da Agência Brasil (itens de 2026-12-05).
  { slug: 'agencia-brasil-saude', name: 'Agência Brasil · Saúde', baseUrl: AB, feedUrl: `${AB}/rss/saude/feed.xml`, category: 'ciencia', language: 'pt', minIntervalMinutes: 120, licenseNote: lic.ab },
  { slug: 'g1-educacao', name: 'G1 · Educação', baseUrl: 'https://g1.globo.com/educacao/', feedUrl: 'https://g1.globo.com/rss/g1/educacao/', category: 'educacao', language: 'pt', minIntervalMinutes: 120, licenseNote: lic.g1 },
  { slug: 'camara-noticias', name: 'Agência Câmara', baseUrl: 'https://www.camara.leg.br/noticias', feedUrl: 'https://www.camara.leg.br/noticias/rss/ultimas-noticias', category: 'politica', language: 'pt', minIntervalMinutes: 60, licenseNote: lic.cam },
];

export const NEWS_CATEGORIES = [
  { slug: 'politica', label: 'Política' },
  { slug: 'economia', label: 'Economia' },
  { slug: 'brasil', label: 'Brasil' },
  { slug: 'mundo', label: 'Mundo' },
  { slug: 'tecnologia', label: 'Tecnologia' },
  { slug: 'negocios', label: 'Negócios' },
  { slug: 'ciencia', label: 'Ciência' },
  { slug: 'trabalho', label: 'Mercado de trabalho' },
  { slug: 'educacao', label: 'Educação' },
  { slug: 'geopolitica', label: 'Geopolítica' },
] as const;
