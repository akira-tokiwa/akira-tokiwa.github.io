# 常盤 晟 / Akira Tokiwa — Personal Portal

Vite + React + TypeScript で構築した、日英切り替え対応の個人ポータルサイトです。`main` ブランチへ push すると GitHub Actions で自動ビルドされ、GitHub Pages に公開されます。

## コンテンツの編集方法

プロフィール・経歴・論文・学会発表・リポジトリ・技術記事・公開アカウントはすべて以下の 1 ファイルにまとまっています。

- `src/data/siteData.ts`

## ローカル開発

```bash
npm install
npm run dev
```

本番ビルドの確認:

```bash
npm run build
npm run preview
```

## GitHub Pages への公開手順

1. GitHub（`@atokiwa-tech`）で新しい公開リポジトリ **`atokiwa-tech.github.io`** を作成します（別名のリポジトリでも動作します）。
2. このディレクトリを push します:
   ```bash
   git remote add origin https://github.com/atokiwa-tech/atokiwa-tech.github.io.git
   git push -u origin main
   ```
3. GitHub リポジトリの **Settings → Pages → Build and deployment → Source** を **GitHub Actions** に変更します。
4. Actions タブの `Deploy to GitHub Pages` が完了すると、`https://atokiwa-tech.github.io/` で公開されます。
