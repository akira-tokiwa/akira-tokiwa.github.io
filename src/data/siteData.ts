export type Lang = 'ja' | 'en'

export interface T {
  ja: string
  en: string
}

export interface Stat {
  value: string
  suffix?: string
  label: T
}

export interface Strength {
  icon: 'bot' | 'atom' | 'mic'
  title: T
  body: T
  points: T[]
}

export interface TimelineItem {
  period: string
  role: T
  organization: T
  summary: T
  tags: string[]
  current?: boolean
}

export interface SkillGroup {
  category: T
  items: string[]
}

export type Field = 'robotics' | 'astrophysics'

export interface Publication {
  id: string
  year: string
  field: Field
  kind: 'journal' | 'conference'
  role: 'first' | 'coauthor'
  venue: string
  title: T
  note?: T
  url?: string
}

export interface Repo {
  id: string
  name: string
  language: string
  field: Field | 'web'
  description: T
  url: string
}

export interface Post {
  id: string
  date: string
  source: string
  title: T
  summary: T
  url?: string
}

export interface SocialLink {
  id: 'github' | 'x' | 'zenn' | 'linkedin' | 'orcid' | 'scholar'
  label: string
  handle: string
  url: string
}

export const siteData = {
  profile: {
    nameJa: '常盤 晟',
    nameKana: 'ときわ あきら',
    nameEn: 'Akira Tokiwa',
    initials: 'AT',
    email: 'tokiwakiraft@gmail.com',
    orcid: '0000-0002-1116-249X',
    location: { ja: '東京', en: 'Tokyo, Japan' },
    title: { ja: 'Physical AI / ロボティクス エンジニア', en: 'Physical AI & Robotics Engineer' },
    affiliation: {
      ja: 'GMOインターネットグループ · GMO AIR',
      en: 'GMO Internet Group · GMO AIR',
    },
    degree: {
      ja: '理学博士（物理学）· 東京大学 / Kavli IPMU',
      en: 'Ph.D. in Physics · UTokyo / Kavli IPMU',
    },
    focus: {
      ja: 'ヒューマノイド全身制御 · 強化学習 · VLA',
      en: 'Humanoid WBC · RL · VLA',
    },
    eyebrow: { ja: 'Physical AI × Astrophysics', en: 'Physical AI × Astrophysics' },
    headline: {
      pre: {
        ja: '宇宙をシミュレーションしてきた物理学者が、',
        en: 'A physicist who simulated the Universe, ',
      },
      accent: {
        ja: 'いま、ヒューマノイドに「動き」を教えている。',
        en: 'now teaching humanoids how to move.',
      },
    },
    lead: {
      ja: 'GMO AIR にて Unitree G1 を中心としたヒューマノイドロボットの全身制御・強化学習・VLA モデル・loco-manipulation を研究開発。東京大学 / Kavli IPMU で培った大規模シミュレーションと統計的データ解析の力を、実世界で動く Physical AI へ。',
      en: 'At GMO AIR, I research and build whole-body control, reinforcement learning, VLA models, and loco-manipulation for humanoid robots such as the Unitree G1 — bringing the large-scale simulation and statistical rigor I developed at UTokyo / Kavli IPMU into Physical AI that works in the real world.',
    },
  },

  stats: [
    { value: '4', label: { ja: '査読付き国際論文', en: 'Peer-reviewed papers' } },
    { value: '2', label: { ja: '学会発表（2026年）', en: 'Conference talks (2026)' } },
    { value: '5', suffix: 'yrs', label: { ja: 'Kavli IPMU での研究歴', en: 'Research at Kavli IPMU' } },
    { value: 'Ph.D.', label: { ja: '理学博士（物理学）', en: 'Doctorate in Physics' } },
  ] as Stat[],

  story: {
    title: { ja: '宇宙から、ロボットへ。', en: 'From the cosmos to robots.' },
    paragraphs: {
      ja: [
        '博士課程では東京大学大学院 理学系研究科 物理学専攻およびカブリ数物連携宇宙研究機構（Kavli IPMU）に在籍し、データ駆動型発見センター（CD3）にも所属。すばる望遠鏡 Hyper Suprime-Cam の大規模観測データ解析や、弱重力レンズ効果の宇宙論シミュレーションに取り組みました。',
        '現在は GMO インターネットグループのグループ研究開発部門（GMO AIR）で、ヒューマノイドロボットに自然で頑健な動きを獲得させる研究開発に従事。シミュレーションの「物理的な正しさ」を問い続けてきた経験は、sim-to-real や観測（カメラ）設計の定量評価といったロボティクスの本質的な課題にそのまま活きています。',
      ],
      en: [
        'During my Ph.D. at the Department of Physics, The University of Tokyo and the Kavli Institute for the Physics and Mathematics of the Universe (Kavli IPMU) — including its Center for Data-Driven Discovery — I analyzed large-scale Subaru Hyper Suprime-Cam survey data and ran cosmological simulations for weak gravitational lensing.',
        'Today, at GMO Internet Group’s R&D division (GMO AIR), I work on giving humanoid robots natural, robust motion. Years spent questioning whether a simulation is physically right translate directly into core robotics problems — sim-to-real transfer and quantitative design of robot perception.',
      ],
    },
    from: {
      label: { ja: 'Astrophysics', en: 'Astrophysics' },
      items: {
        ja: ['宇宙論シミュレーション', '大規模観測データ解析', '統計的推論・誤差評価'],
        en: ['Cosmological simulation', 'Large survey data analysis', 'Statistical inference'],
      },
    },
    to: {
      label: { ja: 'Physical AI', en: 'Physical AI' },
      items: {
        ja: ['強化学習・全身制御', 'VLA / 基盤モデル', 'センサ配置の定量評価'],
        en: ['RL & whole-body control', 'VLA / foundation models', 'Quantitative sensor design'],
      },
    },
  },

  strengths: [
    {
      icon: 'bot',
      title: { ja: 'ヒューマノイドの全身制御', en: 'Humanoid whole-body control' },
      body: {
        ja: 'Unitree G1 を対象に、強化学習・モーション生成・VLA を組み合わせ「自然に、壊れずに動く」ロボットを実装。',
        en: 'Combining RL, motion generation, and VLA models on the Unitree G1 to build robots that move naturally and robustly.',
      },
      points: [
        { ja: '強化学習による動作獲得', en: 'RL-based skill acquisition' },
        { ja: 'loco-manipulation', en: 'Loco-manipulation' },
        { ja: 'テキストからのモーション生成', en: 'Text-to-motion generation' },
      ],
    },
    {
      icon: 'atom',
      title: { ja: '物理学者の定量的な厳密さ', en: 'A physicist’s quantitative rigor' },
      body: {
        ja: 'シミュレーションの系統誤差や有限サイズ効果まで突き詰めてきた経験を、評価設計と再現性のある実験に。',
        en: 'Experience chasing systematics and finite-size effects in simulations, applied to evaluation design and reproducible experiments.',
      },
      points: [
        { ja: '大規模シミュレーション', en: 'Large-scale simulation' },
        { ja: '統計的データ解析', en: 'Statistical data analysis' },
        { ja: '査読論文 4 本（筆頭 2 本）', en: '4 peer-reviewed papers (2 first-author)' },
      ],
    },
    {
      icon: 'mic',
      title: { ja: '研究を「伝わる形」にする力', en: 'Turning research into clear stories' },
      body: {
        ja: '学会発表から企業公式ブログ・Zenn まで、専門的な知見を実務者に届く言葉で継続的に発信。',
        en: 'From academic talks to corporate engineering blogs and Zenn, I consistently translate deep expertise for practitioners.',
      },
      points: [
        { ja: 'JSAI2026 筆頭発表', en: 'First-author talk at JSAI 2026' },
        { ja: 'GMO AIR 公式ブログ執筆', en: 'GMO AIR official blog author' },
        { ja: '日英バイリンガル', en: 'Bilingual JA / EN' },
      ],
    },
  ] as Strength[],

  timeline: [
    {
      period: '2025 — Present',
      current: true,
      role: { ja: 'エンジニア（Physical AI / ロボティクス）', en: 'Engineer, Physical AI & Robotics' },
      organization: {
        ja: 'GMOインターネットグループ株式会社 グループ研究開発部門（GMO AIR）',
        en: 'GMO Internet Group, Inc. — Group R&D (GMO AIR)',
      },
      summary: {
        ja: 'ヒューマノイドロボット（Unitree G1）の全身制御、強化学習、VLA モデル、loco-manipulation の研究開発。ロボットのタスク成功率に対するカメラ配置の定量評価を JSAI2026 にて筆頭発表。技術ブログでの社外発信も担当。',
        en: 'R&D on whole-body control, reinforcement learning, VLA models, and loco-manipulation for the Unitree G1 humanoid. First-author talk at JSAI 2026 on how camera placement affects task success. Regular author on the official engineering blog.',
      },
      tags: ['Unitree G1', 'RL', 'VLA', 'Loco-manipulation'],
    },
    {
      period: '2020.04 — 2025.03',
      role: { ja: '博士課程 · 理学博士（物理学）', en: 'Ph.D. Candidate → Ph.D. in Physics' },
      organization: {
        ja: '東京大学大学院 理学系研究科 物理学専攻 / Kavli IPMU（データ駆動型発見センター）',
        en: 'The University of Tokyo, Dept. of Physics / Kavli IPMU (Center for Data-Driven Discovery)',
      },
      summary: {
        ja: '理論・計算宇宙物理学を専攻。すばる望遠鏡 HSC データによる矮小楕円銀河の構造・固有運動の測定（MNRAS 筆頭）、弱重力レンズにおけるシミュレーションボックスサイズと超サンプル効果の研究（JCAP 筆頭）など。',
        en: 'Theoretical and computational astrophysics: structure and proper-motion measurement of a dwarf spheroidal galaxy with Subaru HSC (MNRAS, first author) and box-size / super-sample effects in weak-lensing simulations (JCAP, first author).',
      },
      tags: ['Weak Lensing', 'Subaru HSC', 'Simulation', 'Statistics'],
    },
  ] as TimelineItem[],

  skills: [
    {
      category: { ja: 'Robotics / Physical AI', en: 'Robotics / Physical AI' },
      items: [
        'Humanoid Whole-Body Control',
        'Reinforcement Learning',
        'Vision-Language-Action (VLA)',
        'Loco-Manipulation',
        'Text-to-Motion (Kimodo)',
        'Motion Learning (SMP)',
        'Robot Perception Design',
        'Unitree G1',
      ],
    },
    {
      category: { ja: 'Science / Data', en: 'Science / Data' },
      items: [
        'Cosmological Simulation',
        'Weak Gravitational Lensing',
        'Super-Sample Covariance',
        'Astrometry / Proper Motion',
        'Large Survey Data (Subaru HSC)',
        'Statistical Inference',
      ],
    },
    {
      category: { ja: 'Engineering', en: 'Engineering' },
      items: ['Python', 'Jupyter', 'Scientific Computing', 'LaTeX', 'Git / GitHub'],
    },
  ] as SkillGroup[],

  publications: [
    {
      id: 'jsai-2026',
      year: '2026',
      field: 'robotics',
      kind: 'conference',
      role: 'first',
      venue: 'JSAI 2026 · 人工知能学会全国大会',
      title: {
        ja: '固定カメラ・手先カメラの配置がロボットのタスク成功率に与える影響の定量評価',
        en: 'Quantitative evaluation of fixed and wrist-camera placement on robot task success rate',
      },
      note: {
        ja: '「基盤モデル時代における Physical AI」セッション等にて発表。',
        en: 'Presented in the “Physical AI in the Era of Foundation Models” session.',
      },
    },
    {
      id: 'rsj-2026',
      year: '2026',
      field: 'robotics',
      kind: 'conference',
      role: 'coauthor',
      venue: 'RSJ 2026 · 日本ロボット学会',
      title: {
        ja: '歩容プランナの足場判定を考慮した四足歩行ロボット前方深度カメラの配置',
        en: 'Front depth-camera placement for quadruped robots considering foothold evaluation in gait planners',
      },
    },
    {
      id: 'jcap-2026',
      year: '2026',
      field: 'astrophysics',
      kind: 'journal',
      role: 'first',
      venue: 'JCAP · arXiv:2511.20423',
      title: {
        ja: 'Impact of simulation box size for weak lensing: replication and super-sample effects',
        en: 'Impact of simulation box size for weak lensing: replication and super-sample effects',
      },
      url: 'https://arxiv.org/abs/2511.20423',
    },
    {
      id: 'pasj-2024',
      year: '2024',
      field: 'astrophysics',
      kind: 'journal',
      role: 'coauthor',
      venue: 'PASJ 2024 · Proc. IAU 2023',
      title: {
        ja: 'The Milky Way tomography with Subaru Hyper Suprime-Cam. I. Halo substructures',
        en: 'The Milky Way tomography with Subaru Hyper Suprime-Cam. I. Halo substructures',
      },
    },
    {
      id: 'mnras-2024',
      year: '2024',
      field: 'astrophysics',
      kind: 'journal',
      role: 'coauthor',
      venue: 'MNRAS 2024',
      title: {
        ja: 'Exploring faint white dwarfs and the luminosity function with Subaru HSC and SDSS in Stripe 82',
        en: 'Exploring faint white dwarfs and the luminosity function with Subaru HSC and SDSS in Stripe 82',
      },
    },
    {
      id: 'mnras-2023',
      year: '2023',
      field: 'astrophysics',
      kind: 'journal',
      role: 'first',
      venue: 'MNRAS 2023',
      title: {
        ja: 'Study of structural parameters and systemic proper motion of Sextans dwarf spheroidal galaxy with Subaru Hyper Suprime-Cam data',
        en: 'Study of structural parameters and systemic proper motion of Sextans dwarf spheroidal galaxy with Subaru Hyper Suprime-Cam data',
      },
    },
  ] as Publication[],

  repos: [
    {
      id: 'lensingssc',
      name: 'LensingSSC',
      language: 'Jupyter Notebook',
      field: 'astrophysics',
      description: {
        ja: '弱重力レンズシミュレーションにおけるボックスサイズ・複製・超サンプル効果の検証コード（JCAP 論文）。',
        en: 'Code for studying box-size, replication, and super-sample effects in weak-lensing simulations (JCAP paper).',
      },
      url: 'https://github.com/atokiwa-tech/LensingSSC',
    },
    {
      id: 'lensingssc-analysis',
      name: 'LensingSSC_analysis',
      language: 'Jupyter Notebook',
      field: 'astrophysics',
      description: {
        ja: 'LensingSSC の解析ノートブック群。統計量の計算と図版の再現。',
        en: 'Analysis notebooks for LensingSSC — statistics and figure reproduction.',
      },
      url: 'https://github.com/atokiwa-tech/LensingSSC_analysis',
    },
    {
      id: 'hsc-sextans',
      name: 'HSCSextansPMMeasurement',
      language: 'Python',
      field: 'astrophysics',
      description: {
        ja: 'すばる HSC データによるろくぶんぎ座矮小楕円銀河の構造パラメータ・固有運動測定（MNRAS 論文）。',
        en: 'Structural parameters and proper motion of the Sextans dSph from Subaru HSC data (MNRAS paper).',
      },
      url: 'https://github.com/atokiwa-tech/HSCSextansPMMeasurement',
    },
    {
      id: 'phd-thesis',
      name: 'PhDThesis',
      language: 'TeX',
      field: 'astrophysics',
      description: {
        ja: '東京大学 / Kavli IPMU での博士論文の LaTeX ソース。',
        en: 'LaTeX source of my Ph.D. dissertation at UTokyo / Kavli IPMU.',
      },
      url: 'https://github.com/atokiwa-tech/PhDThesis',
    },
  ] as Repo[],

  posts: [
    {
      id: 'kimodo',
      date: '2026.12',
      source: 'GMO AIR Blog',
      title: {
        ja: '文章からロボットの動きを作るAI『Kimodo』。きれいに仕上げる',
        en: 'Kimodo: generating clean robot motion from text',
      },
      summary: {
        ja: 'テキストからロボットのモーションを生成する Kimodo の入門と、実機で使える綺麗な動きに仕上げるための実践知見。',
        en: 'An introduction to Kimodo text-to-motion and practical techniques for refining motions for real robots.',
      },
    },
    {
      id: 'smp-g1',
      date: '2026.07',
      source: 'GMO AIR Blog',
      title: {
        ja: 'SMPでUnitree G1に自然な動きを学習させる',
        en: 'Teaching natural motion to Unitree G1 with SMP',
      },
      summary: {
        ja: 'SMP を用いてヒューマノイド Unitree G1 に自然な全身動作を学習させる取り組みを解説。',
        en: 'How we used SMP to train natural whole-body motion on the Unitree G1 humanoid.',
      },
    },
    {
      id: 'zenn',
      date: 'Ongoing',
      source: 'Zenn',
      title: {
        ja: 'ヒューマノイド・Physical AI の技術記事',
        en: 'Articles on humanoids & Physical AI',
      },
      summary: {
        ja: '個人アカウント「a.tokiwa | 常盤晟」での技術記事・検証メモ。',
        en: 'Hands-on technical articles and notes on my personal Zenn account.',
      },
      url: 'https://zenn.dev/atokiwa',
    },
  ] as Post[],

  links: [
    { id: 'github', label: 'GitHub', handle: 'atokiwa-tech', url: 'https://github.com/atokiwa-tech' },
    { id: 'linkedin', label: 'LinkedIn', handle: 'in/akira-tokiwa', url: 'https://www.linkedin.com/in/akira-tokiwa' },
    { id: 'x', label: 'X', handle: '@atokiwa_tech', url: 'https://x.com/atokiwa_tech' },
    { id: 'zenn', label: 'Zenn', handle: 'zenn.dev/atokiwa', url: 'https://zenn.dev/atokiwa' },
    { id: 'orcid', label: 'ORCID', handle: '0000-0002-1116-249X', url: 'https://orcid.org/0000-0002-1116-249X' },
    {
      id: 'scholar',
      label: 'Google Scholar',
      handle: 'Akira Tokiwa',
      url: 'https://scholar.google.com/scholar?q=%22Akira+Tokiwa%22',
    },
  ] as SocialLink[],

  ui: {
    nav: {
      about: { ja: 'About', en: 'About' },
      experience: { ja: '経歴', en: 'Experience' },
      research: { ja: '研究業績', en: 'Research' },
      writing: { ja: '発信', en: 'Writing' },
      contact: { ja: 'Contact', en: 'Contact' },
    },
    ctaContact: { ja: 'お問い合わせ', en: 'Get in touch' },
    ctaResearch: { ja: '研究業績を見る', en: 'View research' },
    ctaPrint: { ja: 'CV を印刷 / PDF', en: 'Print CV / PDF' },
    cardCurrent: { ja: '現職', en: 'Current' },
    cardFocus: { ja: '専門', en: 'Focus' },
    cardDegree: { ja: '学位', en: 'Degree' },
    cardBase: { ja: '拠点', en: 'Based in' },
    aboutEyebrow: { ja: 'About', en: 'About' },
    strengthsEyebrow: { ja: 'Strengths', en: 'Strengths' },
    strengthsTitle: { ja: '提供できる価値', en: 'What I bring' },
    expEyebrow: { ja: 'Experience', en: 'Experience' },
    expTitle: { ja: '経歴', en: 'Career & Education' },
    skillsTitle: { ja: 'スキルセット', en: 'Skill set' },
    researchEyebrow: { ja: 'Research', en: 'Research' },
    researchTitle: { ja: '論文・学会発表', en: 'Publications & Talks' },
    filterAll: { ja: 'すべて', en: 'All' },
    filterRobotics: { ja: 'Robotics / AI', en: 'Robotics / AI' },
    filterAstro: { ja: 'Astrophysics', en: 'Astrophysics' },
    firstAuthor: { ja: '筆頭', en: 'First author' },
    coAuthor: { ja: '共著', en: 'Co-author' },
    journal: { ja: '論文', en: 'Journal' },
    conference: { ja: '学会発表', en: 'Talk' },
    reposTitle: { ja: 'オープンソース', en: 'Open source' },
    writingEyebrow: { ja: 'Writing', en: 'Writing' },
    writingTitle: { ja: '技術発信', en: 'Technical writing' },
    contactEyebrow: { ja: 'Contact', en: 'Contact' },
    contactTitle: {
      ja: 'Physical AI の次の一歩を、一緒に。',
      en: 'Let’s build what’s next in Physical AI.',
    },
    contactBody: {
      ja: 'ロボティクス・AI の研究開発、共同研究、登壇・執筆のご相談など、お気軽にご連絡ください。',
      en: 'Open to conversations about robotics & AI R&D, research collaborations, talks, and writing.',
    },
    copyEmail: { ja: 'コピー', en: 'Copy' },
    copied: { ja: 'コピーしました', en: 'Copied' },
    sendEmail: { ja: 'メールを送る', en: 'Send email' },
    backToTop: { ja: 'トップへ', en: 'Top' },
  },
}
