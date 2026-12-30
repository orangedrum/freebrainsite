import { Helmet } from "react-helmet-async";

interface ArticleJsonLdProps {
  headline: string;
  description: string;
  url: string;
}

/**
 * Article JSON-LD for the Learn guides. Renders its own <Helmet>, so it
 * must be a sibling of — not nested inside — another <Helmet> element.
 */
export const ArticleJsonLd = ({ headline, description, url }: ArticleJsonLdProps) => (
  <Helmet>
    <script type="application/ld+json">
      {JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Article",
        headline,
        description,
        mainEntityOfPage: { "@type": "WebPage", "@id": url },
        publisher: { "@type": "Organization", name: "FreeBrain" },
      })}
    </script>
  </Helmet>
);
