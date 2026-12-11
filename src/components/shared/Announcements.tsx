import { useTranslation } from "react-i18next";
import {
  AnnouncementCard,
  ANNOUNCEMENT_LINK_CLASS,
} from "@/components/shared/AnnouncementCard";
import { VideoPlayer } from "@/components/shared/VideoPlayer";
import { EXTERNAL_LINKS } from "@/lib/constants";

/**
 * The Lisbon partnership announcements, as the same white card used on the
 * About page and the News page. No dialogs: each announcement is a permanent
 * block wherever it appears.
 */

export const CentroAnnouncementCard = () => {
  const { t } = useTranslation();

  return (
    <AnnouncementCard
      pill={t("about.announcement.centro.pill")}
      title={t("about.announcement.centro.title")}
      videoSrc="/announce_centrofisioterapialisboa.mp4"
      mediaSide="right"
    >
      <p>{t("about.announcement.centro.body1")}</p>
      <p>{t("about.announcement.centro.body2")}</p>
      <p>
        <a
          href={EXTERNAL_LINKS.centroFisioterapia}
          target="_blank"
          rel="noopener noreferrer"
          className={ANNOUNCEMENT_LINK_CLASS}
        >
          {t("about.announcement.centro.visitLabel")}
        </a>
      </p>
    </AnnouncementCard>
  );
};

export const SantaCasaAnnouncementCard = () => {
  const { t } = useTranslation();

  return (
    <AnnouncementCard
      pill={t("about.announcement.santaCasa.pill")}
      title={t("about.announcement.santaCasa.title")}
      titleAs="p"
      videoSrc="/announce_santacasa.mp4"
      mediaSide="left"
      footer={
        <div className="grid gap-5 md:grid-cols-[minmax(0,300px)_1fr] md:items-center">
          <VideoPlayer
            src="/1minworkshopsample_lisbon.mp4"
            previewFrame
            useIntrinsicAspectRatio
          />
          <div className="space-y-2">
            <p className="text-lg font-semibold text-neutral-900">
              {t("about.announcement.santaCasa.sampleTitle")}
            </p>
            <p className="text-sm text-neutral-600">
              {t("about.announcement.santaCasa.sampleCaption")}
            </p>
          </div>
        </div>
      }
    >
      <p>{t("about.announcement.santaCasa.body1")}</p>
      <p>{t("about.announcement.santaCasa.body2")}</p>
    </AnnouncementCard>
  );
};

export const WebSummitAnnouncementCard = () => {
  const { t } = useTranslation();

  return (
    <AnnouncementCard
      pill={t("news.webSummit.pill")}
      title={t("news.webSummit.title")}
      imageSrc="/aiGenerated_websummitfreebrainbooth.jpeg"
      mediaSide="right"
    >
      <p>{t("news.webSummit.body1")}</p>
      <p>{t("news.webSummit.body2")}</p>
      <p>
        <a
          href={EXTERNAL_LINKS.webSummit}
          target="_blank"
          rel="noopener noreferrer"
          className={ANNOUNCEMENT_LINK_CLASS}
        >
          {t("websummit.cta")}
        </a>
      </p>
    </AnnouncementCard>
  );
};
