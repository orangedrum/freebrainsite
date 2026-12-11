type Translate = (key: string) => string;

const SITE_URL = "https://www.freethebrains.com";
const PAGE_URL = `${SITE_URL}/news`;

const PUBLISHER = {
  "@type": "Organization",
  name: "FreeBrain",
  url: SITE_URL,
  logo: {
    "@type": "ImageObject",
    url: `${SITE_URL}/smoothlogo.png`,
  },
} as const;

const article = (
  position: number,
  id: string,
  headline: string,
  description: string,
  image: string,
) => ({
  "@type": "ListItem",
  position,
  item: {
    "@type": "NewsArticle",
    headline,
    description,
    url: `${PAGE_URL}#${id}`,
    image: `${SITE_URL}${image}`,
    publisher: PUBLISHER,
    mainEntityOfPage: `${PAGE_URL}#${id}`,
  },
});

/**
 * CollectionPage + ItemList of NewsArticle entries — the structured data
 * search and answer engines read to list the announcements.
 */
export const buildNewsJsonLd = (t: Translate): Record<string, unknown> => ({
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: t("news.seoTitle"),
  description: t("news.seoDescription"),
  url: PAGE_URL,
  isPartOf: {
    "@type": "WebSite",
    name: "FreeBrain",
    url: SITE_URL,
  },
  mainEntity: {
    "@type": "ItemList",
    itemListElement: [
      article(
        1,
        "web-summit",
        t("news.webSummit.title"),
        t("news.webSummit.body1"),
        "/aiGenerated_websummitfreebrainbooth.jpeg",
      ),
      article(
        2,
        "santa-casa",
        t("about.announcement.santaCasa.title"),
        t("about.announcement.santaCasa.body1"),
        "/logo_santacasa.svg",
      ),
      article(
        3,
        "centro",
        t("about.announcement.centro.title"),
        t("about.announcement.centro.body1"),
        "/logo_centrofisioterapia.png",
      ),
    ],
  },
});
