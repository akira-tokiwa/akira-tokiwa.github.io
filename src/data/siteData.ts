export type Lang = 'ja' | 'en'

export interface BilingualText {
  ja: string
  en: string
}

export interface TimelineItem {
  period: string
  role: BilingualText
  organization: BilingualText
  summary: BilingualText
}

export interface SkillGroup {
  category: BilingualText
  items: string[]
}

export type ProjectCategory = 'web' | 'tool' | 'experiment'

export interface ProjectItem {
  id: string
  year: string
  category: ProjectCategory
  title: BilingualText
  description: BilingualText
  tags: string[]
  repoUrl?: string
  liveUrl?: string
  featured?: boolean
}

export type PostKind = 'article' | 'note' | 'update'

export interface PostItem {
  id: string
  date: string
  kind: PostKind
  title: BilingualText
  summary: BilingualText
  readingTime: BilingualText
  externalUrl?: string
  body: {
    ja: string[]
    en: string[]
  }
}

export interface SocialLink {
  id: 'github' | 'x' | 'zenn' | 'note' | 'linkedin' | 'email'
  label: string
  handle: string
  description: BilingualText
  url: string
}

export const siteData = {
  profile: {
    name: 'Akira Tokiwa',
    monogram: 'AT',
    handle: '@akira-tokiwa',
    email: 'tokiwakiraft@gmail.com',
    location: {
      ja: 'Japan',
      en: 'Japan',
    },
    status: {
      ja: '個人ポータル・ポートフォリオ',
      en: 'Personal Portal & Portfolio',
    },
    role: {
      ja: 'Software Engineer / Creator',
      en: 'Software Engineer / Creator',
    },
    tagline: {
      ja: 'シンプルで心地よいソフトウェアと、日々の学びをまとめる場所。',
      en: 'Building calm, thoughtful software and sharing what I learn along the way.',
    },
    bio: {
      ja: [
        'Akira Tokiwa の個人ポータルサイトです。Web アプリケーション開発や小さなツール作り、技術的なメモや制作物をここにまとめています。',
        'このプロフィール文や経歴・制作物・記事は src/data/siteData.ts を編集するだけで簡単に更新できます。まずはテンプレートとして公開し、日々の活動に合わせて育てていく構成にしています。',
      ],
      en: [
        "Welcome to Akira Tokiwa's personal portal — a quiet home for my web applications, small tools, technical notes, and ongoing experiments.",
        'Everything on this page — bio, timeline, projects, articles, and links — is driven by src/data/siteData.ts so it can be updated effortlessly as my work evolves.',
      ],
    },
  },

  nav: {
    about: { ja: 'プロフィール', en: 'About' },
    projects: { ja: '制作物', en: 'Projects' },
    writing: { ja: '記事・メモ', en: 'Writing' },
    links: { ja: 'リンク', en: 'Links' },
  },

  ui: {
    viewProjects: { ja: '制作物を見る', en: 'View Projects' },
    contactLinks: { ja: 'リンク・連絡先', en: 'Links & Contact' },
    aboutHeading: { ja: 'プロフィール', en: 'About' },
    aboutSub: { ja: '自己紹介・経歴・スキル', en: 'Background, experience & skills' },
    careerHeading: { ja: '経歴・歩み', en: 'Timeline' },
    skillsHeading: { ja: 'スキル・関心領域', en: 'Skills & Focus' },
    projectsHeading: { ja: '制作物・プロジェクト', en: 'Projects' },
    projectsSub: {
      ja: '個人開発アプリ・ツール・実験的な取り組み',
      en: 'Selected apps, tools, and experiments',
    },
    filterAll: { ja: 'すべて', en: 'All' },
    filterWeb: { ja: 'Webアプリ', en: 'Web App' },
    filterTool: { ja: 'ツール / OSS', en: 'Tool / OSS' },
    filterExperiment: { ja: '実験', en: 'Experiment' },
    sourceCode: { ja: 'GitHub', en: 'Source' },
    liveDemo: { ja: '公開サイト', en: 'Visit' },
    writingHeading: { ja: '記事・お知らせ', en: 'Writing & Notes' },
    writingSub: {
      ja: '技術メモ、リリースノート、日々の記録',
      en: 'Technical notes, release logs, and thoughts',
    },
    readMore: { ja: '読む', en: 'Read' },
    close: { ja: '閉じる', en: 'Close' },
    linksHeading: { ja: 'リンク・SNS', en: 'Links & Connect' },
    linksSub: {
      ja: '各プラットフォームでの活動やお問い合わせ先',
      en: 'Where to find me across the web',
    },
    copyEmail: { ja: 'メールをコピー', en: 'Copy Email' },
    copied: { ja: 'コピーしました', en: 'Copied!' },
    backToTop: { ja: 'トップへ戻る', en: 'Back to top' },
    kindLabel: {
      article: { ja: '記事', en: 'Article' },
      note: { ja: 'メモ', en: 'Note' },
      update: { ja: 'お知らせ', en: 'Update' },
    },
  },

  timeline: [
    {
      period: '2025 — Present',
      role: {
        ja: '個人開発・技術発信',
        en: 'Independent Builder & Writer',
      },
      organization: {
        ja: 'Personal Projects',
        en: 'Personal Projects',
      },
      summary: {
        ja: 'TypeScript / React を中心に、日常を少し便利にする Web アプリや自動化ツールの設計・開発を行う。',
        en: 'Designing and shipping lightweight web apps and developer utilities with TypeScript and React.',
      },
    },
    {
      period: '2022 — 2025',
      role: {
        ja: 'ソフトウェア開発（サンプル経歴）',
        en: 'Software Engineering (Sample)',
      },
      organization: {
        ja: 'Your Organization / Team',
        en: 'Your Organization / Team',
      },
      summary: {
        ja: 'フロントエンドからバックエンド・インフラまで幅広く関わり、プロダクト改善と開発体験の向上に取り組む。',
        en: 'Worked across frontend, backend, and infrastructure to improve product quality and developer experience.',
      },
    },
  ] satisfies TimelineItem[],

  skills: [
    {
      category: { ja: '言語', en: 'Languages' },
      items: ['TypeScript', 'JavaScript', 'Python', 'HTML / CSS'],
    },
    {
      category: { ja: 'フレームワーク・UI', en: 'Frameworks & UI' },
      items: ['React', 'Vite', 'Next.js', 'Node.js'],
    },
    {
      category: { ja: 'ツール・インフラ', en: 'Tools & Cloud' },
      items: ['Git / GitHub', 'GitHub Actions', 'Docker', 'REST / GraphQL'],
    },
  ] satisfies SkillGroup[],

  projects: [
    {
      id: 'personal-portal',
      year: '2026',
      category: 'web',
      featured: true,
      title: {
        ja: 'akira-tokiwa.github.io',
        en: 'akira-tokiwa.github.io',
      },
      description: {
        ja: '現在ご覧いただいている個人ポータルサイト。Vite + React + TypeScript で構築し、日英切り替えと GitHub Actions による自動デプロイに対応。',
        en: 'This personal portal site. Built with Vite, React, and TypeScript featuring bilingual JA/EN switching and automated GitHub Pages deployment.',
      },
      tags: ['React', 'TypeScript', 'Vite', 'GitHub Pages'],
      repoUrl: 'https://github.com/akira-tokiwa/akira-tokiwa.github.io',
      liveUrl: 'https://akira-tokiwa.github.io/',
    },
    {
      id: 'sample-tool',
      year: '2026',
      category: 'tool',
      title: {
        ja: 'Minimal Workflow CLI（サンプル）',
        en: 'Minimal Workflow CLI (Sample)',
      },
      description: {
        ja: '日々の定型タスクやメモ整理をターミナルから素早く行うための軽量 CLI ツール。ここにご自身の制作物を差し替えてください。',
        en: 'A lightweight command-line utility for streamlining daily workflows and notes. Replace this entry with your own project.',
      },
      tags: ['TypeScript', 'Node.js', 'CLI'],
      repoUrl: 'https://github.com/akira-tokiwa',
    },
    {
      id: 'sample-experiment',
      year: '2025',
      category: 'experiment',
      title: {
        ja: 'Interactive UI Sandbox（サンプル）',
        en: 'Interactive UI Sandbox (Sample)',
      },
      description: {
        ja: 'マイクロインタラクションやタイポグラフィ、アクセシビリティを検証するための小さな実験集。',
        en: 'A collection of small prototypes exploring micro-interactions, typography, and accessible interface patterns.',
      },
      tags: ['React', 'CSS', 'Design'],
      repoUrl: 'https://github.com/akira-tokiwa',
    },
  ] satisfies ProjectItem[],

  posts: [
    {
      id: 'portal-launch',
      date: '2026-12-17',
      kind: 'update',
      title: {
        ja: 'GitHub Pages で個人ポータルサイトを公開しました',
        en: 'Launched my personal portal on GitHub Pages',
      },
      summary: {
        ja: 'プロフィール・制作物・記事・各種リンクをひとつにまとめる拠点として、Vite + React + TypeScript で個人サイトを構築しました。',
        en: 'Built a new personal home with Vite, React, and TypeScript to gather my profile, projects, writings, and social links in one place.',
      },
      readingTime: { ja: '2分で読了', en: '2 min read' },
      body: {
        ja: [
          '自分の活動や制作物、発信している外部リンクをひと目でたどれる場所として、GitHub Pages 上に個人ポータルサイトを立ち上げました。',
          'デザインは余白と読みやすさを重視したモダン・ミニマルな白基調にし、日本語と英語をワンクリックで切り替えられるようにしています。',
          '記事や制作物の追加は src/data/siteData.ts を更新して main ブランチへ push するだけで、GitHub Actions が自動的にビルド・公開まで行ってくれます。これから少しずつコンテンツを増やしていく予定です。',
        ],
        en: [
          'I set up this personal portal on GitHub Pages as a single starting point for my work, notes, and profiles across the web.',
          'The layout embraces a calm, minimal white aesthetic with comfortable typography and instant Japanese / English switching.',
          'Updating content is as simple as editing src/data/siteData.ts and pushing to main — GitHub Actions handles the build and deployment automatically.',
        ],
      },
    },
    {
      id: 'minimal-design-notes',
      date: '2026-12-10',
      kind: 'note',
      title: {
        ja: '個人サイトを長く運用するためのシンプルな設計メモ',
        en: 'Notes on keeping a personal website easy to maintain',
      },
      summary: {
        ja: '複雑な CMS を入れずに、型付きの単一データファイルと自動デプロイで更新の心理的ハードルを下げる工夫について。',
        en: 'Lowering the friction of updating a personal site with a single typed data module and zero-touch deployments.',
      },
      readingTime: { ja: '3分で読了', en: '3 min read' },
      body: {
        ja: [
          '個人サイトで一番多い挫折理由は「更新が面倒になること」だと感じています。ビルド設定や依存関係が複雑になるほど、ちょっとした文言修正すら億劫になりがちです。',
          'そこでこのポータルでは、コンテンツをすべて 1 つの TypeScript ファイル（src/data/siteData.ts）に集約し、型チェックで入力ミスを防ぎつつすぐに編集できる構成にしました。',
          '外部のブログサービス（Zenn や Note など）に書いた記事も、externalUrl を設定すればポータルからシームレスにリンクできます。',
        ],
        en: [
          'The biggest reason personal sites go stale is maintenance friction. When updating a paragraph feels like a chore, it rarely happens.',
          'Keeping all site content in one strongly typed file (src/data/siteData.ts) makes quick edits painless while catching typos at build time.',
          'External posts on platforms like Zenn or Note can also be linked directly alongside native notes using the optional externalUrl field.',
        ],
      },
    },
  ] as PostItem[],

  links: [
    {
      id: 'github',
      label: 'GitHub',
      handle: '@akira-tokiwa',
      description: {
        ja: '公開リポジトリ・コード・OSS活動',
        en: 'Repositories, code, and open-source work',
      },
      url: 'https://github.com/akira-tokiwa',
    },
    {
      id: 'x',
      label: 'X (Twitter)',
      handle: '@akira_tokiwa',
      description: {
        ja: '日々のつぶやき・開発ログ（URLを更新してください）',
        en: 'Daily updates & build logs (update URL)',
      },
      url: 'https://x.com/',
    },
    {
      id: 'zenn',
      label: 'Zenn',
      handle: 'zenn.dev',
      description: {
        ja: '技術記事・スクラップ（URLを更新してください）',
        en: 'Technical articles & scraps (update URL)',
      },
      url: 'https://zenn.dev/',
    },
    {
      id: 'note',
      label: 'note',
      handle: 'note.com',
      description: {
        ja: 'エッセイ・振り返り記事（URLを更新してください）',
        en: 'Essays & reflections (update URL)',
      },
      url: 'https://note.com/',
    },
  ] satisfies SocialLink[],
}
