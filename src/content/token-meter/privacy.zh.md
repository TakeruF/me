# Token Meter 隐私政策

最后更新：2026 年 12 月 1 日

Token Meter 是一款在你自己的 Mac 上查看 Claude Code、Codex 与 Copilot CLI 使用情况的应用。

## 处理的数据

- `~/.claude/projects`、`~/.codex/sessions`、`~/.copilot/session-state` 中与用量相关的字段
- Claude Code 保存在 macOS 钥匙串中的 OAuth 访问令牌（仅在你明确启用 Claude 集成时）
- 令牌数量、日期时间、模型名称、使用率与重置时间

不保存提示词正文与回复正文。不会将 OAuth 访问令牌与钥匙串原始数据写入日志、
UserDefaults、SQLite、分析服务、崩溃报告或明文文件。

## 对外发送

启用 Claude 集成时，OAuth 访问令牌仅用于向 Anthropic 的用量查询端点进行认证。
不会向 Token Meter 自有服务器、广告服务商或分析服务商发送数据。

在 macOS 版启用更新检查时，应用会连接 GitHub 上的更新源，下载更新时连接 GitHub Releases。更新检查不包含提示词、回复、令牌用量或 OAuth 访问令牌。自动更新检查可在 Settings > Updates 中关闭。

## 本地存储

macOS 版的汇总数据保存在 Application Support 区域以及供小组件显示使用的 App Group 容器中。
保存的内容不包含 OAuth 访问令牌。

## 用户的控制权

可随时在设置中关闭 Claude 集成。设置中同样提供删除本地历史的操作。卸载应用后若希望一并删除 macOS 上的相关数据，可删除 Token Meter 的 Application Support 目录与 App Group 容器。

## 联系方式

如遇问题或有隐私方面的疑问，请通过
[GitHub Issues](https://github.com/TakeruF/token_meter/issues) 联系。
