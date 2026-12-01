# Token Meter プライバシーポリシー

> 公開ページ: <https://takeruf.com/ja/projects/token-meter/privacy>（English / 中文 / 한국어 は `/en` `/zh` `/ko`）

最終更新日: 2026年12月1日

Token Meterは、Claude Code、CodexおよびCopilot CLIの利用状況をユーザー自身のMac上で確認するためのアプリです。

## 取り扱うデータ

- `~/.claude/projects`、`~/.codex/sessions`、`~/.copilot/session-state`内の利用量関連フィールド
- Claude CodeがmacOS Keychainに保存したOAuthアクセストークン（Claude連携を明示的に有効化した場合のみ）
- トークン数、日時、モデル名、使用率、リセット時刻

プロンプト本文と応答本文は保存しません。OAuthアクセストークンとKeychainの生データを、ログ、
UserDefaults、SQLite、Analytics、クラッシュレポート、平文ファイルへ保存しません。

## 外部送信

Claude連携を有効にした場合、OAuthアクセストークンをAnthropicの使用量照会エンドポイントへの
認証にのみ使用します。Token Meter独自のサーバー、広告事業者、Analytics事業者へデータを送信しません。

macOS版でアプリの更新確認を有効にしている場合、GitHub上の更新フィードへ接続し、更新のダウンロード時は
GitHub Releasesへ接続します。プロンプト、応答、トークン使用量、OAuthアクセストークンは更新確認に
含めません。自動更新確認はSettings > Updatesから無効化できます。

## ローカル保存

集計データはApplication Support領域とWidget表示用のApp Groupコンテナへ保存します。
保存対象にOAuthアクセストークンは含まれません。

## ユーザーによる制御

Claude連携はいつでも設定画面から無効化できます。設定にはローカル履歴を削除する操作もあります。アプリを削除した後に関連データも削除したい場合は、Token MeterのApplication SupportディレクトリとApp Groupコンテナを削除できます。

## 問い合わせ

不具合やプライバシーに関する問い合わせは、
[GitHub Issues](https://github.com/TakeruF/token_meter/issues)から連絡してください。
