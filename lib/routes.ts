export const privacySections = {
  privacy: "privacy",
  cookie: "cookie",
} as const;

export const routes = {
  home: "/",
  programma: "/programma/",
  informazioni: "/informazioni/",
  convenzioni: "/convenzioni/",
  storia: "/storia/",
  foto: "/foto/",
  news: "/news/",
  contatti: "/contatti/",
  privacy: "/privacy/",
  cookiePolicy: `/privacy/#${privacySections.cookie}`,
} as const;

export const newsArticlePath = `${routes.news}articolo/`;

export const NEWS_ARTICLE_PARAM = "slug";

export function newsArticleRoute(slug: string): string {
  return `${newsArticlePath}?${NEWS_ARTICLE_PARAM}=${encodeURIComponent(slug)}`;
}

export const fotoSections = {
  foto: "foto",
  seguici: "seguici",
} as const;

export const storiaSections = {
  origini: "origini",
  rinascita: "rinascita",
  anniRuggenti: "anni-ruggenti",
  riflusso: "riflusso",
  oggi: "oggi",
  gaget: "gaget",
  carri: "carri",
} as const;

export const programmaSections = {
  mercatini: "mercatini",
  camperisti: "camperisti",
} as const;

export const convenzioniSections = {
  pranzare: "pranzare",
  alloggiare: "alloggiare",
  gruppi: "gruppi",
  turismo: "turismo",
  visitare: "visitare",
} as const;

export const informazioniSections = {
  percorso: "percorso",
  biglietti: "biglietti",
  comeArrivare: "come-arrivare",
  parcheggi: "parcheggi",
} as const;

export function withAnchor(href: string, anchor: string): string {
  return `${href}#${anchor}`;
}

function normalizePath(path: string): string {
  const withoutHash = path.split("#")[0];
  return withoutHash.endsWith("/") ? withoutHash : `${withoutHash}/`;
}

export function isCurrentSection(pathname: string, href: string): boolean {
  const current = normalizePath(pathname);
  const target = normalizePath(href);
  if (target === "/") return current === "/";
  return current.startsWith(target);
}
