import { localeNames, locales, t } from "@/lib/i18n";
import { categories, productHref, workProducts, type Product } from "@/lib/products";

export const dynamic = "force-static";

const origin = "https://takeruf.com";
const englishUrl = (href: string) =>
  href.startsWith("/") ? `${origin}/en${href === "/" ? "" : href}` : href;
const text = (value: string) => t(value, "en").replace(/\s+/g, " ").trim();
const link = (label: string, href: string, description?: string) =>
  `- [${text(label)}](${englishUrl(href)})${description ? `: ${text(description)}` : ""}`;

function productLink(product: Product) {
  const underDevelopment = product.workState === "under-development";
  return link(
    product.name,
    underDevelopment ? product.primary.href : productHref(product.slug),
    `${underDevelopment ? "Under development. " : ""}${text(product.description)}`,
  );
}

export function GET() {
  const published = workProducts.filter(p => p.workState !== "under-development");
  const developing = workProducts.filter(p => p.workState === "under-development");
  const sections = [
    "# Takeru — Developer & Product Builder",
    "> Portfolio and product information for Takeru, an independent student developer in Tokyo building web, mobile and AI tools.",
    "This site introduces products and hosts selected usage guides, release notes and legal documents. Applications and downloads may be hosted on separate official sites. Follow the linked product pages for current platforms, requirements, availability and limitations.",
    "This index is in English. Product pages and site-owned documents are available in English, Japanese, Simplified Chinese and Korean under /en, /ja, /zh and /ko. External sites may offer different languages.",
    [
      "## Site and languages",
      "",
      ...locales.map(locale => link(localeNames[locale], `${origin}/${locale}`, `${locale} homepage`)),
      link("All work", "/work", "Complete public product catalog, grouped by category."),
      link("GitHub profile", "https://github.com/TakeruF", "Source repositories and project documentation."),
    ].join("\n"),
    ...categories.map(category => [
      `## ${category}`,
      "",
      ...published.filter(p => p.category === category).map(productLink),
    ].join("\n")),
    [
      "## Documentation and policies",
      "",
      ...published.flatMap(product => product.links
        .filter(resource => resource.internal)
        .map(resource => link(`${text(product.name)} — ${text(resource.label)}`, resource.href))),
      link("Token Meter — Claude sign-in guide", "/projects/token-meter/claude-sign-in", "Manual sign-in setup and troubleshooting."),
    ].join("\n"),
    [
      "## Source code and setup",
      "",
      ...published.flatMap(product => [product.primary, ...product.links]
        .filter(resource => {
          const url = new URL(resource.href, origin);
          return url.hostname === "github.com" && !url.pathname.includes("/releases");
        })
        .map(resource => link(`${text(product.name)} — ${text(resource.label)}`, resource.href))),
    ].join("\n"),
    [
      "## Projects under development",
      "",
      "These projects are listed as under development in the public catalog. Consult their own sites or repositories for current status.",
      "",
      ...developing.map(productLink),
    ].join("\n"),
  ];

  return new Response(`${sections.join("\n\n")}\n`, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
