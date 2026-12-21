# Token Meter プライバシーポリシー

> 公開ページ: <https://takeruf.com/ja/projects/token-meter/privacy>（English / 中文 / 한국어 は `/en` `/zh` `/ko`）

最終更新日: 2026年12月21日

Token Meterは、Claude Code、Codex、Copilot CLI、Antigravity CLI、Kimi Code CLIおよびZCodeの利用状況をユーザー自身のMac上で確認するためのアプリです。

## 取り扱うデータ

- `~/.claude/projects`、`~/.codex/sessions`、`~/.copilot/session-state`、
  `~/.gemini/antigravity-cli/conversations`、`~/.kimi-code/sessions`、`~/.zcode/cli/db/db.sqlite`内の
  利用量関連フィールド（Copilot CLI・Antigravity CLI・Kimi Code CLI・ZCodeは有効化した場合のみ）
- Claude CodeがmacOS Keychainに保存したOAuthアクセストークン（Claude連携を明示的に有効化した場合のみ）
- `agy usage`が出力する利用率とリセット時刻（Antigravity CLIを有効化した場合。利用枠照会はデフォルトでオンで、設定でオフにできます）
- トークン数、日時、モデル名、使用率、リセット時刻

プロンプト本文と応答本文は保存しません。OAuthアクセストークンとKeychainの生データを、ログ、
UserDefaults、SQLite、Analytics、クラッシュレポート、平文ファイルへ保存しません。
Keychainの読み取り確認を減らすため、アクセストークン（有効期限を含む。リフレッシュトークンは含まない）と
プラン表示用の項目（`subscriptionType`・`rateLimitTier`）のコピーだけをmacOS KeychainのToken Meter専用項目に
保存します。Claude連携をオフにすると削除します。

## 外部送信

Claude連携を有効にした場合、OAuthアクセストークンをAnthropicの使用量照会エンドポイントへの
認証にのみ使用します。Token Meter独自のサーバー、広告事業者、Analytics事業者へデータを送信しません。

Antigravityの利用枠照会が有効な場合（Antigravity CLIを有効にするとデフォルトで有効）、Token MeterはMac上で`agy usage`コマンドを実行します。
利用枠の問い合わせはagyが自身のサインインでGoogleへ行い、Token Meterはagyのサインイン情報を読み取りません。
取得した利用率とリセット時刻だけを表示に使います。

macOS版でアプリの更新確認を有効にしている場合、GitHub上の更新フィードへ接続し、更新のダウンロード時は
GitHub Releasesへ接続します。プロンプト、応答、トークン使用量、OAuthアクセストークンは更新確認に
含めません。自動更新確認はSettings > Updatesから無効化できます。

## ローカル保存

集計データはApplication Support領域とWidget表示用のApp Groupコンテナへ保存します。
これらにOAuthアクセストークンは含まれません。アクセストークンのコピーはmacOS KeychainのToken Meter専用項目
（`com.tokenmeter.app.claude-access-token`）にだけ保存し、Widgetには渡しません。

## ユーザーによる制御

Claude連携とAntigravityの利用枠照会は、いつでも設定画面から無効化できます。Claude連携を無効にすると、Keychainに保存したアクセストークンのコピーも削除します。設定にはローカル履歴を削除する操作もあります。アプリを削除した後に関連データも削除したい場合は、Token MeterのApplication SupportディレクトリとApp Groupコンテナ、およびKeychainの`com.tokenmeter.app.claude-access-token`項目を削除できます。

## 問い合わせ

不具合やプライバシーに関する問い合わせは、
[GitHub Issues](https://github.com/TakeruF/token_meter/issues)から連絡してください。
