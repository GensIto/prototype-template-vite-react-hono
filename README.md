## プロジェクト概要

このプロジェクトは、以下の技術スタックを使用したECサイトのプロトタイプです：

- **フロントエンド**: React 19, TanStack Router, Tailwind CSS
- **バックエンド**: Hono (Cloudflare Workers)
- **データベース**: Drizzle ORM + D1 Database
- **UI ライブラリ**: shadcn/ui

## 必要なソフトウェア

- Node.js v22.15.1以上
- npm 11.4.0以上

## 環境構築と実行手順

### 初期設定

```bash
# 環境設定ファイルをコピー。コピー後値を入れてください。
cp .env.example .env
cp wrangler.example.json wrangler.json

# DBのmigrateを行う
npm run db:gen
npm run db:migrate

# 依存関係をインストール
npm install

# サーバー起動
npm run dev
```

## db

table の更新がしたいときは、`src//worker/infrastructure/db/schema.ts`を更新してください
table 定義を更新したら以下の順番で実行してください

```
npm run db:gen
npm run db:migrate
```

本番環境にmigrateを行いたいときは以下を実行してください

```
db:migrate:remote
```

## deploy

```
cp wrangler.example.json wrangler.json
```

を行い実際の環境の値を反映させてください。以下を実行すると本番環境にdeployされます

```
npm run deploy
```
