import { localize, localizedMetadata, type LocaleProps } from "@/lib/i18n";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { categories, categoryIds, productHref, workProductsFor } from "@/lib/products";

export async function generateMetadata({ params }: LocaleProps): Promise<Metadata> {
  const { lang: locale } = await params;
  return localizedMetadata(
    locale,
    "All work — Takeru",
    "日々の道具、語学学習アプリ、開発者ツール、MCP。Takeruがつくるプロダクトを紹介します。",
    "/work",
  );
}

export default async function WorkPage({ params }: LocaleProps) {
  const { lang: locale } = await params;
  const workProducts = workProductsFor(locale);
  return localize(
    locale,
    <>
      <main id="main">
        <section className="catalog-hero wrap">
          <h1>All work</h1>
          <p className="catalog-intro">
            日々の道具、語学学習アプリ、開発者ツール、MCP。Takeruがつくるプロダクトを紹介します。
          </p>
          <nav className="category-nav" aria-label="プロダクトカテゴリー">
            {categories.map((category, index) => (
              <a href={`#${categoryIds[index]}`} key={category}>
                {category}
                <span>{workProducts.filter((p) => p.category === category).length}</span>
              </a>
            ))}
          </nav>
        </section>
        {categories.map((category, index) => (
          <section
            className="catalog-section wrap"
            id={categoryIds[index]}
            key={category}
            aria-labelledby={`title-${categoryIds[index]}`}
          >
            <div className="section-heading">
              <h2 id={`title-${categoryIds[index]}`}>{category}</h2>
            </div>
            <div className="catalog-list">
              {workProducts
                .filter((p) => p.category === category)
                .map((product) => {
                  const underDevelopment = product.workState === "under-development";
                  const content = (
                    <>
                      <div className="catalog-row-copy">
                        <h3>{product.name}</h3>
                        <p>{product.headline}</p>
                      </div>
                      <div className="catalog-row-meta">
                        {underDevelopment && (
                          <span className="development-badge">UNDER DEVELOPMENT</span>
                        )}
                        <span className="catalog-platform">{product.platforms}</span>
                        {!underDevelopment && <ArrowUpRight size={21} aria-hidden="true" />}
                      </div>
                    </>
                  );

                  return underDevelopment ? (
                    <article key={product.slug} className="catalog-row is-under-development">
                      {content}
                    </article>
                  ) : (
                    <Link href={productHref(product.slug)} key={product.slug} className="catalog-row">
                      {content}
                    </Link>
                  );
                })}
            </div>
          </section>
        ))}
      </main>
    </>,
  );
}
