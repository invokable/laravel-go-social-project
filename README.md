# Laravel Go Social Demo

A live demo of [laravel-go-social](https://github.com/invokable/laravel-go-social),
the additional social login providers (GitLab, Discord, LINE, Amazon) for
[Laravel for Go](https://laravel.com/go).

laravel-go-social の動作デモです。GitLab / Discord / LINE / Amazon でログインすると、
プロバイダーから取得したプロフィール（アバター・名前・ニックネーム・メール・ID）を
その場で表示します。Laravel の認証は使わず、ユーザー登録も行われません。
プロフィールは表示後に破棄されます。

Note: LINE has no email in the Go package, because LINE only issues the
email address in the ID token and the profile API does not return it.
（Go版の LINE はメールアドレスを取得できません。）

## Setup

Requires Go 1.27+, Node.js, and PostgreSQL (the starter default).

```shell
cp .env.example .env   # then set APP_KEY and DATABASE_URL
npm install
npm run build
laravel migrate
laravel dev
```

Open http://localhost:8000 and use the login buttons.

## Provider credentials

Create an OAuth application in each provider's developer console, register
the callback URL, and set the credentials in `.env` (never commit them):

| Provider | Environment variables | Callback URL to register |
| --- | --- | --- |
| GitLab | `GITLAB_CLIENT_ID` / `GITLAB_CLIENT_SECRET` (`GITLAB_URL` for self-hosted) | `{APP_URL}/auth/gitlab/callback` |
| Discord | `DISCORD_CLIENT_ID` / `DISCORD_CLIENT_SECRET` | `{APP_URL}/auth/discord/callback` |
| LINE | `LINE_CLIENT_ID` / `LINE_CLIENT_SECRET` | `{APP_URL}/auth/line/callback` |
| Amazon | `AMAZON_CLIENT_ID` / `AMAZON_CLIENT_SECRET` | `{APP_URL}/auth/amazon/callback` |

For local development, register `http://localhost:8000/auth/{provider}/callback`
as well. A provider without credentials returns 404 on its redirect route.

## Deployment

Deployed on [Laravel Cloud](https://laravel.com/cloud) from this repository.
Set the provider credentials above (and `APP_ENV=production`,
`APP_DEBUG=false`) in the environment settings, and register the production
callback URLs in each provider's console.

## License

MIT
