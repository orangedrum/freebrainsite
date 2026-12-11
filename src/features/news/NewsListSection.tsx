import { useTranslation } from "react-i18next";
import {
  CentroAnnouncementCard,
  SantaCasaAnnouncementCard,
  WebSummitAnnouncementCard,
} from "@/components/shared/Announcements";

/** Newest first — each announcement is a permanent, crawlable block. */
export const NewsListSection = () => {
  const { t } = useTranslation();

  return (
    <section
      aria-label={t("news.title")}
      className="container mx-auto max-w-4xl space-y-10 px-4 pb-20 md:px-6"
    >
      <article id="web-summit">
        <WebSummitAnnouncementCard />
      </article>
      <article id="santa-casa">
        <SantaCasaAnnouncementCard />
      </article>
      <article id="centro">
        <CentroAnnouncementCard />
      </article>
    </section>
  );
};
