import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft, BadgeCheck, ChevronDown, Download, Mail, MessagesSquare } from "lucide-react";
import { localizedMetadata, type LocaleProps } from "@/lib/i18n";
import release from "@/lib/androp-beta.json";
import CopyID from "./copy-id";
import styles from "./beta.module.css";

const path = "/projects/androp/beta";
const copy = {
  zh: {
    title: "下载 anDrop 测试版",
    intro: "抢先体验 Mac 与 vivo、iQOO 手机之间的文件互传。",
    os: "macOS 14 或更高版本", signed: "已通过 Apple 公证",
    arm64: "搭载 M 系列芯片的 Mac", x86_64: "搭载 Intel 处理器的 Mac",
    download: "下载 DMG", which: "不知道选哪个？",
    help: "打开左上角的苹果菜单，选择「关于本机」，查看「芯片」或「处理器」。",
    install: "安装与测试说明",
    setup: "打开 DMG，将 anDrop 拖到「应用程序」文件夹。若已安装，请先退出旧版。",
    suite: "如果 Mac 上装了 vivo 办公套件，请等套件传输完成后，在 anDrop 菜单栏或「设置」→「传输」中点「暂停」。套件会暂时断开连接。可随时点「立即恢复」。闲置 5 分钟、传输结束 1 分钟后或退出 anDrop 时，套件会自动恢复。",
    test: "请在同一可信 Wi-Fi 下测试，临时配对码会以明文传输。在手机「互传」中打开连接电脑页面，再在 Mac 上选择手机发送文件。接收时先关闭设备选择窗口，在传输窗口点「允许一次」，再确认接收文件。",
    note: "vivo 和 iQOO 互传仍在测试中，尚未完成真机验证。遇到问题时，可在「设置」的「开发者模式」中导出脱敏日志。",
    hashes: "校验文件", support: "测试反馈", back: "返回 anDrop",
    wechat: "微信号", copy: "复制微信号", copied: "已复制", manual: "请手动复制",
  },
  ja: {
    title: "anDrop ベータ版をダウンロード",
    intro: "Mac と vivo・iQOO のスマートフォンでファイルの送受信を試せます。",
    os: "macOS 14 以降", signed: "Apple 公証済み",
    arm64: "M シリーズのチップを搭載した Mac", x86_64: "Intel プロセッサを搭載した Mac",
    download: "DMG をダウンロード", which: "どちらを選べばいい？",
    help: "左上のアップルメニューから「この Mac について」を開き、「チップ」または「プロセッサ」を確認してください。",
    install: "インストールとテスト方法",
    setup: "DMG を開き、anDrop を「アプリケーション」にドラッグします。旧版が起動中の場合は先に終了してください。",
    suite: "vivo 办公套件をお使いの場合は、転送を終えてから anDrop のメニューバーか設定の「传输」で「暂停」を選びます。接続が一時的に切れますが、「立即恢复」でいつでも再開できます。5 分間操作しなかったとき、転送終了から 1 分後、anDrop の終了時にも自動で復帰します。",
    test: "一時ペアリングコードは平文で送信されます。信頼できる同じ Wi-Fi に接続し、スマホの「互传」で PC 接続画面を開き、Mac から送信先を選んでください。受信時は送信先一覧を閉じ、転送画面で一度だけ許可してからファイルを確認します。",
    note: "vivo・iQOO での実機確認はまだ完了していません。問題が発生したら設定の開発者モードから匿名化したログを書き出せます。",
    hashes: "ファイルの検証", support: "フィードバック", back: "anDrop に戻る",
    wechat: "WeChat ID", copy: "WeChat ID をコピー", copied: "コピーしました", manual: "手動でコピーしてください",
  },
  en: {
    title: "Download anDrop Beta",
    intro: "Try sending files between your Mac and a vivo or iQOO phone.",
    os: "macOS 14 or later", signed: "Notarized by Apple",
    arm64: "For Macs with an M-series chip", x86_64: "For Macs with an Intel processor",
    download: "Download DMG", which: "Which version do I need?",
    help: "Choose About This Mac from the Apple menu in the top left and look for Chip or Processor.",
    install: "Installation and testing",
    setup: "Quit any earlier version, open the DMG and drag anDrop into Applications.",
    suite: "Using vivo Office Kit? Finish any transfers in Office Kit first. Choose Pause in anDrop’s menu bar or in Settings → Transfers to disconnect Office Kit temporarily. Choose Resume Now to restore it, or let it resume automatically after 5 idle minutes, 1 minute after a transfer, or when you quit anDrop.",
    test: "Use the same trusted Wi-Fi network. The temporary pairing code is sent in plain text. To send, open the PC connection screen in vivo Share and select the phone on your Mac. To receive, close the recipient picker, choose Allow Once in Transfers, then confirm the files.",
    note: "Transfers with vivo and iQOO phones still need testing on real devices. If something goes wrong, export a redacted log from Developer Mode in Settings.",
    hashes: "Verify files", support: "Beta feedback", back: "Back to anDrop",
    wechat: "WeChat ID", copy: "Copy WeChat ID", copied: "Copied", manual: "Please copy manually",
  },
  ko: {
    title: "anDrop 베타 다운로드",
    intro: "Mac과 vivo 또는 iQOO 휴대폰 사이에서 파일을 주고받아 보세요.",
    os: "macOS 14 이상", signed: "Apple 공증 완료",
    arm64: "M 시리즈 칩이 탑재된 Mac", x86_64: "Intel 프로세서가 탑재된 Mac",
    download: "DMG 다운로드", which: "어떤 버전을 선택해야 하나요?",
    help: "왼쪽 상단의 Apple 메뉴에서 ‘이 Mac에 관하여’를 열고 칩 또는 프로세서를 확인하세요.",
    install: "설치 및 테스트 방법",
    setup: "이전 버전을 종료한 후 DMG를 열고 anDrop을 응용 프로그램 폴더로 드래그하세요.",
    suite: "vivo 오피스 키트를 사용 중이라면 먼저 진행 중인 전송을 마치세요. anDrop 메뉴 막대나 설정 → 전송에서 Pause를 누르면 키트 연결이 잠시 끊깁니다. Resume Now를 눌러 바로 복원할 수 있습니다. 5분 동안 사용하지 않거나 전송이 끝난 지 1분이 지나거나 anDrop을 종료하면 자동으로 복원됩니다.",
    test: "임시 페어링 코드가 평문으로 전송되므로 신뢰할 수 있는 동일한 Wi-Fi에 연결하세요. 휴대폰의 vivo Share에서 PC 연결 화면을 열고 Mac에서 휴대폰을 선택하세요. 수신할 때는 기기 선택 창을 닫고 전송 창에서 한 번 허용한 다음 파일을 확인하세요.",
    note: "vivo 및 iQOO 실기기에서의 테스트는 아직 완료되지 않았습니다. 문제가 발생하면 설정의 개발자 모드에서 개인정보를 제외한 로그를 내보낼 수 있습니다.",
    hashes: "파일 확인", support: "베타 피드백", back: "anDrop으로 돌아가기",
    wechat: "WeChat ID", copy: "WeChat ID 복사", copied: "복사됨", manual: "직접 복사해 주세요",
  },
};

export async function generateMetadata({ params }: LocaleProps): Promise<Metadata> {
  const { lang } = await params;
  const text = copy[lang];
  const meta = localizedMetadata(lang, text.title, text.intro, path);
  return {
    ...meta,
    robots: { index: false, follow: false },
    alternates: { ...meta.alternates, languages: { ...meta.alternates.languages, "x-default": "/zh" + path } },
  };
}

export default async function Beta({ params }: LocaleProps) {
  const { lang } = await params;
  const text = copy[lang];
  return (
    <main id="main" className={styles.page}>
      <div className={styles.hero}>
        <div className={styles.mark}>
          <svg aria-hidden="true" viewBox="0 0 760 126" fill="none">
            <path d="M3 68C84 10 174 132 229 83C258 56 221 34 212 61C199 104 292 95 348 59M411 64C459 29 505 31 552 67S646 115 726 36" />
            <g transform="translate(708 14) rotate(-8 20 20)">
              <path d="m1 14 42-12-13 39-10-17Z" fill="currentColor" />
              <path d="m20 24 23-22-29 19Z" fill="#fff" opacity=".85" />
              <path d="m14 21 6 3-5 9Z" fill="currentColor" />
            </g>
          </svg>
          <Image src="/brand/androp.png" alt="" width={100} height={100} unoptimized />
        </div>
        <h1>anDrop <span>Beta</span></h1>
        <p className={styles.intro}>{text.intro}</p>
        <div className={styles.meta}>
          <span>{release.version} ({release.build})</span>
          <span>{text.os}</span>
          <span><BadgeCheck size={16} aria-hidden="true" />{text.signed}</span>
        </div>
      </div>
      <div className={styles.options}>
        {release.packages.map(({ name, arch, bytes }) => {
          const file = `anDrop-${release.version}-${release.build}-${arch}.dmg`;
          const silicon = arch === "arm64";
          return (
            <section className={styles.option} key={arch}>
              <div className={styles.chip} aria-hidden="true" data-arch={arch}>
                <span>{silicon ? "M" : "intel"}</span>
              </div>
              <div className={styles.description}>
                <h2>{name}</h2>
                <p>{silicon ? text.arm64 : text.x86_64}</p>
              </div>
              <a className={styles.download} href={`/downloads/androp/${file}`} download={file}
                aria-label={`${text.download} · ${name} (${arch})`}>
                <Download size={18} aria-hidden="true" />{text.download}
                <span>{(bytes / 1000000).toFixed(1)} MB</span>
              </a>
            </section>
          );
        })}
      </div>
      <p className={styles.help}><strong>{text.which}</strong>{" "}{text.help}</p>
      <div className={styles.more}>
        <section className={styles.feedback} aria-labelledby="feedback">
          <h2 id="feedback">{text.support}</h2>
          <a href={`mailto:support@takeruf.com?subject=anDrop%20Beta%20${release.build}`}>
            <Mail size={17} aria-hidden="true" />support@takeruf.com
          </a>
          <div className={styles.wechat}>
            <MessagesSquare size={17} aria-hidden="true" />{text.wechat}
            <CopyID value="takeruf" label={text.copy} copied={text.copied} manual={text.manual} />
          </div>
        </section>
        <details>
          <summary>{text.install}<ChevronDown size={18} aria-hidden="true" /></summary>
          <p>{text.setup}</p>
          <p>{text.suite}</p>
          <p>{text.test}</p>
          <p>{text.note}</p>
        </details>
        <details>
          <summary>{text.hashes} <span>SHA-256</span><ChevronDown size={18} aria-hidden="true" /></summary>
          {release.packages.map(({ name, sha256 }) => <p key={name}>{name}<code>{sha256}</code></p>)}
        </details>
        <div className={styles.links}>
          <Link href={`/${lang}/projects/androp`}><ArrowLeft size={15} aria-hidden="true" />{text.back}</Link>
        </div>
      </div>
    </main>
  );
}
