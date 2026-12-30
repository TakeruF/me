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
    intro: "抢先体验 Mac 与小米、vivo、iQOO 手机之间的文件互传。",
    os: "macOS 14 或更高版本", signed: "已通过 Apple 公证",
    arm64: "搭载 M 系列芯片的 Mac", x86_64: "搭载 Intel 处理器的 Mac",
    download: "下载 DMG", which: "不知道选哪个？",
    help: "打开左上角的苹果菜单，选择「关于本机」，查看「芯片」或「处理器」。",
    install: "安装与测试说明",
    setup: "打开 DMG，将 anDrop 拖到「应用程序」文件夹。若已安装，请先退出旧版。",
    xiaomi: "小米同账号兼容模式",
    xiaomiSetup: "手机设为「仅同账号可见」时，也可以试用此模式。请在两台设备上开启蓝牙并接入同一局域网。在 anDrop 的「设置」→「传输」中打开「小米同账号兼容模式」，点「小米账号扫码登录」，用手机扫描此模式专用的二维码。",
    xiaomiProfile: "默认使用平板模式。首次切换到 MacBook 时，请点「申请 MacBook 证书…」，用同一账号再次扫码。原有的账号关联会保留，关闭兼容模式后即可恢复使用。",
    xiaomiReceive: "Mac 每次接收前都会请你确认，文件保存在「下载」文件夹。发送到手机时，请按手机上的提示操作。此模式仍在测试中。",
    suite: "请先完成 vivo 办公套件中的传输。在 anDrop 菜单栏选择「暂停 vivo 办公套件…」并确认，套件连接会暂时断开。暂停不限时，传输结束后也不会自动恢复。可在菜单栏选择「恢复 vivo 办公套件…」并确认，或在「设置」→「传输」中点「立即恢复」。退出 anDrop 时，套件会自动恢复。",
    test: "请在同一可信 Wi-Fi 下测试，临时配对码会以明文传输。在手机「互传」中打开连接电脑页面，再在 Mac 上选择手机发送文件。接收时先关闭设备选择窗口，在传输窗口点「允许一次」，再确认接收文件。",
    changes: "改进了 vivo 和 iQOO 的设备发现。华为分享现在每批最多发送 100 个文件，接收时也支持分批传输。",
    note: "vivo 和 iQOO 互传仍在测试中。如果列表里没有手机，可从「设置」的「开发者模式」导出诊断报告。分享前请先检查报告内容。",
    hashes: "校验文件", support: "测试反馈", back: "返回 anDrop",
    wechat: "微信号", copy: "复制微信号", copied: "已复制", manual: "请手动复制",
  },
  ja: {
    title: "anDrop ベータ版をダウンロード",
    intro: "Mac と Xiaomi・vivo・iQOO のスマートフォンでファイルの送受信を試せます。",
    os: "macOS 14 以降", signed: "Apple 公証済み",
    arm64: "M シリーズのチップを搭載した Mac", x86_64: "Intel プロセッサを搭載した Mac",
    download: "DMG をダウンロード", which: "どちらを選べばいい？",
    help: "左上のアップルメニューから「この Mac について」を開き、「チップ」または「プロセッサ」を確認してください。",
    install: "インストールとテスト方法",
    setup: "DMG を開き、anDrop を「アプリケーション」にドラッグします。旧版が起動中の場合は先に終了してください。",
    xiaomi: "Xiaomi アカウント互換モード",
    xiaomiSetup: "スマホが「仅同账号可见」（同じアカウントの端末にのみ表示）でも試せます。両方の端末で Bluetooth をオンにし、同じ LAN に接続します。anDrop の「设置」→「传输」で「小米同账号兼容模式」をオンにし、「小米账号扫码登录」を選びます。専用の QR コードをスマホで読み取ってください。",
    xiaomiProfile: "初期設定はタブレットモードです。初めて MacBook に切り替えるときは「申请 MacBook 证书…」を選び、同じアカウントでもう一度 QR コードを読み取ります。既存のアカウント連携は保持され、互換モードをオフにすると元に戻ります。",
    xiaomiReceive: "Mac では受信のたびに確認画面が開き、許可したファイルは「ダウンロード」に保存されます。スマホに送るときは、スマホ側の案内に従ってください。このモードはテスト中です。",
    suite: "vivo 办公套件での転送を終えてから、anDrop のメニューバーで「暂停 vivo 办公套件…」を選び、確認すると接続が切れます。一時停止に時間制限はなく、転送後も続きます。再開するにはメニューの「恢复 vivo 办公套件…」で確認するか、設定の「传输」で「立即恢复」を押してください。anDrop を終了すると自動で復帰します。",
    test: "一時ペアリングコードは平文で送信されます。信頼できる同じ Wi-Fi に接続し、スマホの「互传」で PC 接続画面を開き、Mac から送信先を選んでください。受信時は送信先一覧を閉じ、転送画面で一度だけ許可してからファイルを確認します。",
    changes: "vivo・iQOO の検出条件を見直しました。华为分享では一度に選んだファイルを最大100件ずつに分けて送信し、分割受信にも対応しました。",
    note: "vivo・iQOO での実機確認はまだ完了していません。送信先にスマホが出ない場合は、設定の開発者モードから診断レポートを書き出し、内容を確認してから共有してください。",
    hashes: "ファイルの検証", support: "フィードバック", back: "anDrop に戻る",
    wechat: "WeChat ID", copy: "WeChat ID をコピー", copied: "コピーしました", manual: "手動でコピーしてください",
  },
  en: {
    title: "Download anDrop Beta",
    intro: "Try sharing files between your Mac and a Xiaomi, vivo or iQOO phone.",
    os: "macOS 14 or later", signed: "Notarized by Apple",
    arm64: "For Macs with an M-series chip", x86_64: "For Macs with an Intel processor",
    download: "Download DMG", which: "Which version do I need?",
    help: "Choose About This Mac from the Apple menu in the top left and look for Chip or Processor.",
    install: "Installation and testing",
    setup: "Quit any earlier version, open the DMG and drag anDrop into Applications.",
    xiaomi: "Xiaomi account compatibility mode",
    xiaomiSetup: "You can try this mode when your phone is visible only to devices on the same Xiaomi account. Turn on Bluetooth and connect both devices to the same local network. In anDrop, open Settings → Transfers and turn on Xiaomi account compatibility mode. Choose Sign in with Xiaomi and scan the separate QR code with your phone.",
    xiaomiProfile: "The default profile is a tablet. To switch to MacBook for the first time, choose Request MacBook certificate… and scan again with the same account. Turning off compatibility mode restores your existing account link.",
    xiaomiReceive: "Your Mac asks you to approve each incoming transfer and saves accepted files in Downloads. When sending to your phone, follow the prompts on the phone. Testing is still in progress.",
    suite: "Finish any transfers in vivo Office Kit first. Choose Pause vivo Office Kit… in anDrop’s menu bar and confirm to disconnect it. It stays paused even after transfers finish. To reconnect, choose Resume vivo Office Kit… and confirm, or click Resume Now in Settings → Transfers. Quitting anDrop also restores the connection service.",
    test: "Use the same trusted Wi-Fi network. The temporary pairing code is sent in plain text. To send, open the PC connection screen in vivo Share and select the phone on your Mac. To receive, close the recipient picker, choose Allow Once in Transfers, then confirm the files.",
    changes: "This build improves discovery for vivo and iQOO phones. Huawei Share sends up to 100 files per batch and can receive transfers in multiple batches.",
    note: "Testing on vivo and iQOO phones is still in progress. If your phone is missing from the list, export a diagnostic report from Developer Mode in Settings. Review it before sharing.",
    hashes: "Verify files", support: "Beta feedback", back: "Back to anDrop",
    wechat: "WeChat ID", copy: "Copy WeChat ID", copied: "Copied", manual: "Please copy manually",
  },
  ko: {
    title: "anDrop 베타 다운로드",
    intro: "Mac과 Xiaomi, vivo 또는 iQOO 휴대폰 사이에서 파일을 주고받아 보세요.",
    os: "macOS 14 이상", signed: "Apple 공증 완료",
    arm64: "M 시리즈 칩이 탑재된 Mac", x86_64: "Intel 프로세서가 탑재된 Mac",
    download: "DMG 다운로드", which: "어떤 버전을 선택해야 하나요?",
    help: "왼쪽 상단의 Apple 메뉴에서 ‘이 Mac에 관하여’를 열고 칩 또는 프로세서를 확인하세요.",
    install: "설치 및 테스트 방법",
    setup: "이전 버전을 종료한 후 DMG를 열고 anDrop을 응용 프로그램 폴더로 드래그하세요.",
    xiaomi: "Xiaomi 계정 호환 모드",
    xiaomiSetup: "휴대폰이 같은 Xiaomi 계정의 기기에만 표시되도록 설정되어 있어도 이 모드를 사용해 볼 수 있습니다. 두 기기에서 Bluetooth를 켜고 같은 로컬 네트워크에 연결하세요. anDrop의 Settings → Transfers에서 Xiaomi account compatibility mode를 켜세요. Sign in with Xiaomi를 선택하고 휴대폰으로 전용 QR 코드를 스캔하세요.",
    xiaomiProfile: "기본 프로필은 태블릿입니다. 처음 MacBook으로 전환할 때는 Request MacBook certificate…를 선택하고 같은 계정으로 QR 코드를 한 번 더 스캔하세요. 기존 계정 연결 정보는 유지되며 호환 모드를 끄면 원래 연결이 복원됩니다.",
    xiaomiReceive: "Mac에서는 파일을 받을 때마다 확인을 요청하고, 수락한 파일을 다운로드 폴더에 저장합니다. 휴대폰으로 보낼 때는 휴대폰 화면의 안내를 따르세요. 이 모드는 아직 테스트 중입니다.",
    suite: "vivo 오피스 키트에서 진행 중인 전송을 먼저 마치세요. anDrop 메뉴 막대에서 Pause vivo Office Kit…을 선택하고 확인하면 연결이 끊깁니다. 전송이 끝나도 시간 제한 없이 일시 정지가 유지됩니다. 메뉴에서 Resume vivo Office Kit…을 선택하고 확인하거나 설정 → 전송에서 Resume Now를 누르세요. anDrop을 종료하면 서비스가 자동으로 재개됩니다.",
    test: "임시 페어링 코드가 평문으로 전송되므로 신뢰할 수 있는 동일한 Wi-Fi에 연결하세요. 휴대폰의 vivo Share에서 PC 연결 화면을 열고 Mac에서 휴대폰을 선택하세요. 수신할 때는 기기 선택 창을 닫고 전송 창에서 한 번 허용한 다음 파일을 확인하세요.",
    changes: "vivo와 iQOO 기기 검색 조건을 개선했습니다. Huawei Share로 여러 파일을 보낼 때는 최대 100개씩 나누어 전송하며, 여러 묶음으로 나뉜 파일도 받을 수 있습니다.",
    note: "vivo와 iQOO 실기기 테스트는 아직 진행 중입니다. 목록에 휴대폰이 표시되지 않으면 설정의 개발자 모드에서 진단 보고서를 내보내세요. 공유하기 전에 내용을 확인해 주세요.",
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
        <section className={styles.feedback} aria-labelledby="feedback">
          <h2 id="feedback">{text.support}</h2>
          <a href={`mailto:support@takeruf.com?subject=anDrop%20Beta%20${release.build}`}>
            <Mail size={15} aria-hidden="true" />support@takeruf.com
          </a>
          <div className={styles.wechat}>
            <MessagesSquare size={15} aria-hidden="true" />{text.wechat}
            <CopyID value="takeruf" label={text.copy} copied={text.copied} manual={text.manual} />
          </div>
        </section>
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
        <details>
          <summary>{text.install}<ChevronDown size={18} aria-hidden="true" /></summary>
          <p>{text.setup}</p>
          <p>{text.changes}</p>
          <p><strong>{text.xiaomi}</strong><br />{text.xiaomiSetup}</p>
          <p>{text.xiaomiProfile}</p>
          <p>{text.xiaomiReceive}</p>
          <p><strong>vivo / iQOO</strong><br />{text.suite}</p>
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
