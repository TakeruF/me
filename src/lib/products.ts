import type { Locale } from "./i18n";

export type Product = {
  slug: string;
  name: string;
  category:
    | "Everyday tools"
    | "Learning & language"
    | "Developer tools"
    | "Open source & MCP";
  eyebrow: string;
  headline: string;
  description: string;
  platforms: string;
  primary: { label: string; href: string };
  links: { label: string; href: string; internal?: boolean }[];
  features: { title: string; text: string }[];
  notes: string[];
  image?: {
    src: string;
    alt: string;
    width: number;
    height: number;
    portrait?: boolean;
  };
  gallery?: {
    src: string;
    alt: string;
    caption: string;
    width: number;
    height: number;
    portrait?: boolean;
  }[];
  motif: string;
  visualLabel: string;
  tone: string;
  workState?: "hidden" | "under-development";
};

export const categories = [
  "Everyday tools",
  "Learning & language",
  "Developer tools",
  "Open source & MCP",
] as const;
export const categoryIds = ["everyday", "learning", "developer", "open-source"];

const andropImages = {
  "en": {
    "recipients": {
      "src": "/projects/androp-120-recipients-en.webp",
      "width": 920,
      "height": 816
    },
    "sending": {
      "src": "/projects/androp-120-sending-en.webp",
      "width": 920,
      "height": 900
    },
    "trusted": {
      "src": "/projects/androp-120-trusted-en.webp",
      "width": 840,
      "height": 896
    },
    "settings": {
      "src": "/projects/androp-120-settings-en.webp",
      "width": 920,
      "height": 2200
    }
  },
  "zh": {
    "recipients": {
      "src": "/projects/androp-120-recipients-zh.webp",
      "width": 920,
      "height": 756
    },
    "sending": {
      "src": "/projects/androp-120-sending-zh.webp",
      "width": 920,
      "height": 912
    },
    "trusted": {
      "src": "/projects/androp-120-trusted-zh.webp",
      "width": 840,
      "height": 840
    },
    "settings": {
      "src": "/projects/androp-120-settings-zh.webp",
      "width": 920,
      "height": 2200
    }
  }
};

export function perAppScreenshot(locale: Locale, scene: string, caption: string) {
  const language = locale === "zh" ? "zh" : "en";
  return {
    src: `/projects/per-app-110-${scene}-${language}.webp`,
    width: 1080,
    height: 2354,
    portrait: true,
    alt: caption,
    caption,
  };
}

function catalog(locale: Locale): Product[] {
  const andropScreenshots = andropImages[locale === "zh" ? "zh" : "en"];
  const perAppList = perAppScreenshot(locale, "list", "アプリごとの表示言語を一覧で確認");

  return [
{
  "slug": "androp",
  "name": "anDrop",
  "category": "Everyday tools",
  "eyebrow": "YOUR MAC. THEIR BUILT-IN SHARE.",
  "headline": "安卓互传も、华为分享も、Macで。",
  "description": "互传联盟と华为分享に正式対応。Macと対応スマートフォン・タブレットの間でファイルを双方向に共有。スマホ側の追加アプリやアカウント登録は不要です。",
  "platforms": "macOS 14+ · Apple Silicon · 1.3.8",
  "primary": {
    "label": "Mac版をダウンロード",
    "href": "https://github.com/TakeruF/androp/releases/latest"
  },
  "links": [
    {
      "label": "プライバシーポリシー",
      "href": "/projects/androp/privacy",
      "internal": true
    },
    {
      "label": "1.3.8の更新内容",
      "href": "https://github.com/TakeruF/androp/releases/tag/v1.3.8"
    },
    {
      "label": "使い方・トラブル対処",
      "href": `https://github.com/TakeruF/androp/blob/main/docs/usage${locale === "zh" ? "" : ".en"}.md`
    },
    {
      "label": "対応機種・テスト記録",
      "href": `https://github.com/TakeruF/androp/blob/main/docs/compatibility${locale === "zh" ? "" : ".en"}.md`
    },
    {
      "label": "GitHub",
      "href": "https://github.com/TakeruF/androp"
    }
  ],
  "features": [
    {
      "title": "App Sandboxで、ファイルへのアクセスを限定。",
      "text": "アプリと転送ツールをApp Sandbox内で実行。共有するファイルと保存先への許可で動作します。アップデート後、独自の保存先を使っていた場合は設定から一度選び直してください。"
    },
    {
      "title": "通知は3分で、自動的に片づく。",
      "text": "送信済み・受信済み・転送失敗の通知は、アプリ起動中なら3分後に自動で消えます。スリープや終了中に期限を過ぎた分は、復帰・次回起動時に整理。転送履歴はアプリに残ります。"
    },
    {
      "title": "Live Photoも、ファイルとして共有。",
      "text": "Apple・Android／OPPO・Huaweiの動く写真をローカルで形式変換。設定で有効にすると、受信した写真・動画・Live Photoを「写真」に自動で追加できます。初期設定はオフです。"
    },
    {
      "title": "华为分享に、正式対応。",
      "text": "Huawei Pura 70・HarmonyOS 7で双方向転送を確認。端末標準の华为分享から使え、Petalの起動は不要です。両端を同じWi-Fiに接続して共有できます。"
    },
    {
      "title": "クリックして送信、別の端末にも。",
      "text": "Finderの「共有 → anDrop」から端末をクリックすると送信開始。送信中も別の端末をクリックして同じファイルを送れます。進捗・取消・再試行は端末ごとに操作できます。"
    },
    {
      "title": "受け取ったら、そのままダウンロードへ。",
      "text": "スマホ側の共有機能でMacを選び、必要に応じて受信を許可。初期設定ではダウンロードに保存し、同名ファイルには連番を付けます。「写真」への自動取り込みを有効にすると、取り込みに成功したメディアの受信フォルダ内のコピーを削除します。その他のファイルや取り込みに失敗したメディアは残ります。"
    },
    {
      "title": "信頼した相手からは、自動で受信。",
      "text": "登録した端末からの自動受信は初期設定でオン。「すべての人」「信頼したデバイスのみ」の両方で使え、オフにすれば毎回確認できます。Huawei端末も、成功した受信履歴から登録できます。"
    },
    {
      "title": "名前を変える、候補から隠す。",
      "text": "端末アイコンを右クリックして、このMac上の名前を変更したり候補から隠したりできます。非表示の端末は設定から復元でき、受信の可否には影響しません。"
    },
    {
      "title": "更新も、転送のあとに。",
      "text": "自動更新を有効にすると、署名検証済みの更新を転送終了後にインストールして再起動し、通知で案内します。自動インストールをオフにすれば、新版を通知で確認できます。"
    }
  ],
  "notes": [
    "DMGを開き、anDropをApplicationsへ移動して起動。Bluetooth・ローカルネットワーク・通知・保存先へのアクセスを必要に応じて許可してください。Apple Silicon・macOS 14以降向けで、Intel版はありません。macOS 14の実機動作は未検証です。",
    "1.3.0のサンドボックス版で、OPPO Pad 4 ProとHuawei Pura 70・HarmonyOS 7との4 MiBファイル往復とハッシュ一致を確認。OPPO Find X9 Proは旧版でテスト済みですが、1.3.0での再試験は未実施です。ほかのメーカー・機種は未検証。対応は地域・OS・機種により異なります。",
    "anDropは华为分享のファイル共有を単独で行えるため、鸿蒙星河互联（Petal）での転送を終えてから終了することをおすすめします。共存は引き続き実験的です。起動中に送受信が失敗すると、終了して再試行するようポップアップで案内します。",
    "1.3.2でHuawei転送の従来のファイル数・容量制限を撤廃。プロトコル・空き容量・相手機器による制約は残り、Huaweiの大量転送とHuawei・OPPOへの実機同時送信は未検証です。Google Quick Share・Wi-Fi Directには対応していません。",
    "相手側の対応する共有機能と「すべての人に公開」を有効にしてください。公開設定は自動で切れることがあります。ゲストWi-Fiや端末間通信を遮断するネットワークでは転送できない場合があります。",
    "表示言語は簡体字中国語・英語。フォルダは先に圧縮し、同名ファイルは別々に送信してください。異なる端末への送信は並行できます。受信はほかの転送と同時には行いません。",
    "送信先ギャラリーでのLive Photo認識やHDR/gainmapの保持は端末に依存し、未検証です。元の形式や撮影日時・位置情報を保って送りたい場合は、Finderの「サービス → Send Originals with anDrop」を使用してください。URL・テキスト共有には対応していません。",
    "画面は1.2.0の実際のアプリUIに架空のデータを入れた例です。表示されているすべてのメーカーやPCの互換性を示すものではありません。",
    "GPL-3.0-onlyのオープンソースです。Appleや端末メーカーの公式製品ではありません。"
  ],
  "image": {
    ...andropScreenshots.recipients,
    "alt": "華為端末も表示するanDropの送信先選択画面。"
  },
  "gallery": [
    {
      "alt": "華為端末も表示するanDropの送信先選択画面。",
      "caption": "华为分享と互传联盟の端末を、ひとつの一覧から。",
      ...andropScreenshots.recipients
    },
    {
      "alt": "HuaweiとOPPOに個別の送信進捗を表示するanDrop。",
      "caption": "複数の相手に、進捗・取消・再試行をそれぞれ。",
      ...andropScreenshots.sending
    },
    {
      "alt": "Huaweiを受信履歴から信頼済み端末に追加する画面。",
      "caption": "Huaweiも、受信履歴から信頼を登録。",
      "portrait": true,
      ...andropScreenshots.trusted
    },
    {
      "alt": "保存先・言語・自動更新などを表示するanDropの設定画面。",
      "caption": "受信範囲・非表示端末・自動更新を設定。",
      "portrait": true,
      ...andropScreenshots.settings
    }
  ],
  "motif": "Mac ↔ Phone",
  "visualLabel": "LOCAL FILES. BUILT-IN SHARING.",
  "tone": "mint"
},
{
  "slug": "nagi",
  "name": "Nagi",
  "category": "Everyday tools",
  "eyebrow": "A CALMER WORKSPACE FOR THE WEB",
  "headline": "タブを整えて、ブラウジングを穏やかに。",
  "description": "Androidスマートフォンとタブレット向けのワークスペースブラウザ。スマートフォンでは下部アドレスバー、広い画面ではサイドバーを使い、Space・分割表示・コマンドバーでブラウジングを整理できます。",
  "platforms": "Android 8.0+ · Google Play · 1.7.1",
  "primary": {
    "label": "Google Play",
    "href": "https://play.google.com/store/apps/details?id=com.takeruf.nagi"
  },
  "links": [
    {
      "label": "プライバシーポリシー",
      "href": "/nagi/privacy",
      "internal": true
    },
    {
      "label": "GitHub",
      "href": "https://github.com/TakeruF/android-tab-browser"
    }
  ],
  "features": [
    {
      "title": "画面の広さに合わせて。",
      "text": "スマートフォンでは下部アドレスバーとタブ一覧、広い画面ではサイドバーを使用。アドレスバーは上部にも配置できます。キーボード表示時はページの入力領域を調整し、ウィンドウのサイズを変えてもページを再読込せず、入力途中の内容を保ちます。"
    },
    {
      "title": "作業ごとに、Spaceを。",
      "text": "タブと固定タブをSpaceで整理し、閲覧履歴もSpaceごとに管理。お気に入りとブックマークはSpaceをまたいで共有します。Spaceが不要なときは設定でオフにして、ひとつのタブ一覧で使えます。"
    },
    {
      "title": "2つのページを、並べて。",
      "text": "広い画面ではタブをドラッグして分割表示を開始し、左右のページをペアで保存。分割とサイドバーの幅を調整できます。狭い画面では1ページを表示し、保存したペアは広い画面に戻ったときに再び開けます。"
    },
    {
      "title": "探す・開くを、ひとつのバーで。",
      "text": "Ctrl / Command + LでURL、検索、タブ、履歴、Space、コマンドへ。検索エンジンを選び、独自のエンジンも追加できます。質問はChatGPTなどのWebサイトで開きます。コピー内容の候補は、自分で表示操作をするまで隠れています。"
    },
    {
      "title": "見やすさも、好みに合わせて。",
      "text": "ライト・ダーク・システムのテーマや配色、Spaceの色、新しいタブの背景を選べます。ページメニューやCtrl / Command + ＋・－・0でページを拡大・縮小・リセット。新しいタブから固定タブや保存した分割ペアの閲覧を再開できます。"
    },
    {
      "title": "広告を抑えて、記事に集中。",
      "text": "広告・トラッカーをブロックし、ブロック後に残る空の枠も畳みます。サイトごとの例外や訪問中の一時停止にも対応。Readerで記事を読み、文字サイズを調整できます。"
    },
    {
      "title": "ページを、いつもの言語で。",
      "text": "Google Translateの端末内翻訳でページの文章を翻訳。翻訳先を記憶し、同じタブで同じ言語のリンク先も続けて翻訳できます。画像・PDFは対象外です。言語モデルの取得とSDK診断には通信を使います。"
    },
    {
      "title": "ダウンロード先を、選べる。",
      "text": "ダウンロードの保存先フォルダを設定でき、アクセスできなくなった場合はDownloadsへ保存します。保存前の確認、進捗表示、ページで生成したファイルの完了通知にも対応します。"
    },
    {
      "title": "動画と操作を、途切れさせずに。",
      "text": "自分で再生した動画は、タブを切り替えても移動・サイズ変更できるプレーヤーで視聴を続けられます。ホームに戻るときのピクチャーインピクチャーとは別々に設定できます。トラックパッドの2本指で戻る・進むにも対応します。"
    },
    {
      "title": "別のワークスペースで、プライベートに。",
      "text": "対応WebViewではCookie・サイトデータを分離したプライベートブラウジングを利用できます。ホームに戻ったり画面が再作成されたりしても作業を保ち、プライベートブラウジングを明示的に閉じるかタスクを終了するとデータを消去します。"
    },
    {
      "title": "つながらないときも、分かりやすく。",
      "text": "接続・タイムアウト・証明書などのエラーを専用画面で案内し、再試行できます。Webサイトのアイコンはライト・ダークのテーマに合わせて表示します。"
    }
  ],
  "notes": [
    "Google Play公開版は1.7.1（2026年12月6日確認）。コピーしたリンク・テキストの候補、スマートフォンのお気に入り・固定タブの操作改善に加え、スクロール時の引っかかりを改善しました。",
    "Google Playからインストール・更新します。今後の公式配布先はGoogle Playのみです。",
    "旧GitHub／Webサイト版とは署名が異なるため、上書き移行できない場合があります。アンインストールすると端末内のタブ・ブックマーク・設定・サイトデータが削除されます。",
    "GitHubはソースコードと更新履歴の公開先です。新しいAPKの配布は行いません。",
    "GoogleログインがPC表示で拒否された場合は、モバイル表示を試せます。ログインの成功を保証するものではありません。",
    "ページの拡大率はWebサイトの制限を受ける場合があります。ウィンドウのサイズ変更中の入力保持は、アプリやプロセスの終了後の復元を保証するものではありません。",
    "通常のSpace間ではCookieとログイン状態を共有します。プライベートブラウジングには対応WebViewが必要です。同期は未対応です。",
    "写真はJPEGでアップロードできます。生成ファイルの保存は32 MBまで。カメラやパスワード自動入力の動作は端末とプロバイダーに依存します。"
  ],
  "image": {
    "src": "/projects/nagi-tablet.webp",
    "alt": "タブレットで2つのページを並べて表示するNagi",
    "width": 2560,
    "height": 1440
  },
  "motif": "Space / Split",
  "visualLabel": "A CALMER WORKSPACE FOR THE WEB.",
  "tone": "blue"
},
{
  "slug": "inapp-alt-tab",
  "name": "InApp Alt Tab",
  "category": "Everyday tools",
  "eyebrow": "SAME APP. NEXT WINDOW.",
  "headline": "同じアプリの、次のウィンドウへ。",
  "description": "Wordの文書をいくつも開いているときも、Option + Tabで次のウィンドウへ。いま使っているアプリの中だけを切り替える、macOSの小さなメニューバーアプリです。",
  "platforms": "macOS 13+ · Apple Silicon / Intel · 1.2.1",
  "primary": {
    "label": "Mac版をダウンロード",
    "href": "https://github.com/TakeruF/inapp-alt-tab/releases/latest"
  },
  "links": [
    {
      "label": "使い方・ソースコード",
      "href": "https://github.com/TakeruF/inapp-alt-tab#readme"
    }
  ],
  "features": [
    {
      "title": "切り替えは、キーひとつで。",
      "text": "Option + Tabで次へ、Option + Shift + Tabで前へ。Optionを押したままTabを繰り返すと、同じアプリのウィンドウを安定した順番で巡れます。プレビューや選択画面はありません。"
    },
    {
      "title": "メニューバーから、必要なときに。",
      "text": "一時停止・再開、設定、ログイン時の起動をメニューバーから操作。最小化したウィンドウも復元して切り替えます。Command + Tabはそのまま使えます。"
    },
    {
      "title": "ウィンドウ操作に、必要な権限だけ。",
      "text": "アクセシビリティ権限でウィンドウを切り替えます。画面収録の権限は不要。入力した文字や文書の内容を収集・保存せず、ネットワーク通信も行いません。"
    }
  ],
  "notes": [
    "macOS 13以降に対応。Universal版をApplicationsフォルダに移し、システム設定の「プライバシーとセキュリティ → アクセシビリティ」で許可してください。",
    "日本語・英語・中国語（簡体字 / 繁体字）・韓国語に対応。macOSの優先言語とアプリごとの言語設定に従います。",
    "配布版はDeveloper ID署名・Apple公証済みです。ZIPを展開してApplicationsへ移動してください。古いアドホック署名版から更新する場合は、アクセシビリティの許可を登録し直す必要がある場合があります。",
    "アプリ内のタブは対象外です。切り替え可能なウィンドウが1つ以下なら何もせず、モーダルダイアログやシートが開いている間は切り替えを停止します。",
    "別のSpaceやフルスクリーンのウィンドウにも、全画面を保ったまま切り替えられます。Intelでの実行、複数モニター、Split Viewは未検証です。AltTabなどと競合する場合は、そちらのOption + Tab設定を変更してください。"
  ],
  "image": {
    "src": "/projects/inapp-alt-tab.webp",
    "alt": "Wordの文書ウィンドウとInApp Alt Tabの設定画面",
    "width": 2940,
    "height": 1912
  },
  "motif": "⌥ Tab",
  "visualLabel": "STAY IN YOUR APP. KEEP YOUR FLOW.",
  "tone": "blue"
},
  {
    slug: "pdf-organizer",
    name: "PDF Organizer",
    category: "Everyday tools",
    eyebrow: "A LITTLE ORDER, A LOT LESS WORK",
    headline: "PDFを、ちょうどいい順番に。",
    description:
      "ページを並べ替える。必要なところだけ取り出す。2ページを見開きにする。ブラウザで開いて、その場で使えるPDF編集ツールです。",
    platforms: "Web · 日本語 / 中文",
    primary: {
      label: "PDF Organizer を開く",
      href: "https://pdfs-six.vercel.app",
    },
    links: [{ label: "GitHub", href: "https://github.com/TakeruF/pdfs" }],
    features: [
      {
        title: "ページ単位で、自在に。",
        text: "ドラッグで並べ替え、選択したページの削除や書き出し、先頭・末尾・ページ間への空白追加に対応。",
      },
      {
        title: "分割も、見開きも。",
        text: "ページ範囲を指定して複数のPDFをZIPで書き出し。左右の綴じ方向を選んで見開きPDFも作れます。",
      },
      {
        title: "ファイルは、その端末に。",
        text: "読み込みから書き出しまでブラウザ内で処理。PDF本体や入力したPDFパスワードをアプリのサーバーへ送信しません。",
      },
    ],
    notes: [
      "アカウントの作成は不要です。",
      "大きなPDFは端末のメモリを多く使います。動作が重い場合はサイト内プレビューをオフにできます。",
      "保護されたPDFの互換変換ではページを画像化するため、文字の検索・選択ができなくなる場合があります。",
    ],
    image: {
      src: "/projects/pdf-organizer.png",
      alt: "中国語表示のPDF OrganizerでPDFページを整理するデスクトップ画面",
      width: 2880,
      height: 1800,
    },
    gallery: [
      {
        src: "/projects/pdf-organizer.png",
        alt: "中国語表示のPDF OrganizerでPDFページを整理するデスクトップ画面",
        caption: "PDFを、ちょうどいい順番に。",
        width: 2880,
        height: 1800,
      },
    ],
    motif: "01 / 02 / 03",
    visualLabel: "LESS FRICTION. MORE ORDER.",
    tone: "blue",
  },
  {
    slug: "flight-market",
    name: "Flight Market",
    category: "Everyday tools",
    eyebrow: "A BETTER VIEW OF AIRFARES",
    headline: "航空券の値動きを、見渡す。",
    description:
      "東京・大阪発の航空券を、価格の推移から見るダッシュボード。現在の価格だけでなく、過去の中央値や最安値と比べて、気になる路線を見つけます。",
    platforms: "Web",
    primary: {
      label: "Flight Market を開く",
      href: "https://flight-market.vercel.app",
    },
    links: [],
    features: [
      {
        title: "路線を、横並びで。",
        text: "出発地・地域・直行便・価格上限で絞り込み、気になる路線の価格を一覧できます。",
      },
      {
        title: "安さに、時間軸を。",
        text: "7日・30日・90日のチャートと、前回価格・中央値・最安値を使って変化を追います。",
      },
      {
        title: "条件に合う変化を知る。",
        text: "行き先や価格などの条件を設定できる通知機能。管理用リンクから変更・停止できます。",
      },
    ],
    notes: [
      "予約・決済は行いません。航空券の購入はリンク先のサービスで行います。",
      "表示価格は取得時点の参考情報です。購入前に販売元で最新の総額・条件を確認してください。",
      "Mock market と表示されている場合、価格はデモデータです。",
    ],
    motif: "↗",
    visualLabel: "A LITTLE CONTEXT FOR YOUR NEXT TRIP.",
    tone: "blue",
    workState: "under-development",
  },
  {
    slug: "magcup",
    name: "MAGcup",
    category: "Everyday tools",
    eyebrow: "MAKE ANDROID GREAT",
    headline: "Androidの、次のお気に入り。",
    description:
      "便利なアプリ、ちょっとした工夫、新しい使い方。Androidをもっと自分らしく使うためのアプリ・記事のキュレーションサイトです。",
    platforms: "Web · 日本語 / English / 中文",
    primary: { label: "MAGcup を開く", href: "https://magcup.vercel.app" },
    links: [],
    features: [
      {
        title: "用途から、アプリを探す。",
        text: "Apps Wikiの検索やフィルターで、目的に合ったアプリとその特徴を見つけられます。",
      },
      {
        title: "使い方まで、もう一歩。",
        text: "アプリの紹介に加えて、活用記事やTipsも掲載。気になったものを実際に使い始める手がかりに。",
      },
      {
        title: "日々の、小さな発見。",
        text: "おすすめやDaily Pickから、自分では探さなかったアプリに出会えます。",
      },
    ],
    notes: [
      "アプリのインストール先や対応条件は、それぞれの紹介ページで確認してください。",
      "ログインや投稿機能はMAGcup側で利用できます。",
    ],
    motif: "M / G",
    visualLabel: "SMALL DISCOVERIES. BETTER EVERYDAYS.",
    tone: "mint",
    workState: "hidden",
  },
  {
    slug: "f1-harmony",
    name: "F1 Harmony",
    category: "Everyday tools",
    eyebrow: "THE RACE WEEKEND, AT A GLANCE",
    headline: "レース週末を、ひと目で。",
    description:
      "次のセッション、レース結果、ランキング、ドライバーとチームの情報。F1ファンのために作った、HarmonyOSのネイティブアプリです。",
    platforms: "HarmonyOS · 中文 / English",
    primary: {
      label: "詳しい紹介・対応状況を見る",
      href: "https://takeruf.github.io/f1-harmony/",
    },
    links: [
      {
        label: "プライバシー・データ出典",
        href: "https://takeruf.github.io/f1-harmony/#privacy",
      },
    ],
    features: [
      {
        title: "次のセッションを、逃さない。",
        text: "通常の週末とスプリント週末に合わせた日程、ローカル時刻、開始までのカウントダウンをまとめて表示。",
      },
      {
        title: "結果から、物語へ。",
        text: "順位やポイントからドライバー・チームの詳しい情報へ。過去の成績やニュースまで辿れます。",
      },
      {
        title: "HarmonyOSらしい使い心地。",
        text: "デスクトップカードや実況ウィンドウ、任意のレース通知など、システムの機能を活かして設計しています。",
      },
    ],
    notes: [
      "非公式のファンアプリです。Formula 1、FIA、各チームとの提携・公認関係はありません。",
      "公開紹介ページには開発中ビルドのスクリーンショットが含まれます。配布状況はリンク先で確認してください。",
      "データの出典・利用条件と通知に関するプライバシー情報は、詳しい紹介ページに掲載しています。",
    ],
    image: {
      src: "/projects/f1-harmony.webp",
      alt: "F1 Harmonyの次のセッションとレース日程の画面",
      width: 332,
      height: 720,
      portrait: true,
    },
    motif: "F / 1",
    visualLabel: "BUILT FOR THE RACE WEEKEND.",
    tone: "cream",
  },
  {
    slug: "hanlu",
    name: "Hanlu",
    category: "Learning & language",
    eyebrow: "A LITTLE CHINESE, EVERY DAY",
    headline: "中国語を、毎日の習慣に。",
    description:
      "HSKの単語、クイズ、音声、学習の記録。ひとつずつ身につけながら、パソコンでもスマートフォンでも、いつもの続きから学べます。",
    platforms: "Web · iOS / Android 2.0.0",
    primary: { label: "Hanlu で学ぶ", href: "https://hanlu.app/learn" },
    links: [
      {
        label: "App Store",
        href: "https://apps.apple.com/jp/app/hanlu/id6760371605",
      },
      {
        label: "Google Play",
        href: "https://play.google.com/store/apps/details?id=com.hanlu.app",
      },
      { label: "Hanlu 公式サイト", href: "https://hanlu.app/about" },
    ],
    features: [
      {
        title: "覚える言葉を、見つける。",
        text: "HSK 3.0に準拠した1〜6級・上級の単語を、ピンイン・例文・音声と一緒に学習。ダウンロードした単語データはオフラインでも使えます。",
      },
      {
        title: "覚えたつもりを、確かめる。",
        text: "4択・タイピング・リスニングで復習。間違えた単語を自動でマークし、苦手な語に集中できます。単語・例文の音声は再生速度も調整できます。",
      },
      {
        title: "端末が変わっても、続きから。",
        text: "学習記録をデバイス間で同期。まとまった時間にも、ちょっとした隙間にも。",
      },
    ],
    notes: [
      "Web版と各ストア版は、Hanluの公式ページから利用できます。",
      "アカウントや学習データはHanlu側で管理されます。",
    ],
    image: {
      src: "/projects/hanlu.webp",
      alt: "Hanluの学習記録をパソコンとモバイルで表示",
      width: 2880,
      height: 1800,
    },
    motif: "学 / 习",
    visualLabel: "ONE MORE WORD. ONE MORE DAY.",
    tone: "mint",
  },
  {
    slug: "hanlu-dict",
    name: "Hanlu Dict",
    category: "Learning & language",
    eyebrow: "LOOK IT UP. KEEP IT.",
    headline: "調べた中国語を、そのまま覚える。",
    description:
      "日本語・簡体字・ピンインからすぐ引ける中国語辞書。意味、発音、例文、HSKレベルをひとつの画面で確かめ、気になった語はHanluで復習できます。",
    platforms: "Web · iOS 1.0.4 · Android 1.0.6",
    primary: { label: "Hanlu Dictを引く", href: "https://dict.hanlu.app" },
    links: [
      {
        label: "App Store",
        href: "https://apps.apple.com/jp/app/hanlu-dict/id6776096856",
      },
      {
        label: "Google Play",
        href: "https://play.google.com/store/apps/details?id=com.hanlu.dict",
      },
      { label: "Hanluで復習する", href: "https://hanlu.app/learn" },
      { label: "Hanlu Dictについて", href: "https://dict.hanlu.app/about" },
    ],
    features: [
      {
        title: "ことばを、すぐ引く。",
        text: "日本語・簡体字・ピンインから検索。声調記号がなくても、知りたい一語にまっすぐ辿り着けます。",
      },
      {
        title: "使い方まで、確かめる。",
        text: "意味だけでなく、発音、例文、HSKレベルを並べて表示。単語が実際にどう使われるかまで読めます。",
      },
      {
        title: "調べた先を、覚える。",
        text: "気になった語はスターに保存。Hanluの学習画面で、クイズと音声を使って復習できます。",
      },
    ],
    notes: [
      "調べるだけならアカウント登録は不要です。",
      "スターの保存とHanluへの引き継ぎにはログインが必要です。",
      "対応する配布先・動作環境はリンク先で確認してください。",
    ],
    image: {
      src: "/projects/hanlu-dict.webp",
      alt: "Hanlu Dictを表示するパソコン、タブレット、スマートフォン",
      width: 2880,
      height: 1800,
    },
    motif: "词 / 典",
    visualLabel: "LOOK IT UP. KEEP IT.",
    tone: "cream",
  },
  {
    slug: "furigana-keyboard",
    name: "Furigana Keyboard",
    category: "Learning & language",
    eyebrow: "WRITE IT. READ IT. SAY IT.",
    headline: "書いて、読んで、日本語をつなぐ。",
    description:
      "手書きとローマ字で入力できる日本語キーボード。ふりがな付きの変換候補から、読みを確かめながら言葉を選べます。",
    platforms: "Android 7.0+ · 1.0.0-rc.5",
    primary: {
      label: "Android版をダウンロード",
      href: "https://downloads.takeruf.com/furigana-keyboard/1.0.0-rc.5.apk",
    },
    links: [
      { label: "プライバシーポリシー", href: "/projects/furigana-keyboard/privacy", internal: true },
      { label: "利用規約", href: "/projects/furigana-keyboard/terms", internal: true },
      { label: "GitHub", href: "https://github.com/TakeruF/furigana_keyboard" },
    ],
    features: [
      {
        title: "読めない漢字も、書いて探す。",
        text: "手書きした文字を端末内で認識。連続入力や並べて書く入力にも対応しています。",
      },
      {
        title: "候補に、読みの手がかりを。",
        text: "辞書に基づく読みを変換候補に表示。かな・ローマ字表示を選びながら、日本語入力を進められます。",
      },
      {
        title: "基本の入力は、オフライン。",
        text: "認識と辞書検索、ローマ字のかな漢字変換は端末内で処理。通信できない場所でも使えます。",
      },
    ],
    notes: [
      "Androidの追加認識モデルや辞書の更新にはダウンロードが必要な場合があります。",
      "手書き内容や入力した文章を認識のために外部へ送信しません。",
      "Android版はこのページからダウンロードできます。iOS版は一般配布前です。",
    ],
    image: {
      src: "/projects/furigana-pixel-10-pro-v2.png",
      alt: "Pixel 10 Proのモックアップに表示した手書き入力とふりがな付き変換候補",
      width: 512,
      height: 1080,
      portrait: true,
    },
    motif: "あ / 字",
    visualLabel: "A WAY INTO JAPANESE.",
    tone: "cream",
  },
  {
    slug: "per-app-language",
    name: "Per-App Language",
    category: "Learning & language",
    eyebrow: "YOUR APPS. YOUR LANGUAGES.",
    headline: "このアプリは、この言語で。",
    description:
      "端末の言語はそのままに、Androidアプリごとに表示言語を選べます。言語別にアプリを探したり、設定をJSONに保存して新しい端末で復元したりできます。",
    platforms: "Android 13+ · Shizuku · 1.1.0 · Google Play",
    primary: {
      label: "Google Play",
      href: "https://play.google.com/store/apps/details?id=com.takeruf.perapplocale",
    },
    links: [
      { label: "ShizuStore", href: "https://shizustore.com/apps/android-perapp-language-selector" },
      {
        label: "GitHub APK",
        href: "https://github.com/TakeruF/android-perapp-language-selector/releases/latest",
      },
      {
        label: "GitHub・使い方",
        href: "https://github.com/TakeruF/android-perapp-language-selector",
      },
      {
        label: "プライバシーポリシー",
        href: "/projects/per-app-language/privacy",
        internal: true,
      },
    ],
    features: [
      {
        title: "アプリを選んで、言語を選ぶ。",
        text: "インストール済みアプリの一覧から対象を探し、使いたい言語を指定できます。",
      },
      {
        title: "システム標準の一覧を、補う。",
        text: "Androidの標準設定で言語変更の対象にならないアプリにも、Shizukuを通じて設定を適用します。",
      },
      {
        title: "必要な処理は、端末の中で。",
        text: "アプリ一覧や設定の処理は端末内で完結。インターネット権限を持たず、広告・解析SDKも含みません。設定済み・未設定・割り当て言語で一覧を絞り込めます。",
      },
    ],
    notes: [
      "Android 13以降と、セットアップ済みのShizukuが必要です。",
      "アプリ自体に存在しない翻訳を追加するものではありません。",
      "Shizukuの許可は利用者が管理し、いつでも取り消せます。",
    ],
    image: perAppList,
    gallery: [
      perAppList,
      perAppScreenshot(locale, "picker", "アプリの対応言語を確認して、言語と地域を選択"),
      perAppScreenshot(locale, "filter", "英語に設定したアプリだけを表示"),
      perAppScreenshot(locale, "backup", "言語設定をJSONに保存・復元"),
      perAppScreenshot(locale, "setup", "Shizukuのセットアップガイド"),
      perAppScreenshot(locale, "help", "できること・できないことのヘルプ"),
    ],
    motif: "Aa / あ",
    visualLabel: "A LANGUAGE FOR EVERY APP.",
    tone: "blue",
  },
  {
    slug: "english-words",
    name: "英単語マスター",
    category: "Learning & language",
    eyebrow: "ONE WORD AT A TIME",
    headline: "一語ずつ、わかるを増やす。",
    description:
      "英単語の意味だけでなく、語源や例文まで。カードをめくる感覚で学び、一覧で振り返る、シンプルな英単語学習ツールです。",
    platforms: "Web",
    primary: {
      label: "英単語マスターを開く",
      href: "https://eitango-chi.vercel.app",
    },
    links: [],
    features: [
      {
        title: "一枚のカードに、ひとつの言葉。",
        text: "単語・意味・語源・例文をまとめて表示。縦に送るカード表示と、見渡しやすい一覧表示を切り替えられます。",
      },
      {
        title: "覚えたい言葉に、絞り込む。",
        text: "カテゴリー・重要度・検索で対象を選択。意味を隠す機能やシャッフルで、復習のしかたを変えられます。",
      },
      {
        title: "習得済みを、記録する。",
        text: "覚えた単語に印をつけて、未習得の単語だけを表示。記録は利用中のブラウザに保存されます。",
      },
    ],
    notes: [
      "習得記録はブラウザ・端末ごとに保存されます。",
      "アプリのURLはそのままなので、同じブラウザで保存済みの記録を引き続き使えます。",
    ],
    motif: "word.",
    visualLabel: "A LITTLE MORE, EVERY DAY.",
    tone: "mint",
  },
  {
    slug: "ai-dict",
    name: "AI Dict",
    category: "Learning & language",
    eyebrow: "WORDS, WITH A LITTLE MORE CONTEXT",
    headline: "意味の、その先まで。",
    description:
      "中国語・日本語の言葉を、例文や使い方と一緒に調べるAI辞書。自分のAIプロバイダーを選び、学習リストやクイズにつなげられます。",
    platforms: "Web · Android 7.0+ · 0.4.0 / Beta",
    primary: { label: "AI Dict を開く", href: "https://aidict.me" },
    links: [
      {
        label: "Android APK",
        href: "https://github.com/TakeruF/ai_dict/releases/latest",
      },
      { label: "GitHub", href: "https://github.com/TakeruF/ai_dict" },
    ],
    features: [
      {
        title: "文脈と一緒に、言葉を知る。",
        text: "意味・ピンイン・品詞・用法・例文をまとめて生成。中国語から日本語・英語、日本語から中国語を調べられます。",
      },
      {
        title: "自分のプロバイダーを使う。",
        text: "対応するAIサービスを設定から選び、自分のAPIキーで利用する構成です。",
      },
      {
        title: "調べたら、復習へ。",
        text: "HSK単語、4択クイズ、間隔反復、フラッシュカードを、日々の学習に取り入れられます。",
      },
    ],
    notes: [
      "ベータ版です。AIによる回答には誤りが含まれる場合があります。",
      "検索語とAPIキーは、選択したAIプロバイダーに端末から直接送信されます。各社の利用条件・料金が適用されます。",
      "iOS版は開発中で、一般配布は行っていません。",
    ],
    image: {
      src: "/projects/ai-dict.png",
      alt: "中国語の単語を日本語で検索したAI Dictのデスクトップ画面",
      width: 2880,
      height: 1800,
    },
    motif: "词 / 言",
    visualLabel: "MEANING, IN CONTEXT.",
    tone: "cream",
  },
  {
    slug: "token-meter",
    name: "Token Meter",
    category: "Developer tools",
    eyebrow: "STAY IN YOUR FLOW",
    headline: "AIの使用量を、ひと目で。",
    description:
      "Claude Code、Codex、Copilot CLI、Antigravity CLI、Kimi Code CLI、ZCodeの利用状況をメニューバーとウィジェットに。作業の流れを止めずに、使用量と残り枠を確認するmacOSアプリです。",
    platforms: "macOS 14+ · Apple Silicon / Intel · 1.4.2",
    primary: {
      label: "最新版をダウンロード",
      href: "https://github.com/TakeruF/token_meter/releases/latest",
    },
    links: [
      { label: "更新履歴", href: "/projects/token-meter/releases", internal: true },
      { label: "プライバシーポリシー", href: "/projects/token-meter/privacy", internal: true },
      { label: "GitHub", href: "https://github.com/TakeruF/token_meter" },
    ],
    features: [
      {
        title: "視線のすぐ先に、使用状況。",
        text: "プロバイダーごとにメニューバーとポップオーバーへの表示を選択。非表示でも集計は続き、ダッシュボードとウィジェットでは有効なすべてのプロバイダーを確認できます。",
      },
      {
        title: "気になったら、詳しく。",
        text: "日別・モデル別のトークン使用量や期間比較をダッシュボードに。どこで使ったかを振り返れます。",
      },
      {
        title: "それぞれのデータを、正確に。",
        text: "プロバイダーが報告する枠と、ローカルログから集計する履歴を区別。取得できない残量を推測で埋めません。",
      },
    ],
    notes: [
      "現在のサポート対象はmacOSです。Windows版の開発・配布は停止しています。",
      "履歴はローカルで集計します。Claudeの残量取得は任意です。Codexの利用枠リセット後は、最新情報の更新待ちであることを表示します。",
      "日本語・English・中文・한국어に対応しています。",
    ],
    image: {
      src: "/projects/token-meter-detail.webp",
      alt: "Token Meterのメニューバーと3サイズのデスクトップウィジェット",
      width: 1600,
      height: 1000,
    },
    motif: "↗ / %",
    visualLabel: "MORE FOCUS. LESS GUESSWORK.",
    tone: "mint",
  },
  {
    slug: "china-rail-mcp",
    name: "China Rail MCP",
    category: "Open source & MCP",
    eyebrow: "RAILWAY DATA, IN YOUR AI WORKFLOW",
    headline: "中国の鉄道を、AIに聞ける。",
    description:
      "12306の公式情報をもとに、駅・時刻・参考運賃・停車駅・空席を読み取り専用で検索。いつものAIクライアントから、旅の情報にアクセスするためのMCPサーバーです。",
    platforms: "MCP · Node.js",
    primary: {
      label: "導入ガイドを見る",
      href: "https://github.com/TakeruF/china-rail-mcp#readme",
    },
    links: [
      {
        label: "はじめてのMCPガイド",
        href: "https://takeruf.github.io/silkroad-mcp/en/guides/china-rail/",
      },
    ],
    features: [
      {
        title: "駅名から、具体的な列車へ。",
        text: "駅候補を解決してから列車を検索。出発・到着時刻、所要時間、参考運賃や空席を取得します。",
      },
      {
        title: "会話から、根拠のある情報へ。",
        text: "対応するMCPクライアントに接続し、自然な質問を具体的な検索条件に変えて調べられます。",
      },
      {
        title: "読み取り専用の、小さな道具。",
        text: "12306へのログインやユーザーCookieを必要とせず、情報の検索に範囲を絞っています。",
      },
    ],
    notes: [
      "中国鉄路・12306とは無関係の非公式プロジェクトです。",
      "予約、決済、キャンセル待ち、アカウント操作は行いません。",
      "時刻・参考価格・空席は照会時点の情報で、販売状況や上流サービスの状態により変化します。",
    ],
    image: {
      src: "/projects/china-rail.webp",
      alt: "China Rail MCPを接続したChatGPTで列車情報を検索した公開デモ",
      width: 700,
      height: 1526,
      portrait: true,
    },
    motif: "站 → 站",
    visualLabel: "A CLEARER ROUTE TO RAILWAY DATA.",
    tone: "blue",
  },
  {
    slug: "japan-rail-mcp",
    name: "Japan Rail MCP",
    category: "Open source & MCP",
    eyebrow: "A SHINKANSEN-FIRST START",
    headline: "日本の鉄道を、つながるデータに。",
    description:
      "新幹線を中心に、日本の駅・時刻表・運賃・停車駅を扱う読み取り専用MCPサーバー。共通の形で鉄道情報を取り出すための、実験的な取り組みです。",
    platforms: "MCP · Node.js 22+",
    primary: {
      label: "GitHub・導入方法",
      href: "https://github.com/TakeruF/japan-rail-mcp",
    },
    links: [],
    features: [
      {
        title: "駅を、曖昧なままにしない。",
        text: "日本語・英語・ローマ字で駅を検索。APIキーなしでも、新幹線を中心とした同梱駅カタログを使えます。",
      },
      {
        title: "時刻と運賃を、構造化。",
        text: "駅すぱあとAPIのキーを設定すると、対応プランの範囲で直通列車の時刻、運賃、席種、停車駅を取得できます。",
      },
      {
        title: "何ができるかも、明示する。",
        text: "データの出典と対応範囲を返し、提供していない機能は未対応として扱います。",
      },
    ],
    notes: [
      "現在は実験的な新幹線中心の実装です。公式の鉄道・MCP標準ではありません。",
      "リアルタイムの照会には、導入者自身の駅すぱあとAPIキーと対応プランが必要です。",
      "空席照会・乗換経路検索・予約には対応していません。",
    ],
    motif: "駅 → 駅",
    visualLabel: "STRUCTURED DATA. CLEAR BOUNDARIES.",
    tone: "cream",
    workState: "under-development",
  },
  {
    slug: "waseda-portal-mcp",
    name: "Waseda Portal MCP",
    category: "Open source & MCP",
    eyebrow: "A CLEARER VIEW OF YOUR CLASSES",
    headline: "授業の情報を、見つけやすく。",
    description:
      "公開Webシラバスの検索と、本人の端末で使う授業・締切の読み取り専用ツール。早稲田大学の情報へアクセスするための非公式プロジェクトです。",
    platforms: "Web search · MCP",
    primary: {
      label: "公開シラバス検索を開く",
      href: "https://waseda-portal-mcp.vercel.app",
    },
    links: [
      {
        label: "GitHub・導入方法",
        href: "https://github.com/TakeruF/waseda-portal-mcp",
      },
    ],
    features: [
      {
        title: "シラバスを、探しやすく。",
        text: "科目名や担当者などから公開シラバスを検索。概要、授業計画、評価方法などの確認を支えます。",
      },
      {
        title: "授業と締切を、ひとつの流れに。",
        text: "ローカルのMCPでは、本人がログインしたMoodleやMyWasedaの情報を読み取り専用でまとめます。",
      },
      {
        title: "公開情報と、個人の情報を分ける。",
        text: "公開Webは認証セッションを持ちません。個人向け連携は本人の端末内で利用する設計です。",
      },
    ],
    notes: [
      "早稲田大学とは無関係で、大学による承認・保証・サポートはありません。",
      "公開Webに大学のパスワードや認証Cookieを入力・送信する必要はありません。",
      "ネイティブコンパニオンは初期実装です。一般配布された製品としては扱っていません。",
    ],
    motif: "学 / 知",
    visualLabel: "FIND THE INFORMATION YOU NEED.",
    tone: "mint",
  },
  {
    slug: "silkroad-mcp",
    name: "Silkroad MCP",
    category: "Open source & MCP",
    eyebrow: "BETTER, WHEN CONNECTED",
    headline: "AIと、ふだん使う世界をつなぐ。",
    description:
      "アジアのサービスやデバイス、標準プロトコルとAIをつなぐためのカタログ。MCPサーバー、再利用できる部品、実装の設計資料をまとめています。",
    platforms: "Documentation · English / 中文",
    primary: {
      label: "カタログを読む",
      href: "https://takeruf.github.io/silkroad-mcp/en/",
    },
    links: [
      { label: "简体中文", href: "https://takeruf.github.io/silkroad-mcp/zh/" },
      { label: "GitHub", href: "https://github.com/TakeruF/silkroad-mcp" },
    ],
    features: [
      {
        title: "つなぎたいものから、探す。",
        text: "鉄道、メール、サービス連携。各プロジェクトが扱う機能・対応状況・認証方法をまとめて確認できます。",
      },
      {
        title: "最初の接続まで、道案内。",
        text: "初めてMCPを使う人向けに、クライアントの選択からセットアップ、実際の呼び出しまでのガイドを用意しています。",
      },
      {
        title: "部品も、考え方も共有する。",
        text: "公開ソースに加え、再利用できる設計やテンプレート、機械可読のカタログを掲載しています。",
      },
    ],
    notes: [
      "個々のサービスの利用条件や認証要件は、各プロジェクトの案内を確認してください。",
      "公開ソース、非公開実装、公開設計資料の有無を区別して掲載しています。",
    ],
    motif: "＊",
    visualLabel: "TOOLS, IDEAS, AND CONNECTIONS.",
    tone: "blue",
  },
  {
    slug: "mcp-mail-core",
    name: "MCP Mail Core",
    category: "Open source & MCP",
    eyebrow: "MAIL, WITH CLEAR CONTEXT",
    headline: "複数のメールを、確かな文脈で。",
    description:
      "複数アカウントのメール連携を支えるMCP基盤。どのアカウントの情報か、どの操作を許可したかを明確にしながら、AIとメールをつなぎます。",
    platforms: "Developer library · MCP",
    primary: {
      label: "GitHub・導入方法",
      href: "https://github.com/TakeruF/mcp-mail-core",
    },
    links: [],
    features: [
      {
        title: "アカウントを、混同しない。",
        text: "安定したアカウントIDと出典付きの結果で、複数メールボックスの読み取りを扱います。",
      },
      {
        title: "操作には、明確な確認を。",
        text: "書き込みはアカウントを指定し、同じ呼び出しの中で明示的な確認を要求。永久削除の機能は持ちません。",
      },
      {
        title: "プロバイダーを、共通の基盤で。",
        text: "Gmailの実行可能なアダプターと、QQ Mail・iCloud Mailなどの独立した実装を支える契約・ライブラリを提供します。",
      },
    ],
    notes: [
      "メールをこの紹介サイトに接続するものではありません。導入先のMCP環境で設定します。",
      "利用者自身による各アカウントの認証・権限付与が必要です。",
      "機能・配布形態・導入手順はリポジトリの最新版を確認してください。",
    ],
    motif: "@ / →",
    visualLabel: "THE RIGHT ACCOUNT. THE RIGHT ACTION.",
    tone: "mint",
  },
  ];
}

export const products = catalog("en");
const chineseProducts = catalog("zh");

export function productPath(slug: string) {
  return `/projects/${slug}`;
}
export function findProduct(slug: string, locale: Locale) {
  return (locale === "zh" ? chineseProducts : products).find((product) => product.slug === slug);
}

export const workProducts = products.filter(
  (product) => product.workState !== "hidden",
);

export function hasDetailPage(product: Product) {
  return (
    product.slug !== "f1-harmony" &&
    product.slug !== "hanlu" &&
    product.slug !== "hanlu-dict" &&
    product.workState !== "under-development"
  );
}

export function productHref(slug: string) {
  if (slug === "hanlu") return "https://hanlu.app/about";
  if (slug === "hanlu-dict") return "https://dict.hanlu.app/about";
  if (slug === "f1-harmony") return "https://takeruf.github.io/f1-harmony/";
  return productPath(slug);
}
