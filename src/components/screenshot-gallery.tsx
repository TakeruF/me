import { GalleryInteractive } from "./gallery-interactive";
import { type Locale, t as translate } from "@/lib/i18n";
import type { StoryImage } from "@/lib/product-stories";
import Image from "@/components/responsive-image";

export function ScreenshotGallery({
  locale,
  name,
  images,
  comparison = false,
}: {
  locale: Locale;
  name: string;
  images: StoryImage[];
  comparison?: boolean;
}) {
  const t = (text: string) => translate(text, locale);
  const copy = {
    screenshots: "スクリーンショット",
    carousel: "カルーセル",
    slide: "スライド",
    keys: "スクリーンショット。左右キーで切り替え",
    previous: "前の画面",
    next: "次の画面",
    select: "表示する画面を選択",
    heading: "使う場面を、見てみる。",
    hint: "横にスワイプ、または矢印で切り替え",
  };
  const localizedImages = images.map((image) => ({
    ...image,
    src: image.src,
    alt: t(image.alt),
    caption: t(image.caption),
  }));
  if (comparison)
    return (
      <section className="screen-gallery screen-comparison wrap" aria-labelledby="comparison-title">
        <div className="gallery-heading-row">
          <div>
            <h2 id="comparison-title">{t("同じ質問を、3つの画面で。")}</h2>
          </div>
          <p>{t("2026年9月3日に行った広州南 → 長沙南の同一検索例")}</p>
        </div>
        <div className="comparison-grid">
          {localizedImages.map((image) => (
            <figure className="comparison-card" key={image.src}>
              <div className="comparison-image">
                <Image
                  src={image.src}
                  alt={image.alt}
                  width={image.width}
                  height={image.height}
                  sizes="(max-width: 700px) 92vw, (max-width: 1100px) 45vw, 31vw"
                />
              </div>
              <figcaption>{image.caption}</figcaption>
            </figure>
          ))}
        </div>
        <p className="comparison-note">
          {t(
            "表示内容はこの時点の公開情報による例です。時刻、運賃、空席は検索時点と販売状況により変わります。",
          )}
        </p>
      </section>
    );
  return (
    <GalleryInteractive
      name={name}
      images={localizedImages}
      labels={Object.fromEntries(Object.entries(copy).map(([key, value]) => [key, t(value)]))}
    />
  );
}
