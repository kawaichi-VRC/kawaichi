# CAST ROOM
GitHub Pages + Supabase で動かすキャスト紹介サイトです。

## 公開設定
GitHubの Settings → Pages → Build and deployment → Deploy from a branch → main / (root) を選択します。

## Supabase接続
config.js の SUPABASE_PUBLISHABLE_KEY に Supabase Dashboard → Project Settings → API Keys の publishable key を設定してください。secret / service_role keyはブラウザへ置かないでください。

## 現在の実装
- トップページ / キャスト一覧
- Supabaseから公開済みプロフィールを取得
- 個人プロフィール表示
- データベースとRLSの初期設定はSupabase側に適用済み

管理画面、招待と登録申請、運営ロール設定、プロフィール編集は次の開発段階です。未実装の管理機能を公開運用しないでください。