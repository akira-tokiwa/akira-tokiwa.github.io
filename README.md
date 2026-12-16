# Akira Tokiwa — Personal Portal

Vite + React + TypeScript で構築した、日英切り替え対応の個人ポータルサイトです。`main` ブランチへ push すると GitHub Actions で自動ビルドされ、GitHub Pages に公開されます。

## コンテンツの編集方法

プロフィール・経歴・スキル・制作物・記事・SNS リンクはすべて以下の 1 ファイルにまとまっています。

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

1. GitHub で新しい公開リポジトリ **`akira-tokiwa.github.io`** を作成します（別名のリポジトリでも動作します）。
2. このディレクトリを push します:
   ```bash
   git remote add origin https://github.com/akira-tokiwa/akira-tokiwa.github.io.git
   git push -u origin main
   ```
3. GitHub リポジトリの **Settings → Pages → Build and deployment → Source** を **GitHub Actions** に変更します。
4. Actions タブの `Deploy to GitHub Pages` が完了すると、`https://akira-tokiwa.github.io/` で公開されます。
