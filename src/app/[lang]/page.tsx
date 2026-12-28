import { type LocaleProps, type Locale, localizedMetadata, localize, t } from "@/lib/i18n";
import { perAppScreenshot } from "@/lib/products";
import Link from "next/link";
import Image from "@/components/responsive-image";
import { ArrowDown, ArrowUpRight, ArrowRight, Layers3, Mail, TrainFront } from "lucide-react";

function featuredProjects(locale: Locale) {
  const perAppList = perAppScreenshot(locale, "list", "アプリごとの表示言語を一覧で確認");
  return [
    {
      name: "Nagi",
      headline: "タブを整えて、ブラウジングを穏やかに。",
      description:
        "Androidスマートフォンとタブレット向けのワークスペースブラウザ。スマートフォンでは下部アドレスバー、広い画面ではサイドバーを使い、Space・分割表示・コマンドバーでブラウジングを整理できます。",
      platforms: ["Android 8.0+", "1.7.1"],
      url: "/projects/nagi",
      image: "/projects/nagi-tablet.webp",
      alt: "タブレットで2つのページを並べて表示するNagi",
      width: 2560,
      height: 1440,
      links: [
        {
          label: "Google Play",
          url: "https://play.google.com/store/apps/details?id=com.takeruf.nagi",
        },
        {
          label: "GitHub",
          url: "https://github.com/TakeruF/android-tab-browser",
        },
      ],
    },
    {
      name: "Per-App Language",
      headline: "このアプリは、この言語で。",
      description:
        "Androidの設定に出てこないアプリも、Shizukuで個別に言語を変更。機種変更のときは、言語設定をまとめて引き継げます。",
      platforms: ["Android 13+", "Shizuku", "1.1.0"],
      url: "/projects/per-app-language",
      image: perAppList.src,
      alt: "Per-App Languageのアプリ一覧と、それぞれに設定された表示言語",
      width: perAppList.width,
      height: perAppList.height,
      links: [
        {
          label: "Google Play",
          url: "https://play.google.com/store/apps/details?id=com.takeruf.perapplocale",
        },
        {
          label: "GitHub",
          url: "https://github.com/TakeruF/android-perapp-language-selector",
        },
      ],
    },
    {
      name: "anDrop",
      headline: "Xiaomiも、OPPOも、Huaweiも。Macと直接ファイル共有。",
      description:
        "対応スマートフォン・タブレットの標準の共有機能で、Macとファイルを双方向に送受信。スマホ側の追加アプリやアカウント登録は不要です。ファイルは同じWi-Fiの中で直接届きます。",
      platforms: ["macOS 14+", "Apple Silicon", "1.4.0"],
      url: "/projects/androp",
      image: `/projects/androp-140-recipients-${locale === "zh" ? "zh" : "en"}.webp`,
      alt: "MacのanDropで、Huawei・OPPO・Xiaomiのスマートフォンから送信先を選ぶ画面。",
      width: 1600,
      height: 1000,
      links: [
        {
          label: "Download",
          url: "https://github.com/TakeruF/androp/releases/latest",
        },
        { label: "GitHub", url: "https://github.com/TakeruF/androp" },
      ],
    },
    {
      name: "Token Meter",
      headline: "AIの使用量を、ひと目で。",
      description:
        "Claude Code、Codex、Copilot CLI、Antigravity CLI、Kimi Code CLI、ZCodeの利用状況を可視化。日々の使用量からレート制限まで、ネイティブアプリで確認。",
      platforms: ["macOS 14+", "1.4.2"],
      url: "/projects/token-meter",
      image: "/projects/token-meter.webp",
      alt: "Token Meterのメニューバーとウィジェットに表示されたClaude CodeとCodexの使用量",
      width: 2880,
      height: 1800,
      links: [
        {
          label: "Download",
          url: "https://github.com/TakeruF/token_meter/releases/latest",
        },
        { label: "GitHub", url: "https://github.com/TakeruF/token_meter" },
      ],
    },
    {
      name: "Hanlu",
      headline: "中国語を、毎日の習慣に。",
      description:
        "HSK単語、クイズ、音声で学ぶ中国語アプリ。学習の記録はデバイスを越えて、いつもの続きから。",
      platforms: ["Web", "iOS / Android 2.0.0"],
      url: "https://hanlu.app/about",
      image: "/projects/hanlu.webp",
      alt: "Hanluの学習統計を表示したパソコン、タブレット、スマートフォン",
      width: 2880,
      height: 1800,
      links: [
        { label: "Web app", url: "https://hanlu.app/learn" },
        {
          label: "App Store",
          url: "https://apps.apple.com/jp/app/hanlu/id6760371605",
        },
        {
          label: "Google Play",
          url: "https://play.google.com/store/apps/details?id=com.hanlu.app",
        },
      ],
    },
    {
      name: "Hanlu Dict",
      headline: "調べた中国語を、そのまま覚える。",
      description:
        "日本語・簡体字・ピンインからすぐ引ける中国語辞書。意味、発音、例文、HSKレベルを確認し、気になった語はHanluで復習できます。",
      platforms: ["Web", "iOS 1.0.4", "Android 1.0.6"],
      url: "https://dict.hanlu.app/about",
      image: "/projects/hanlu-dict.webp",
      alt: "Hanlu Dictを表示するパソコン、タブレット、スマートフォン",
      width: 2880,
      height: 1800,
      links: [
        { label: "Web dictionary", url: "https://dict.hanlu.app" },
        {
          label: "App Store",
          url: "https://apps.apple.com/jp/app/hanlu-dict/id6776096856",
        },
        {
          label: "Google Play",
          url: "https://play.google.com/store/apps/details?id=com.hanlu.dict",
        },
      ],
    },
  ];
}

const openSource = [
  {
    name: "China Rail MCP",
    description: "中国鉄道12306の公式情報へ。駅・時刻表・運賃・空席・停車駅を読み取り専用で検索。",
    icon: TrainFront,
    repo: "china-rail-mcp",
  },
  {
    name: "Japan Rail MCP",
    description:
      "新幹線を中心に日本の鉄道を検索。駅カタログに加え、駅すぱあとAPIキーで時刻表や運賃を取得。",
    icon: TrainFront,
    repo: "japan-rail-mcp",
    underDevelopment: true,
  },
  {
    name: "MCP Mail Core",
    description:
      "Gmail・QQ Mail・iCloud Mail連携のための、安全性を重視したマルチアカウント対応メール基盤。",
    icon: Mail,
    repo: "mcp-mail-core",
  },
  {
    name: "Silkroad MCP",
    description:
      "アジアのサービスやデバイスとAIをつなぐ、MCPサーバー・再利用可能な部品・テンプレートのカタログ。",
    icon: Layers3,
    repo: "silkroad-mcp",
  },
];

function ExternalLink({
  locale,
  href,
  children,
  className = "",
}: {
  locale: Locale;
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  return localize(
    locale,
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
      <ArrowUpRight size={16} aria-hidden="true" />
      <span className="sr-only">（新しいタブで開く）</span>
    </a>,
  );
}

const description =
  "東京を拠点にWeb・モバイル・AIのプロダクトをつくる学生開発者、Takeruのポートフォリオ。Hanlu、Token Meter、Furigana Keyboard、Per-App Languageとオープンソースの取り組み。";
export async function generateMetadata({ params }: LocaleProps) {
  return localizedMetadata(
    (await params).lang,
    "Takeru — Developer & Product Builder",
    description,
    "/",
  );
}

export default async function Page({ params }: LocaleProps) {
  const { lang: locale } = await params;
  const projects = featuredProjects(locale);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Takeru",
    url: `https://takeruf.com/${locale}`,
    jobTitle: {
      en: "Student Developer & Product Builder",
      ja: "学生開発者・プロダクトビルダー",
      zh: "学生开发者与产品构建者",
      ko: "학생 개발자 · 프로덕트 빌더",
    }[locale],
    description: t(description, locale),
    sameAs: ["https://github.com/TakeruF"],
    homeLocation: { "@type": "City", name: "Tokyo, Japan" },
  };

  return localize(
    locale,
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <main id="main">
        <section className="hero wrap" aria-labelledby="hero-title">
          <div className="tokyo-sticker" aria-hidden="true">
            <span>Tokyo.</span>
            <Image
              src="/brand/tokyo-tower.webp"
              alt=""
              width={600}
              height={900}
              loading="eager"
              fetchPriority="high"
            />
          </div>
          <h1 id="hero-title" lang="en">
            Curiosity,
            <br />
            made <em>useful.</em>
          </h1>
          <div className="hero-copy">
            <p className="intro-name">Hi, I’m Takeru.</p>
            <p className="hero-lead">東京を拠点に、Web・モバイル・AIのプロダクトをつくる学生開発者。</p>
            <a className="work-jump" href="#work">
              Explore my work <ArrowDown size={16} aria-hidden="true" />
            </a>
          </div>
        </section>
        <section className="work-section wrap" id="work" aria-labelledby="work-title">
          <div className="section-heading">
            <h2 id="work-title">Selected work</h2>
            <Link className="text-link" href="/work">
              All work <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <div className="project-grid">
            {projects.map((project, index) => (
              <article className="project" key={project.name}>
                <Link className="project-visual" href={project.url} aria-label={project.name}>
                  <Image
                    className={project.name === "Per-App Language" ? "phone-shot" : "desktop-screenshot"}
                    src={project.image}
                    alt={project.alt}
                    width={project.width}
                    height={project.height}
                    sizes="(max-width: 700px) 92vw, (max-width: 1120px) 44vw, 480px"
                    loading={index === 0 ? "eager" : "lazy"}
                  />
                  <span className="visual-arrow">
                    <ArrowUpRight size={18} aria-hidden="true" />
                  </span>
                </Link>
                <div className="project-info">
                  <div className="project-title-row">
                    <h3>
                      <Link href={project.url}>{project.name}</Link>
                    </h3>
                    <span className="platform-label">{project.platforms.join(" · ")}</span>
                  </div>
                  <p className="project-headline">{project.headline}</p>
                  <p className="project-description">{project.description}</p>
                  <div className="project-links">
                    {project.links.map((link) => (
                      <ExternalLink locale={locale} href={link.url} key={link.label}>
                        {link.label}
                      </ExternalLink>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
        <section className="open-section" id="open-source" aria-labelledby="open-title">
          <div className="wrap open-layout">
            <div className="open-intro">
              <h2 id="open-title">Open source</h2>
              <p>
                AIと、ふだん使う世界をつなぐ。
                <br />
                鉄道、メール、アジアのサービス。
                <br />
                実用的な連携をオープンソースで。
              </p>
              <ExternalLink
                locale={locale}
                href="https://github.com/TakeruF?tab=repositories"
                className="text-link"
              >
                Explore GitHub
              </ExternalLink>
            </div>
            <div className="repo-list">
              {openSource.map((repo) => {
                const content = (
                  <>
                    <span className="repo-icon">
                      <repo.icon size={22} strokeWidth={1.5} aria-hidden="true" />
                    </span>
                    <div className="repo-copy">
                      <h3>{repo.name}</h3>
                      <p>{repo.description}</p>
                    </div>
                    {repo.underDevelopment ? (
                      <span className="development-badge">UNDER DEVELOPMENT</span>
                    ) : (
                      <ArrowUpRight className="repo-arrow" size={22} aria-hidden="true" />
                    )}
                  </>
                );

                return repo.underDevelopment ? (
                  <article key={repo.repo} className="repo-row is-under-development">
                    {content}
                  </article>
                ) : (
                  <Link key={repo.repo} className="repo-row" href={`/projects/${repo.repo}`}>
                    {content}
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
        <section className="about-section wrap" id="about" aria-labelledby="about-title">
          <div className="about-copy">
            <h2 id="about-title">About</h2>
            <p>
              語学を学ぶためのアプリ、開発を支えるツール、AIを日常に取り入れる仕組み。自分の好奇心から出発して、誰かの毎日に役立つプロダクトをつくっています。
            </p>
            <div className="about-signature">
              <span className="signature">Takeru</span>
              <span>
                Student developer
                <br />& product builder in Tokyo
              </span>
            </div>
          </div>
          <div className="toolbox">
            {[
              ["Mobile", "Swift / SwiftUI / Kotlin / Android / Jetpack Compose"],
              ["Web", "TypeScript / React / Next.js"],
              ["AI & Backend", "Python / MCP / Supabase"],
              ["Infrastructure", "Vercel / EdgeOne"],
            ].map(([title, tools]) => (
              <div className="toolbox-row" key={title}>
                <div>
                  <h3>{title}</h3>
                  <p>{tools}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </>,
  );
}
