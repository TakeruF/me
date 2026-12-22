import { localize, localizedMetadata, type Locale } from "@/lib/i18n";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { ProductStory } from "@/components/product-story";
import { ResourceLink } from "@/components/resource-link";
import { ScreenshotGallery } from "@/components/screenshot-gallery";
import { productStories } from "@/lib/product-stories";
import { ProductVisual } from "@/components/product-visual";
import { products, findProduct, hasDetailPage, productPath, productHref } from "@/lib/products";

export const dynamicParams = false;
export function generateStaticParams() {
  return products.filter(hasDetailPage).map(({ slug }) => ({ slug }));
}
type Props = { params: Promise<{ lang: Locale; slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, lang: locale } = await params;
  const product = findProduct(slug, locale);
  if (!product || !hasDetailPage(product)) notFound();
  if (product.slug === "hanlu")
    return {
      title: "Hanlu",
      alternates: { canonical: "https://hanlu.app/about" },
      robots: { index: false },
    };
  return localizedMetadata(
    locale,
    `${product.name} — Takeru`,
    product.description,
    productPath(product.slug),
  );
}

export default async function ProductPage({ params }: Props) {
  const { slug, lang: locale } = await params;
  const product = findProduct(slug, locale);
  if (!product || !hasDetailPage(product)) notFound();
  if (product.slug === "hanlu") {
    return localize(
      locale,
      <>
        <meta httpEquiv="refresh" content="0;url=https://hanlu.app/about" />
        <main className="wrap">
          <h1>Hanlu</h1>
          <p>
            <a href="https://hanlu.app/about">Hanluの紹介ページを開く →</a>
          </p>
        </main>
      </>,
    );
  }
  const story = productStories[product.slug];
  const facts = story?.facts?.filter((fact) => fact !== product.platforms);
  const gallery = story?.gallery ?? product.gallery;
  const related = products
    .filter(
      (p) =>
        p.category === product.category &&
        p.slug !== product.slug &&
        p.workState !== "hidden" &&
        hasDetailPage(p),
    )
    .slice(0, 3);
  return localize(
    locale,
    <>
      <main id="main">
        <section className="detail-hero wrap">
          <Link className="back-to-work" href="/work">
            <ArrowLeft size={15} aria-hidden="true" /> All work <span>/ {product.category}</span>
          </Link>
          <h1>{product.name}</h1>
          <div className="detail-summary">
            <div>
              <h2>{product.headline}</h2>
              <p>{product.description}</p>
            </div>
            <div className="detail-actions">
              <span className="detail-platform">{product.platforms}</span>
              <a
                className="primary-cta"
                href={product.primary.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {product.primary.label}
                <ArrowUpRight size={18} aria-hidden="true" />
                <span className="sr-only">（新しいタブで開く）</span>
              </a>
              <div className="detail-links">
                {product.links.map((link) => (
                  <ResourceLink locale={locale} key={link.href} {...link} size={13} />
                ))}
              </div>
            </div>
          </div>
        </section>
        {!!facts?.length && (
          <ul className="story-facts wrap">
            {facts.map((fact) => (
              <li key={fact}>{fact}</li>
            ))}
          </ul>
        )}
        {story?.setup && <ProductStory locale={locale} story={{ sections: [story.setup] }} />}
        {story?.intro && (
          <section className="story-intro wrap">
            <h2>{story.intro.title}</h2>
            <p>{story.intro.text}</p>
          </section>
        )}
        {gallery ? (
          <ScreenshotGallery
            locale={locale}
            name={product.name}
            images={gallery}
            comparison={product.slug === "china-rail-mcp"}
          />
        ) : (
          <div className="wrap detail-image">
            <ProductVisual locale={locale} product={product} />
          </div>
        )}
        {story ? (
          <ProductStory locale={locale} story={story} />
        ) : (
          <section className="detail-features wrap" aria-labelledby="features-title">
            <div className="detail-section-label">
              <h2 id="features-title">Features</h2>
            </div>
            <div>
              {product.features.map((feature) => (
                <article className="feature-row" key={feature.title}>
                  <div>
                    <h3>{feature.title}</h3>
                    <p>{feature.text}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}
        <section className="detail-notes wrap" aria-labelledby="notes-title">
          <div>
            <h2 id="notes-title">Good to know</h2>
          </div>
          <ul>
            {product.notes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        </section>
        <section className="detail-start wrap" aria-labelledby="start-title">
          <div>
            <h2 id="start-title">{product.name}</h2>
          </div>
          <a
            className="primary-cta"
            href={product.primary.href}
            target="_blank"
            rel="noopener noreferrer"
          >
            {product.primary.label}
            <ArrowUpRight size={18} aria-hidden="true" />
            <span className="sr-only">（新しいタブで開く）</span>
          </a>
        </section>
        {related.length > 0 && (
          <section className="related-section wrap" aria-labelledby="related-title">
            <div className="section-heading">
              <h2 id="related-title">Related work</h2>
              <Link className="text-link" href="/work">
                All work <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </div>
            <div className="related-grid">
              {related.map((p) => (
                <Link className="related-card" href={productHref(p.slug)} key={p.slug}>
                  <span>
                    {p.name}
                    <ArrowUpRight size={18} aria-hidden="true" />
                  </span>
                  <p>{p.headline}</p>
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>
    </>,
  );
}
