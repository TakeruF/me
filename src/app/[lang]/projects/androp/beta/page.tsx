import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft, ArrowUpRight, BadgeCheck, ChevronDown, Download, FileText, Mail, MessagesSquare } from "lucide-react";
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
    xiaomiSetup: "从 14154 升级且已关联账号时，无需重新扫码。从更早的版本升级时，请重新扫码一次。请在两台设备上开启蓝牙并连接同一局域网，在 anDrop 的「设置」→「传输」→「小米账号」中点「关联账号」，用手机扫码确认。之后会保持登录，无需切换模式。",
    xiaomiProfile: "「同账号」和「访客」设备会出现在同一个发送列表中。登录后，小米互传仅接收同账号设备发来的文件。自动接收和保存位置沿用 anDrop 的设置。",
    xiaomiReceive: "默认使用平板身份。只有在「设备身份」中申请 MacBook 证书时，才需要用同一账号再扫码一次。发往手机时，请按手机上的提示操作。",
    suite: "仅在已安装 vivo 办公套件且后台服务可控时，才显示暂停或恢复选项。请先完成 vivo 办公套件中的传输。在 anDrop 菜单栏选择「暂停 vivo 办公套件…」并确认，套件连接会暂时断开。暂停不限时，传输结束后也不会自动恢复。可在菜单栏选择「恢复 vivo 办公套件…」并确认，或在「设置」→「传输」中点「立即恢复」。退出 anDrop 时，套件会自动恢复。",
    test: "请在同一可信 Wi-Fi 下测试，临时配对码会以明文传输。在手机「互传」中打开连接电脑页面，再在 Mac 上选择手机发送文件。接收时先关闭设备选择窗口，在传输窗口点「允许一次」，再确认接收文件。",
    changes: "Mac 现在会先检查附近的荣耀、vivo 和 iQOO 设备是否支持局域网接收。若设备只支持 Wi-Fi 直连，anDrop 会停止发送并保留当前 Wi-Fi 连接。",
    honor: "荣耀分享 (HONOR Share)",
    tip: "在手机上开启蓝牙和荣耀分享，临时设为所有人可见。选择「检查后发送」可尝试通过局域网发送文件。手机查找 Mac 时，请先核对 IP 地址，再从菜单栏允许一次发现。此操作仅检查连接，暂不支持通过此方式配对或接收文件。",
    more: "OPPO 的局域网连接失败时，anDrop 最多再等待 4 秒，接收手机切换连接后的请求。华为分享改进了电脑识别，并会在仅检测到一碰传（OneHop）时提示下一步。",
    note: "各机型仍在测试中。若设备未出现或传输失败，请在菜单栏打开「日志与反馈」。分享报告前请先检查内容。",
    third: "第三方依赖源代码",
    source: "开源许可与源代码",
    sourceApp: "anDrop 主程序采用 GPL-3.0-only 许可。",
    sourceMi: "小米同账号互传使用独立组件 anDropMi，该组件基于 XiaomiInterconnect 修改，采用 AGPL-3.0-only 许可。",
    privacy: "测试版隐私说明",
    dataUse: "关联小米账号会联系小米申请证书。开启接收后，Mac 会在局域网查找同账号设备。向附近设备发送图片时，对方可能在接收前看到缩略图。只有在你确认后，anDrop 才会暂停 vivo 办公套件的后台连接服务。详细诊断可能包含设备标识、IP 地址和文件名，报告不会自动发送。",
    sourceFree: "本版本对应的完整源代码及构建说明可免费下载。",
    github: "在 GitHub 下载并查看更新说明",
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
    xiaomiSetup: "14154で連携済みのアカウントはそのまま使えます。それ以前の版から更新する場合は、QR コードを一度読み直してください。両方の端末で Bluetooth をオンにし、同じ LAN に接続します。anDrop の「设置」→「传输」→「小米账号」で「关联账号」を選び、スマホで読み取って承認します。次回からはログイン状態が保持され、モードの切り替えも不要です。",
    xiaomiProfile: "送信先の一覧には「同账号」（同じアカウント）と「访客」（ゲスト）が一緒に表示されます。ログイン中に Xiaomi Share で Mac に送信できるのは、同じアカウントの端末だけです。自動受信と保存先には anDrop の設定が適用されます。",
    xiaomiReceive: "初期設定ではタブレットとして登録されます。「设备身份」で MacBook 証明書の追加を希望する場合だけ、同じアカウントでもう一度スキャンします。スマホへの送信時は、スマホ側の案内に従ってください。",
    suite: "一時停止・再開は、vivo 办公套件がインストールされ、バックグラウンドサービスを操作できる場合に表示されます。vivo 办公套件での転送を終えてから、anDrop のメニューバーで「暂停 vivo 办公套件…」を選び、確認すると接続が切れます。一時停止に時間制限はなく、転送後も続きます。再開するにはメニューの「恢复 vivo 办公套件…」で確認するか、設定の「传输」で「立即恢复」を押してください。anDrop を終了すると自動で復帰します。",
    test: "一時ペアリングコードは平文で送信されます。信頼できる同じ Wi-Fi に接続し、スマホの「互传」で PC 接続画面を開き、Mac から送信先を選んでください。受信時は送信先一覧を閉じ、転送画面で一度だけ許可してからファイルを確認します。",
    changes: "HONOR・vivo・iQOO の候補を選ぶと、Mac がその端末の LAN 受信機能を確認します。Wi-Fi Direct のみに対応する端末の場合は、現在の Wi-Fi 接続を維持したまま送信を中止します。",
    honor: "HONOR Share",
    tip: "スマホの Bluetooth と HONOR Share をオンにし、公開範囲を一時的に「全員」にします。「Check & send」で LAN 送信を試せます。スマホから Mac を探す場合は、IP アドレスを確認してメニューバーから一度だけ検出を許可できます。この操作で試せるのは接続確認までで、ペアリングやファイル受信には対応していません。",
    more: "OPPO からの受信で LAN 接続に失敗した場合、スマホから別の接続要求が届くのを最大4秒待ちます。Huawei は PC の判定を改善し、OneHop だけを検出したときに次の操作を案内します。",
    note: "機種ごとの動作は検証中です。端末が見つからない場合や転送に失敗した場合は、メニューバーの「Logs & Feedback」を開き、内容を確認してからレポートを共有してください。",
    third: "サードパーティ依存関係のソースコード",
    source: "オープンソースライセンスとソースコード",
    sourceApp: "anDrop 本体は GPL-3.0-only で公開しています。",
    sourceMi: "Xiaomi の同じアカウント間での転送には、XiaomiInterconnect を改変した独立コンポーネント anDropMi（AGPL-3.0-only）を使用します。",
    privacy: "ベータ版で扱うデータ",
    dataUse: "Xiaomi アカウント連携時は、証明書の発行を Xiaomi に申請します。受信がオンの間は、同じアカウントの端末を LAN 上で探します。画像の送信先には承認前にサムネイルが表示される場合があります。vivo 办公套件のバックグラウンド接続は、確認操作の後にのみ停止します。詳細な診断には端末識別子・IP アドレス・ファイル名が含まれる場合があります。レポートは自動送信されません。",
    sourceFree: "このバージョンに対応する完全なソースコードとビルド手順を無料でダウンロードできます。",
    github: "GitHub でダウンロード・変更点を確認",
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
    xiaomiSetup: "Accounts linked in build 14154 stay linked. If you are upgrading from an earlier build, scan the QR code once to reconnect. Turn on Bluetooth and connect both devices to the same local network. In anDrop, go to Settings → Transfers → Xiaomi Account → Link Account. Scan the QR code and confirm on your phone. Your Mac stays signed in. There’s no need to switch modes.",
    xiaomiProfile: "The recipient list shows both Same account and Guest devices. While signed in, your Mac only receives Xiaomi Share files from devices on your account. anDrop uses your preferred save folder and automatic acceptance settings.",
    xiaomiReceive: "The default device profile is Tablet. You only need a second scan with the same account if you request a MacBook certificate under Device Profile. When sending to your phone, follow the prompts on the phone.",
    suite: "Pause and Resume appear only when vivo Office Kit is installed and its background service can be controlled. Finish any transfers in vivo Office Kit first. Choose Pause vivo Office Kit… in anDrop’s menu bar and confirm to disconnect it. It stays paused even after transfers finish. To reconnect, choose Resume vivo Office Kit… and confirm, or click Resume Now in Settings → Transfers. Quitting anDrop also restores the connection service.",
    test: "Use the same trusted Wi-Fi network. The temporary pairing code is sent in plain text. To send, open the PC connection screen in vivo Share and select the phone on your Mac. To receive, close the recipient picker, choose Allow Once in Transfers, then confirm the files.",
    changes: "Select a nearby HONOR, vivo or iQOO device to check whether it can receive files over the LAN. If the device only offers Wi-Fi Direct, anDrop stops the transfer and keeps your current Wi-Fi connection.",
    honor: "HONOR Share",
    tip: "Turn on Bluetooth and HONOR Share, then temporarily set visibility to Everyone. Choose Check & send to try a LAN transfer. If your phone is looking for a Mac, verify its IP address before allowing discovery once from the menu bar. This checks the initial connection only. Pairing and receiving files through this discovery flow are unavailable.",
    more: "After a failed LAN connection to an OPPO phone, anDrop waits up to four seconds for the phone to offer another route. Huawei Share now identifies more PCs and suggests a next step if it detects only OneHop.",
    note: "Testing across phone models is ongoing. If discovery or transfer fails, choose Logs & Feedback from the menu bar. Review the report before sharing it.",
    third: "Third-party dependency sources",
    source: "Open-source licenses and source code",
    sourceApp: "anDrop is licensed under GPL-3.0-only.",
    sourceMi: "Transfers within one Xiaomi account use anDropMi, a separate component modified from XiaomiInterconnect under AGPL-3.0-only.",
    privacy: "Beta privacy notes",
    dataUse: "Linking a Xiaomi account contacts Xiaomi for a certificate. While receiving is on, your Mac looks for devices on that account over the LAN. Recipients may see a thumbnail before accepting an image. anDrop pauses the vivo Office Kit background connection service only after you confirm. Detailed diagnostics may include device identifiers, IP addresses and file names. Reports stay on your Mac until you share them.",
    sourceFree: "The complete source code and build instructions for this version are free to download.",
    github: "Download and view release notes on GitHub",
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
    xiaomiSetup: "14154에서 연결한 계정은 그대로 유지됩니다. 더 이전 버전에서 업데이트했다면 QR 코드를 한 번 다시 스캔하세요. 두 기기에서 Bluetooth를 켜고 같은 로컬 네트워크에 연결하세요. anDrop의 Settings → Transfers → Xiaomi Account에서 Link Account를 선택하고 휴대폰으로 QR 코드를 스캔한 뒤 승인하세요. 이후에는 로그인 상태가 유지되며 모드를 전환할 필요가 없습니다.",
    xiaomiProfile: "보낼 기기 목록에 같은 계정의 기기(Same account)와 게스트 기기(Guest)가 함께 표시됩니다. 로그인 중에는 Mac이 Xiaomi Share를 통해 같은 계정의 기기에서만 파일을 받습니다. 자동 수락과 저장 위치는 anDrop 설정을 따릅니다.",
    xiaomiReceive: "기본 기기 프로필은 태블릿입니다. Device Profile에서 MacBook 인증서를 신청할 때만 같은 계정으로 한 번 더 스캔하세요. 휴대폰으로 보낼 때는 휴대폰에 표시되는 안내를 따르세요.",
    suite: "vivo 오피스 키트가 설치되어 있고 백그라운드 서비스를 제어할 수 있을 때만 일시 정지 및 재개 메뉴가 표시됩니다. vivo 오피스 키트에서 진행 중인 전송을 먼저 마치세요. anDrop 메뉴 막대에서 Pause vivo Office Kit…을 선택하고 확인하면 연결이 끊깁니다. 전송이 끝나도 시간 제한 없이 일시 정지가 유지됩니다. 메뉴에서 Resume vivo Office Kit…을 선택하고 확인하거나 설정 → 전송에서 Resume Now를 누르세요. anDrop을 종료하면 서비스가 자동으로 재개됩니다.",
    test: "임시 페어링 코드가 평문으로 전송되므로 신뢰할 수 있는 동일한 Wi-Fi에 연결하세요. 휴대폰의 vivo Share에서 PC 연결 화면을 열고 Mac에서 휴대폰을 선택하세요. 수신할 때는 기기 선택 창을 닫고 전송 창에서 한 번 허용한 다음 파일을 확인하세요.",
    changes: "근처의 HONOR, vivo 또는 iQOO 기기를 선택하면 Mac이 LAN 수신 지원 여부를 확인합니다. Wi-Fi Direct만 지원하는 경우 현재 Wi-Fi 연결을 유지하고 전송을 중단합니다.",
    honor: "HONOR Share",
    tip: "휴대폰에서 Bluetooth와 HONOR Share를 켜고 기기 공개 범위를 잠시 모두로 설정하세요. Check & send를 선택하면 LAN 전송을 시도합니다. 휴대폰에서 Mac을 찾는 경우 IP 주소를 확인한 후 메뉴 막대에서 검색을 한 번 허용하세요. 이 기능은 초기 연결만 확인하며 페어링과 파일 수신은 지원하지 않습니다.",
    more: "OPPO 휴대폰에서 파일을 받을 때 LAN 연결에 실패하면 다른 연결 요청을 최대 4초간 기다립니다. Huawei Share의 PC 식별 기능을 개선하고 OneHop만 감지되는 경우 다음 단계를 안내합니다.",
    note: "기종별 테스트는 진행 중입니다. 기기 검색이나 전송에 실패하면 메뉴 막대에서 Logs & Feedback을 열고 보고서 내용을 확인한 후 공유하세요.",
    third: "타사 종속 항목 소스 코드",
    source: "오픈 소스 라이선스 및 소스 코드",
    sourceApp: "anDrop 본체는 GPL-3.0-only 라이선스로 제공됩니다.",
    sourceMi: "같은 Xiaomi 계정의 기기 간 전송에는 XiaomiInterconnect를 수정한 독립 구성 요소 anDropMi(AGPL-3.0-only)를 사용합니다.",
    privacy: "베타 버전 개인정보 안내",
    dataUse: "Xiaomi 계정을 연결하면 Xiaomi에 인증서 발급을 요청합니다. 수신을 켜면 Mac이 LAN에서 같은 계정의 기기를 찾습니다. 사진 수신을 승인하기 전에 상대방이 미리보기를 볼 수 있습니다. vivo 오피스 키트의 백그라운드 연결 서비스는 사용자가 확인한 후에만 일시 정지됩니다. 상세 진단에는 기기 식별자, IP 주소, 파일 이름이 포함될 수 있으며 보고서는 자동 전송되지 않습니다.",
    sourceFree: "이 버전에 해당하는 전체 소스 코드와 빌드 안내를 무료로 내려받을 수 있습니다.",
    github: "GitHub에서 다운로드 및 변경 사항 확인",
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
      <div className={styles.help}>
        <p><strong>{text.which}</strong>{" "}{text.help}</p>
        <a href={`https://github.com/TakeruF/me/releases/tag/androp-beta-${release.build}`}>
          {text.github}<ArrowUpRight size={15} aria-hidden="true" />
        </a>
      </div>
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
          <a href={release.third_party_source.url}>
            <Download size={15} aria-hidden="true" />{text.third}
          </a>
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
          <p>{text.more}</p>
          <p><strong>{text.honor}</strong><br />{text.tip}</p>
          <p><strong>{text.xiaomi}</strong><br />{text.xiaomiSetup}</p>
          <p>{text.xiaomiProfile}</p>
          <p>{text.xiaomiReceive}</p>
          <p><strong>vivo / iQOO</strong><br />{text.suite}</p>
          <p>{text.test}</p>
          <p>{text.note}</p>
        </details>
        <details>
          <summary>{text.privacy}<ChevronDown size={18} aria-hidden="true" /></summary>
          <p>{text.dataUse}</p>
        </details>
        <details>
          <summary>{text.hashes} <span>SHA-256</span><ChevronDown size={18} aria-hidden="true" /></summary>
          {release.packages.map(({ name, sha256 }) => <p key={name}>{name}<code>{sha256}</code></p>)}
          {release.sources.map(({ file, sha256 }) => <p key={file}>{file}<code>{sha256}</code></p>)}
          <p>{text.third}<code>{release.third_party_source.sha256}</code></p>
        </details>
        <div className={styles.links}>
          <Link href={`/${lang}/projects/androp`}><ArrowLeft size={15} aria-hidden="true" />{text.back}</Link>
        </div>
      </div>
    </main>
  );
}
