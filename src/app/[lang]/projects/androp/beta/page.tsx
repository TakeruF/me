import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft, BadgeCheck, ChevronDown, Download, FileText, Mail, MessagesSquare } from "lucide-react";
import { localizedMetadata, type LocaleProps } from "@/lib/i18n";
import release from "@/lib/androp-beta.json";
import CopyID from "./copy-id";
import styles from "./beta.module.css";

const path = "/projects/androp/beta";
const copy = {
  zh: {
    title: "下载 anDrop 测试版",
    intro: "抢先体验 Mac 与小米、vivo、iQOO、华为手机之间的文件互传。",
    os: "macOS 14 或更高版本", signed: "已通过 Apple 公证",
    arm64: "搭载 M 系列芯片的 Mac", x86_64: "搭载 Intel 处理器的 Mac",
    download: "下载 DMG", which: "不知道选哪个？",
    help: "打开左上角的苹果菜单，选择「关于本机」，查看「芯片」或「处理器」。",
    install: "安装与测试说明",
    setup: "打开 DMG，将 anDrop 拖到「应用程序」文件夹。若已安装，请先退出旧版。",
    xiaomi: "小米账号",
    xiaomiSetup: "更新后，无论之前用哪种方式登录，都需要重新扫码一次。请在两台设备上开启蓝牙并连接同一局域网，在 anDrop 的「设置」→「传输」→「小米账号」中点「关联账号」，用手机扫码确认。之后会保持登录，无需切换模式。",
    xiaomiProfile: "「同账号」和「访客」设备会出现在同一个发送列表中。登录后，小米互传仅接收同账号设备发来的文件。自动接收和保存位置沿用 anDrop 的设置。",
    xiaomiReceive: "默认使用平板身份。只有在「设备身份」中申请 MacBook 证书时，才需要用同一账号再扫码一次。发往手机时，请按手机上的提示操作。",
    suite: "请先完成 vivo 办公套件中的传输。在 anDrop 菜单栏选择「暂停 vivo 办公套件…」并确认，套件连接会暂时断开。暂停不限时，传输结束后也不会自动恢复。可在菜单栏选择「恢复 vivo 办公套件…」并确认，或在「设置」→「传输」中点「立即恢复」。退出 anDrop 时，套件会自动恢复。",
    test: "请在同一可信 Wi-Fi 下测试，临时配对码会以明文传输。在手机「互传」中打开连接电脑页面，再在 Mac 上选择手机发送文件。接收时先关闭设备选择窗口，在传输窗口点「允许一次」，再确认接收文件。",
    changes: "从 Mac 发往 vivo 或 iQOO 时，anDrop 能识别更多连接响应格式。为改善 HarmonyOS 4.2 上的设备发现，华为分享新增了对部分旧版广播格式的支持，并减少了设备列表中的重复项。",
    note: "不同机型的兼容性仍在验证中。若找不到设备或传输失败，请从「设置」的「开发者模式」导出诊断报告。分享前请先检查报告内容。",
    source: "开源许可与源代码",
    sourceApp: "anDrop 主程序采用 GPL-3.0-only 许可。",
    sourceMi: "小米同账号互传使用独立组件 anDropMi，该组件基于 XiaomiInterconnect 修改，采用 AGPL-3.0-only 许可。",
    sourceFree: "本版本对应的完整源代码及构建说明可免费下载。",
    sourceDownload: "下载 {name} 源代码", licenses: "查看开源许可",
    hashes: "校验文件", support: "测试反馈", back: "返回 anDrop",
    wechat: "微信号", copy: "复制微信号", copied: "已复制", manual: "请手动复制",
  },
  ja: {
    title: "anDrop ベータ版をダウンロード",
    intro: "Mac と Xiaomi・vivo・iQOO・Huawei のスマートフォンでファイルの送受信を試せます。",
    os: "macOS 14 以降", signed: "Apple 公証済み",
    arm64: "M シリーズのチップを搭載した Mac", x86_64: "Intel プロセッサを搭載した Mac",
    download: "DMG をダウンロード", which: "どちらを選べばいい？",
    help: "左上のアップルメニューから「この Mac について」を開き、「チップ」または「プロセッサ」を確認してください。",
    install: "インストールとテスト方法",
    setup: "DMG を開き、anDrop を「アプリケーション」にドラッグします。旧版が起動中の場合は先に終了してください。",
    xiaomi: "Xiaomi アカウント",
    xiaomiSetup: "以前のログイン方法にかかわらず、更新後は一度だけ QR コードを読み直してください。両方の端末で Bluetooth をオンにし、同じ LAN に接続します。anDrop の「设置」→「传输」→「小米账号」で「关联账号」を選び、スマホで読み取って承認します。次回からはログイン状態が保持され、モードの切り替えも不要です。",
    xiaomiProfile: "送信先の一覧には「同账号」（同じアカウント）と「访客」（ゲスト）が一緒に表示されます。ログイン中に Xiaomi Share で Mac に送信できるのは、同じアカウントの端末だけです。自動受信と保存先には anDrop の設定が適用されます。",
    xiaomiReceive: "初期設定ではタブレットとして登録されます。「设备身份」で MacBook 証明書の追加を希望する場合だけ、同じアカウントでもう一度スキャンします。スマホへの送信時は、スマホ側の案内に従ってください。",
    suite: "vivo 办公套件での転送を終えてから、anDrop のメニューバーで「暂停 vivo 办公套件…」を選び、確認すると接続が切れます。一時停止に時間制限はなく、転送後も続きます。再開するにはメニューの「恢复 vivo 办公套件…」で確認するか、設定の「传输」で「立即恢复」を押してください。anDrop を終了すると自動で復帰します。",
    test: "一時ペアリングコードは平文で送信されます。信頼できる同じ Wi-Fi に接続し、スマホの「互传」で PC 接続画面を開き、Mac から送信先を選んでください。受信時は送信先一覧を閉じ、転送画面で一度だけ許可してからファイルを確認します。",
    changes: "Mac から vivo・iQOO への送信時に、より多くの形式の接続応答を読み取れるようになりました。华为分享では、HarmonyOS 4.2 での検出改善に向けて一部の旧形式の探索信号に対応し、送信先の重複表示を減らしました。",
    note: "機種ごとの動作は引き続き検証中です。端末が見つからない場合や転送に失敗した場合は、設定の開発者モードから診断レポートを書き出し、内容を確認してから共有してください。",
    source: "オープンソースライセンスとソースコード",
    sourceApp: "anDrop 本体は GPL-3.0-only で公開しています。",
    sourceMi: "Xiaomi の同じアカウント間での転送には、XiaomiInterconnect を改変した独立コンポーネント anDropMi（AGPL-3.0-only）を使用します。",
    sourceFree: "このバージョンに対応する完全なソースコードとビルド手順を無料でダウンロードできます。",
    sourceDownload: "{name} のソースコード", licenses: "ライセンスを見る",
    hashes: "ファイルの検証", support: "フィードバック", back: "anDrop に戻る",
    wechat: "WeChat ID", copy: "WeChat ID をコピー", copied: "コピーしました", manual: "手動でコピーしてください",
  },
  en: {
    title: "Download anDrop Beta",
    intro: "Try sharing files between your Mac and a Xiaomi, vivo, iQOO or Huawei phone.",
    os: "macOS 14 or later", signed: "Notarized by Apple",
    arm64: "For Macs with an M-series chip", x86_64: "For Macs with an Intel processor",
    download: "Download DMG", which: "Which version do I need?",
    help: "Choose About This Mac from the Apple menu in the top left and look for Chip or Processor.",
    install: "Installation and testing",
    setup: "Quit any earlier version, open the DMG and drag anDrop into Applications.",
    xiaomi: "Xiaomi Account",
    xiaomiSetup: "Whichever sign-in method you used before, scan once to link your account again after updating. Turn on Bluetooth and connect both devices to the same local network. In anDrop, go to Settings → Transfers → Xiaomi Account → Link Account. Scan the QR code and confirm on your phone. Your Mac stays signed in. There’s no need to switch modes.",
    xiaomiProfile: "The recipient list shows both Same account and Guest devices. While signed in, your Mac only receives Xiaomi Share files from devices on your account. anDrop uses your preferred save folder and automatic acceptance settings.",
    xiaomiReceive: "The default device profile is Tablet. You only need a second scan with the same account if you request a MacBook certificate under Device Profile. When sending to your phone, follow the prompts on the phone.",
    suite: "Finish any transfers in vivo Office Kit first. Choose Pause vivo Office Kit… in anDrop’s menu bar and confirm to disconnect it. It stays paused even after transfers finish. To reconnect, choose Resume vivo Office Kit… and confirm, or click Resume Now in Settings → Transfers. Quitting anDrop also restores the connection service.",
    test: "Use the same trusted Wi-Fi network. The temporary pairing code is sent in plain text. To send, open the PC connection screen in vivo Share and select the phone on your Mac. To receive, close the recipient picker, choose Allow Once in Transfers, then confirm the files.",
    changes: "When sending to vivo or iQOO phones, anDrop now recognizes more connection responses. To help find devices running HarmonyOS 4.2, Huawei Share now recognizes older discovery messages. It also filters out more duplicate entries.",
    note: "Testing across phone models is still in progress. If a device is missing or a transfer fails, export a diagnostic report from Developer Mode in Settings. Review it before sharing.",
    source: "Open-source licenses and source code",
    sourceApp: "anDrop is licensed under GPL-3.0-only.",
    sourceMi: "Transfers within one Xiaomi account use anDropMi, a separate component modified from XiaomiInterconnect under AGPL-3.0-only.",
    sourceFree: "The complete source code and build instructions for this version are free to download.",
    sourceDownload: "Download {name} source", licenses: "View licenses",
    hashes: "Verify files", support: "Beta feedback", back: "Back to anDrop",
    wechat: "WeChat ID", copy: "Copy WeChat ID", copied: "Copied", manual: "Please copy manually",
  },
  ko: {
    title: "anDrop 베타 다운로드",
    intro: "Mac과 Xiaomi, vivo, iQOO 또는 Huawei 휴대폰 사이에서 파일을 주고받아 보세요.",
    os: "macOS 14 이상", signed: "Apple 공증 완료",
    arm64: "M 시리즈 칩이 탑재된 Mac", x86_64: "Intel 프로세서가 탑재된 Mac",
    download: "DMG 다운로드", which: "어떤 버전을 선택해야 하나요?",
    help: "왼쪽 상단의 Apple 메뉴에서 ‘이 Mac에 관하여’를 열고 칩 또는 프로세서를 확인하세요.",
    install: "설치 및 테스트 방법",
    setup: "이전 버전을 종료한 후 DMG를 열고 anDrop을 응용 프로그램 폴더로 드래그하세요.",
    xiaomi: "Xiaomi 계정",
    xiaomiSetup: "기존 로그인 방식에 관계없이 업데이트 후 한 번만 QR 코드를 다시 스캔해 주세요. 두 기기에서 Bluetooth를 켜고 같은 로컬 네트워크에 연결하세요. anDrop의 Settings → Transfers → Xiaomi Account에서 Link Account를 선택하고 휴대폰으로 QR 코드를 스캔한 뒤 승인하세요. 이후에는 로그인 상태가 유지되며 모드를 전환할 필요가 없습니다.",
    xiaomiProfile: "보낼 기기 목록에 같은 계정의 기기(Same account)와 게스트 기기(Guest)가 함께 표시됩니다. 로그인 중에는 Mac이 Xiaomi Share를 통해 같은 계정의 기기에서만 파일을 받습니다. 자동 수락과 저장 위치는 anDrop 설정을 따릅니다.",
    xiaomiReceive: "기본 기기 프로필은 태블릿입니다. Device Profile에서 MacBook 인증서를 신청할 때만 같은 계정으로 한 번 더 스캔하세요. 휴대폰으로 보낼 때는 휴대폰에 표시되는 안내를 따르세요.",
    suite: "vivo 오피스 키트에서 진행 중인 전송을 먼저 마치세요. anDrop 메뉴 막대에서 Pause vivo Office Kit…을 선택하고 확인하면 연결이 끊깁니다. 전송이 끝나도 시간 제한 없이 일시 정지가 유지됩니다. 메뉴에서 Resume vivo Office Kit…을 선택하고 확인하거나 설정 → 전송에서 Resume Now를 누르세요. anDrop을 종료하면 서비스가 자동으로 재개됩니다.",
    test: "임시 페어링 코드가 평문으로 전송되므로 신뢰할 수 있는 동일한 Wi-Fi에 연결하세요. 휴대폰의 vivo Share에서 PC 연결 화면을 열고 Mac에서 휴대폰을 선택하세요. 수신할 때는 기기 선택 창을 닫고 전송 창에서 한 번 허용한 다음 파일을 확인하세요.",
    changes: "Mac에서 vivo 또는 iQOO 휴대폰으로 전송할 때 더 다양한 연결 응답을 인식합니다. Huawei Share는 HarmonyOS 4.2 기기를 더 잘 찾을 수 있도록 일부 구형 검색 메시지를 지원하며, 목록에 같은 기기가 중복 표시되는 경우를 줄였습니다.",
    note: "기종별 테스트는 아직 진행 중입니다. 기기가 보이지 않거나 전송이 실패하면 설정의 개발자 모드에서 진단 보고서를 내보내세요. 공유하기 전에 내용을 확인해 주세요.",
    source: "오픈 소스 라이선스 및 소스 코드",
    sourceApp: "anDrop 본체는 GPL-3.0-only 라이선스로 제공됩니다.",
    sourceMi: "같은 Xiaomi 계정의 기기 간 전송에는 XiaomiInterconnect를 수정한 독립 구성 요소 anDropMi(AGPL-3.0-only)를 사용합니다.",
    sourceFree: "이 버전에 해당하는 전체 소스 코드와 빌드 안내를 무료로 내려받을 수 있습니다.",
    sourceDownload: "{name} 소스 코드 다운로드", licenses: "라이선스 보기",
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
  const hasMi = release.sources.some(({ license }) => license === "AGPL-3.0-only");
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
      <section className={styles.source} aria-labelledby="source">
        <h2 id="source">{text.source}</h2>
        <p>{[text.sourceApp, hasMi && text.sourceMi, text.sourceFree].filter(Boolean).join(lang === "en" || lang === "ko" ? " " : "")}</p>
        <div>
          {release.sources.map(({ file, license, bytes }) => (
            <a key={file} href={`/downloads/androp/${file}`} download={file}>
              <Download size={15} aria-hidden="true" />
              {text.sourceDownload.replace("{name}", file.split("-")[0])}
              <span>{license} · {(bytes / 1000000).toFixed(1)} MB</span>
            </a>
          ))}
          <a href={`https://github.com/TakeruF/androp/blob/main/${lang === "zh" ? "NOTICE.md" : "NOTICE.en.md"}`}>
            <FileText size={15} aria-hidden="true" />{text.licenses}
          </a>
        </div>
      </section>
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
          {release.sources.map(({ file, sha256 }) => <p key={file}>{file}<code>{sha256}</code></p>)}
        </details>
        <div className={styles.links}>
          <Link href={`/${lang}/projects/androp`}><ArrowLeft size={15} aria-hidden="true" />{text.back}</Link>
        </div>
      </div>
    </main>
  );
}
