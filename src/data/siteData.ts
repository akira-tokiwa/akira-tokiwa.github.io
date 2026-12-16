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

export type PublicationField = 'robotics' | 'astrophysics'

export interface PublicationItem {
  id: string
  year: string
  field: PublicationField
  role: 'first' | 'coauthor'
  venue: string
  title: BilingualText
  note?: BilingualText
  url?: string
}

export type ProjectCategory = 'robotics' | 'astrophysics' | 'web'

export interface ProjectItem {
  id: string
  year: string
  category: ProjectCategory
  title: BilingualText
  description: BilingualText
  tags: string[]
  repoUrl?: string
  liveUrl?: string
}

export type PostKind = 'blog' | 'zenn' | 'note'

export interface PostItem {
  id: string
  date: string
  kind: PostKind
  source: string
  title: BilingualText
  summary: BilingualText
  externalUrl?: string
  body: {
    ja: string[]
    en: string[]
  }
}

export interface SocialLink {
  id: 'github' | 'x' | 'zenn' | 'linkedin' | 'orcid' | 'scholar'
  label: string
  handle: string
  description: BilingualText
  url: string
}

export const siteData = {
  profile: {
    nameEn: 'Akira Tokiwa',
    nameJa: '常盤 晟',
    monogram: 'AT',
    handle: '@atokiwa-tech',
    email: 'tokiwakiraft@gmail.com',
    orcid: '0000-0002-1116-249X',
    location: {
      ja: 'Tokyo, Japan',
      en: 'Tokyo, Japan',
    },
    status: {
      ja: 'GMO AIR エンジニア · 理学博士（物理学）',
      en: 'GMO AIR Engineer · Ph.D. in Physics',
    },
    role: {
      ja: 'Robotics & Physical AI Engineer / Ph.D. in Physics',
      en: 'Robotics & Physical AI Engineer / Ph.D. in Physics',
    },
    tagline: {
      ja: 'ヒューマノイドロボット（Unitree G1）の全身制御・強化学習・VLAモデル・loco-manipulation を研究開発しています。前職（大学院）では東京大学 / Kavli IPMU にて計算宇宙物理学を専攻。',
      en: 'Researching and engineering whole-body control, reinforcement learning, Vision-Language-Action (VLA) models, and loco-manipulation for humanoid robots (Unitree G1). Ph.D. in Computational Astrophysics (UTokyo / Kavli IPMU).',
    },
    bio: {
      ja: [
        '常盤 晟（ときわ あきら）。GMOインターネットグループ株式会社 グループ研究開発部門（GMO AIR）のエンジニアとして、ヒューマノイドロボット（特に Unitree G1）の全身制御、強化学習、VLA（Vision-Language-Action）モデル、loco-manipulation の研究開発に取り組んでいます。',
        '2020年4月から2025年3月まで、東京大学大学院 理学系研究科 物理学専攻およびカブリ数物連携宇宙研究機構（Kavli IPMU / データ駆動型発見センター CD3）に在籍し、理論・計算宇宙物理学（弱重力レンズ効果や銀河系ハロー構造・固有運動解析）で理学博士を取得しました。',
        '物理学・大規模シミュレーション・データ解析で培った数理的基盤を活かし、実世界で自然に動く Physical AI の実現と技術発信を行っています。',
      ],
      en: [
        'Akira Tokiwa is a Robotics & AI Engineer at GMO Internet Group, Inc. (Group R&D / GMO AIR), focusing on whole-body control, reinforcement learning, Vision-Language-Action (VLA) models, and loco-manipulation for humanoid robots, particularly the Unitree G1.',
        'From April 2020 to March 2025, he was a graduate researcher at the Department of Physics, The University of Tokyo, and the Kavli Institute for the Physics and Mathematics of the Universe (Kavli IPMU, including the Center for Data-Driven Discovery), where he earned his Ph.D. in Physics working on computational astrophysics and weak gravitational lensing.',
        'Combining a background in theoretical physics, large-scale simulations, and data-driven modeling, he builds and writes about Physical AI systems that operate reliably in the real world.',
      ],
    },
  },

  nav: {
    about: { ja: 'プロフィール', en: 'About' },
    publications: { ja: '論文・発表', en: 'Research' },
    projects: { ja: 'リポジトリ', en: 'Projects' },
    writing: { ja: '技術記事', en: 'Writing' },
    links: { ja: 'リンク', en: 'Links' },
  },

  ui: {
    viewResearch: { ja: '論文・発表を見る', en: 'Publications & Talks' },
    contactLinks: { ja: 'リンク・アカウント', en: 'Links & Profiles' },
    aboutHeading: { ja: 'プロフィール', en: 'About' },
    aboutSub: { ja: '略歴・専門領域・スキル', en: 'Background, career & research focus' },
    careerHeading: { ja: '経歴・学歴', en: 'Career & Education' },
    skillsHeading: { ja: '専門領域・技術スタック', en: 'Domains & Stack' },
    pubHeading: { ja: '論文・学会発表', en: 'Publications & Talks' },
    pubSub: {
      ja: 'ロボティクス / Physical AI および天文学・宇宙物理学の主要業績',
      en: 'Selected papers and conference presentations in Robotics / AI & Astrophysics',
    },
    pubAll: { ja: 'すべて', en: 'All' },
    pubRobotics: { ja: 'ロボティクス / AI', en: 'Robotics / AI' },
    pubAstro: { ja: '宇宙物理学', en: 'Astrophysics' },
    firstAuthor: { ja: '筆頭著者', en: 'First Author' },
    coAuthor: { ja: '共著', en: 'Co-author' },
    projectsHeading: { ja: '公開リポジトリ・コード', en: 'Open-Source & Code' },
    projectsSub: {
      ja: 'GitHub (@atokiwa-tech) で公開している研究コード・論文ソースなど',
      en: 'Public research code, analysis pipelines, and repositories on GitHub',
    },
    filterAll: { ja: 'すべて', en: 'All' },
    filterRobotics: { ja: 'ロボティクス / AI', en: 'Robotics / AI' },
    filterAstro: { ja: '宇宙物理学', en: 'Astrophysics' },
    filterWeb: { ja: 'Web / その他', en: 'Web / Portal' },
    sourceCode: { ja: 'GitHub', en: 'Repository' },
    liveDemo: { ja: 'サイトを見る', en: 'Visit' },
    writingHeading: { ja: '技術記事・ブログ', en: 'Writing & Tech Blog' },
    writingSub: {
      ja: 'GMO AIR 公式ブログ・Zenn での発信まとめ',
      en: 'Technical articles on GMO AIR Official Blog and Zenn',
    },
    readMore: { ja: '詳細を見る', en: 'Details' },
    openExternal: { ja: '外部で読む', en: 'Open' },
    close: { ja: '閉じる', en: 'Close' },
    linksHeading: { ja: '公開アカウント・リンク', en: 'Links & Accounts' },
    linksSub: {
      ja: 'GitHub / X / Zenn / LinkedIn / ORCID / Google Scholar',
      en: 'Profiles across code, writing, and academic platforms',
    },
    copyEmail: { ja: 'メールをコピー', en: 'Copy Email' },
    copied: { ja: 'コピーしました', en: 'Copied!' },
    backToTop: { ja: 'トップへ戻る', en: 'Back to top' },
    kindLabel: {
      blog: { ja: 'GMO AIR Blog', en: 'GMO AIR Blog' },
      zenn: { ja: 'Zenn', en: 'Zenn' },
      note: { ja: 'Note', en: 'Note' },
    },
  },

  timeline: [
    {
      period: '2025 — Present',
      role: {
        ja: 'GMO AIR エンジニア（グループ研究開発部門）',
        en: 'Robotics & AI Engineer (Group R&D / GMO AIR)',
      },
      organization: {
        ja: 'GMOインターネットグループ株式会社',
        en: 'GMO Internet Group, Inc.',
      },
      summary: {
        ja: 'ヒューマノイドロボット（Unitree G1 等）の全身制御、強化学習、VLA モデル、loco-manipulation の研究開発および技術発信を担当。',
        en: 'Research & development on humanoid whole-body control (Unitree G1), reinforcement learning, VLA models, and loco-manipulation.',
      },
    },
    {
      period: '2020.04 — 2025.03',
      role: {
        ja: '大学院学生 / 理学博士（物理学）取得',
        en: 'Ph.D. in Physics (Graduate Researcher)',
      },
      organization: {
        ja: '東京大学大学院 理学系研究科 物理学専攻 / Kavli IPMU（CD3）',
        en: 'The University of Tokyo / Kavli IPMU (Center for Data-Driven Discovery)',
      },
      summary: {
        ja: '理論物理学・計算宇宙物理学を専攻。すばる望遠鏡 HSC データによる矮小楕円銀河の固有運動解析や、弱重力レンズ観測における大規模シミュレーション・超サンプル共分散（SSC）の研究に従事。',
        en: 'Conducted research in theoretical & computational astrophysics, including Subaru HSC proper motion studies and weak lensing super-sample covariance simulations.',
      },
    },
  ] satisfies TimelineItem[],

  skills: [
    {
      category: { ja: 'ロボティクス・Physical AI', en: 'Robotics & Physical AI' },
      items: [
        'Humanoid Whole-Body Control',
        'Unitree G1',
        'Reinforcement Learning',
        'VLA Models',
        'Loco-Manipulation',
        'Motion Generation (Kimodo / SMP)',
      ],
    },
    {
      category: { ja: '宇宙物理学・科学計算', en: 'Astrophysics & Scientific Computing' },
      items: [
        'Weak Gravitational Lensing',
        'Super-Sample Covariance (SSC)',
        'Subaru HSC Data Analysis',
        'Statistical Modeling',
        'Large-Scale Simulations',
      ],
    },
    {
      category: { ja: '開発言語・ツール', en: 'Languages & Tools' },
      items: ['Python', 'Jupyter', 'PyTorch', 'TypeScript', 'TeX / LaTeX', 'Git / GitHub'],
    },
  ] satisfies SkillGroup[],

  publications: [
    {
      id: 'jsai-2026',
      year: '2026',
      field: 'robotics',
      role: 'first',
      venue: 'JSAI 2026（2026年度 人工知能学会全国大会）',
      title: {
        ja: '固定カメラ・手先カメラの配置がロボットのタスク成功率に与える影響の定量的評価（「基盤モデル時代におけるPhysical AI」セッション等）',
        en: 'Quantitative Evaluation of Fixed and Wrist-Mounted Camera Placement on Robot Task Success Rate (Physical AI Session, JSAI 2026)',
      },
      note: {
        ja: '筆頭著者として発表。基盤モデル時代の Physical AI における視覚観測設計の重要性を定量検証。',
        en: 'First-author presentation investigating how camera placement impacts manipulation task success in Physical AI.',
      },
    },
    {
      id: 'rsj-2026',
      year: '2026',
      field: 'robotics',
      role: 'coauthor',
      venue: 'RSJ 2026（日本ロボット学会）関連',
      title: {
        ja: '歩容プランナの足場判定を考慮した四足歩行ロボット前方深度カメラの配置',
        en: 'Front Depth Camera Placement for Quadruped Robots Considering Foothold Evaluation in Gait Planners',
      },
      note: {
        ja: '共著者として発表。',
        en: 'Co-authored presentation on quadruped perception and foothold planning.',
      },
    },
    {
      id: 'jcap-2026',
      year: '2026',
      field: 'astrophysics',
      role: 'first',
      venue: 'JCAP (2026) / arXiv:2511.20423',
      title: {
        ja: 'Impact of simulation box size for weak lensing: replication and super-sample effects',
        en: 'Impact of simulation box size for weak lensing: replication and super-sample effects',
      },
      note: {
        ja: '弱重力レンズ解析におけるシミュレーションボックスサイズ・複製効果・超サンプル効果（SSC）の影響を検証（2025年11月公開）。',
        en: 'Examines finite simulation box-size, box replication, and super-sample covariance effects in weak lensing analyses (arXiv Nov 2025).',
      },
      url: 'https://arxiv.org/abs/2511.20423',
    },
    {
      id: 'pasj-2024',
      year: '2024',
      field: 'astrophysics',
      role: 'coauthor',
      venue: 'PASJ (2024) / Proc. IAU (2023)',
      title: {
        ja: 'The Milky Way tomography with Subaru Hyper Suprime-Cam. I. Halo substructures',
        en: 'The Milky Way tomography with Subaru Hyper Suprime-Cam. I. Halo substructures',
      },
    },
    {
      id: 'mnras-2024-wd',
      year: '2024',
      field: 'astrophysics',
      role: 'coauthor',
      venue: 'MNRAS (2024)',
      title: {
        ja: 'Exploring faint white dwarfs and the luminosity function with Subaru HSC and SDSS in Stripe 82',
        en: 'Exploring faint white dwarfs and the luminosity function with Subaru HSC and SDSS in Stripe 82',
      },
    },
    {
      id: 'mnras-2023-sextans',
      year: '2023',
      field: 'astrophysics',
      role: 'first',
      venue: 'MNRAS (2023)',
      title: {
        ja: 'Study of structural parameters and systemic proper motion of Sextans dwarf spheroidal galaxy with Subaru Hyper Suprime-Cam data',
        en: 'Study of structural parameters and systemic proper motion of Sextans dwarf spheroidal galaxy with Subaru Hyper Suprime-Cam data',
      },
      note: {
        ja: 'すばる望遠鏡 Hyper Suprime-Cam データを用いたろくぶんぎ座矮小楕円銀河の構造パラメータおよび固有運動の研究。',
        en: 'First-author study measuring structural parameters and systemic proper motion of the Sextans dSph using Subaru HSC.',
      },
    },
  ] as PublicationItem[],

  projects: [
    {
      id: 'lensing-ssc',
      year: '2025',
      category: 'astrophysics',
      title: {
        ja: 'LensingSSC / LensingSSC_analysis',
        en: 'LensingSSC / LensingSSC_analysis',
      },
      description: {
        ja: '弱重力レンズシミュレーションにおけるボックスサイズ・複製・超サンプル共分散（SSC）の影響を解析する研究用コードおよびノートブック群（JCAP 2026 / arXiv:2511.20423 関連）。',
        en: 'Research code and Jupyter notebooks analyzing simulation box-size, replication, and super-sample covariance effects for weak lensing (JCAP 2026).',
      },
      tags: ['Jupyter Notebook', 'Python', 'Weak Lensing', 'Cosmology'],
      repoUrl: 'https://github.com/atokiwa-tech/LensingSSC',
    },
    {
      id: 'hsc-sextans-pm',
      year: '2023',
      category: 'astrophysics',
      title: {
        ja: 'HSCSextansPMMeasurement',
        en: 'HSCSextansPMMeasurement',
      },
      description: {
        ja: 'すばる望遠鏡 HSC データを用いてろくぶんぎ座矮小楕円銀河の構造パラメータおよび系統的固有運動を推定する Python 解析パイプライン（MNRAS 2023 関連）。',
        en: 'Python pipeline for measuring structural parameters and systemic proper motion of the Sextans dwarf spheroidal galaxy with Subaru HSC data.',
      },
      tags: ['Python', 'Subaru HSC', 'Astrometry'],
      repoUrl: 'https://github.com/atokiwa-tech/HSCSextansPMMeasurement',
    },
    {
      id: 'phd-thesis',
      year: '2025',
      category: 'astrophysics',
      title: {
        ja: 'PhDThesis',
        en: 'PhDThesis',
      },
      description: {
        ja: '東京大学大学院 理学系研究科 物理学専攻 / Kavli IPMU における博士論文（理学博士）の LaTeX ソースリポジトリ。',
        en: 'LaTeX source repository for my Ph.D. dissertation in Physics at The University of Tokyo / Kavli IPMU.',
      },
      tags: ['TeX', 'LaTeX', 'Ph.D. Dissertation'],
      repoUrl: 'https://github.com/atokiwa-tech/PhDThesis',
    },
    {
      id: 'personal-portal',
      year: '2026',
      category: 'web',
      title: {
        ja: 'Personal Portal (GitHub Pages)',
        en: 'Personal Portal (GitHub Pages)',
      },
      description: {
        ja: '現在ご覧いただいている個人ポータルサイト。Vite + React + TypeScript で構築し、日英切り替えと GitHub Actions 自動デプロイに対応。',
        en: 'This bilingual personal portal site built with Vite, React, and TypeScript with automated GitHub Pages deployment.',
      },
      tags: ['React', 'TypeScript', 'Vite', 'GitHub Pages'],
      repoUrl: 'https://github.com/atokiwa-tech',
    },
  ] as ProjectItem[],

  posts: [
    {
      id: 'gmo-air-kimodo',
      date: '2026-12',
      kind: 'blog',
      source: 'GMO AIR 公式ブログ',
      title: {
        ja: '文章からロボットの動きを作るAI『Kimodo』。きれいに仕上げる',
        en: 'Generating Clean Robot Motions from Text with "Kimodo"',
      },
      summary: {
        ja: 'テキストからロボット動作を生成する AI「Kimodo」について、入門から自然なモーションに仕上げるための実践テクニックまでを解説（元記事「Kimodo入門」「Kimodoで綺麗なモーションを作ろう」の筆者）。',
        en: 'Technical deep-dive on generating and refining natural robot motions from text prompts using Kimodo (author of the original Kimodo intro and motion refinement posts).',
      },
      body: {
        ja: [
          'GMO AIR 公式ブログにて、テキスト指示からロボットの動きを生成する AI「Kimodo」の活用と、より自然できれいなモーションに仕上げるための知見を紹介しています。',
          '元記事である「Kimodo入門」「Kimodoで綺麗なモーションを作ろう」をもとに、ヒューマノイドロボット制御の実践観点からポイントをまとめています。',
        ],
        en: [
          'Published on the GMO AIR Official Blog, covering how to generate robot motions from text using Kimodo and practical techniques to refine them into clean, physically plausible movements.',
          'Based on my original articles "Kimodo入門" and "Kimodoで綺麗なモーションを作ろう".',
        ],
      },
    },
    {
      id: 'gmo-air-smp-g1',
      date: '2026-07',
      kind: 'blog',
      source: 'GMO AIR 公式ブログ',
      title: {
        ja: 'SMPでUnitree G1に自然な動きを学習させる',
        en: 'Training Natural Motions on Unitree G1 with SMP',
      },
      summary: {
        ja: 'ヒューマノイドロボット Unitree G1 に対し、SMP を用いた強化学習によって自然な全身動作を獲得させる取り組みについて解説。',
        en: 'Exploring reinforcement learning with SMP to teach natural whole-body motions to the Unitree G1 humanoid robot.',
      },
      body: {
        ja: [
          'GMO AIR 公式ブログにて、ヒューマノイドロボット Unitree G1 の全身制御において、SMP（Symmetric Motion Prior 等）を活用し自然な動きを強化学習で獲得するアプローチを解説しています。',
          'シミュレーション上での学習設計から実機を見据えた動作の自然さの検証までを紹介しています。',
        ],
        en: [
          'Published on the GMO AIR Official Blog, detailing our approach to training natural whole-body movements for the Unitree G1 humanoid robot using SMP-based reinforcement learning.',
        ],
      },
    },
    {
      id: 'zenn-profile',
      date: '2026',
      kind: 'zenn',
      source: 'Zenn (zenn.dev/atokiwa)',
      title: {
        ja: 'Zenn 技術記事一覧（ヒューマノイドロボット・Physical AI・強化学習）',
        en: 'Technical Articles on Zenn (Humanoid Robotics, Physical AI & RL)',
      },
      summary: {
        ja: '個人アカウント「a.tokiwa | 常盤晟」にて、ヒューマノイドロボットや Physical AI 関連の技術メモ・検証記事を公開しています。',
        en: 'Personal technical notes and hands-on articles on humanoid robotics and Physical AI published under a.tokiwa on Zenn.',
      },
      externalUrl: 'https://zenn.dev/atokiwa',
      body: {
        ja: [],
        en: [],
      },
    },
  ] as PostItem[],

  links: [
    {
      id: 'github',
      label: 'GitHub',
      handle: '@atokiwa-tech',
      description: {
        ja: '研究コード・解析パイプライン・博士論文ソース等',
        en: 'Research repositories, pipelines, and thesis source',
      },
      url: 'https://github.com/atokiwa-tech',
    },
    {
      id: 'zenn',
      label: 'Zenn',
      handle: 'zenn.dev/atokiwa',
      description: {
        ja: 'ヒューマノイドロボット・Physical AI 技術記事',
        en: 'Technical articles on humanoid robotics & Physical AI',
      },
      url: 'https://zenn.dev/atokiwa',
    },
    {
      id: 'x',
      label: 'X (Twitter)',
      handle: '@atokiwa_tech',
      description: {
        ja: 'ロボティクス・AI・研究に関する発信',
        en: 'Updates on robotics, Physical AI, and research',
      },
      url: 'https://x.com/atokiwa_tech',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      handle: 'in/akira-tokiwa',
      description: {
        ja: '経歴・プロフェッショナルプロフィール',
        en: 'Career history and professional profile',
      },
      url: 'https://www.linkedin.com/in/akira-tokiwa',
    },
    {
      id: 'orcid',
      label: 'ORCID',
      handle: '0000-0002-1116-249X',
      description: {
        ja: '研究者識別子・論文業績レコード',
        en: 'Persistent researcher identifier & publication record',
      },
      url: 'https://orcid.org/0000-0002-1116-249X',
    },
    {
      id: 'scholar',
      label: 'Google Scholar',
      handle: 'Akira Tokiwa (Kavli IPMU)',
      description: {
        ja: '査読付き論文・引用情報一覧',
        en: 'Peer-reviewed publications and citation metrics',
      },
      url: 'https://scholar.google.com/scholar?q=%22Akira+Tokiwa%22',
    },
  ] satisfies SocialLink[],
}
