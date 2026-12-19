export type Lang = 'ja' | 'en'

export interface T {
  ja: string
  en: string
}

export type Field = 'robotics' | 'astrophysics'

export interface TimelineItem {
  start: string
  end?: string
  role: T
  organization: T
  summary: T
}

export interface Publication {
  id: string
  year: number
  field: Field
  kind: 'journal' | 'talk'
  firstAuthor: boolean
  title: T
  venue: T
  note?: T
  url?: string
}

export interface Repo {
  name: string
  language: string
  description: T
  url: string
}

export interface Post {
  id: string
  /** ISO year-month, formatted with Intl at render time */
  month?: string
  source: string
  title: T
  summary: T
  url?: string
}

export interface SocialLink {
  id: 'github' | 'linkedin' | 'x' | 'zenn' | 'orcid' | 'scholar'
  label: string
  handle: string
  url: string
}

export const SITE_URL = 'https://akira-tokiwa.github.io/'

export const profile = {
  nameJa: '常盤 晟',
  nameEn: 'Akira Tokiwa',
  email: 'tokiwakiraft@gmail.com',
  positioning: {
    ja: '物理学の博士号を持つロボティクスエンジニア。GMO\u00A0AIR で、ヒューマノイドロボットに動きを教えています。',
    en: 'Robotics engineer with a Ph.D. in physics. At GMO\u00A0AIR, I teach humanoid robots how to move.',
  },
  facts: [
    {
      term: { ja: '所属', en: 'Now' },
      value: {
        ja: 'GMOインターネットグループ グループ研究開発本部 AI研究開発室 / GMO\u00A0AIR',
        en: 'GMO Internet Group, Group R&D Division, AI R&D Office / GMO\u00A0AIR',
      },
    },
    {
      term: { ja: '研究', en: 'Focus' },
      value: {
        ja: 'ヒューマノイド全身制御（Unitree\u00A0G1）、強化学習、VLA、loco-manipulation',
        en: 'Humanoid whole-body control (Unitree\u00A0G1), RL, VLA models, loco-manipulation',
      },
    },
    {
      term: { ja: '学位', en: 'Degree' },
      value: {
        ja: '理学博士（物理学）東京大学 / Kavli\u00A0IPMU',
        en: 'Ph.D. in Physics, The University of Tokyo / Kavli\u00A0IPMU',
      },
    },
    {
      term: { ja: '拠点', en: 'Based in' },
      value: { ja: '東京', en: 'Tokyo' },
    },
  ],
} as const

export const about = {
  paragraphs: {
    ja: [
      '2020年から2025年まで、東京大学大学院 理学系研究科 物理学専攻とカブリ数物連携宇宙研究機構（Kavli\u00A0IPMU）で計算宇宙物理学を研究しました。データ駆動型発見センターにも所属し、すばる望遠鏡 Hyper Suprime-Cam の観測データから矮小銀河の固有運動を測ったり、弱重力レンズの宇宙論シミュレーションで有限ボックスの影響を調べたりしてきました。',
      '現在は GMO インターネットグループのグループ研究開発本部 AI研究開発室（GMO\u00A0AIR）で、Unitree\u00A0G1 などのヒューマノイドロボットに自然で頑健な動きを学習させています。シミュレーションが現実をどこまで正しく表すかを問い続けてきた経験は、sim-to-real やセンサ配置の定量評価にそのまま活きています。',
    ],
    en: [
      'From 2020 to 2025 I studied computational astrophysics at the Department of Physics, The University of Tokyo, and the Kavli Institute for the Physics and Mathematics of the Universe (Kavli\u00A0IPMU), including its Center for Data-Driven Discovery. I measured the proper motion of a dwarf galaxy from Subaru Hyper Suprime-Cam data and studied finite-box effects in weak-lensing simulations.',
      'Now at GMO\u00A0AIR (AI R&D Office, Group R&D Division, GMO Internet Group), I train humanoid robots such as the Unitree\u00A0G1 to move naturally and robustly. Years of asking how faithfully a simulation represents reality carry straight over to sim-to-real transfer and to quantitative sensor-placement studies.',
    ],
  },
  skills: [
    {
      area: { ja: 'ロボティクス', en: 'Robotics' },
      items: {
        ja: 'ヒューマノイド全身制御（Unitree\u00A0G1）、強化学習・全身動作追従（BlinkMimic / MacMimic）、Score-Matching Motion Priors（SMP）、テキストからのモーション生成（NVIDIA Kimodo）、Vision-Language-Action（SmolVLA）、loco-manipulation、カメラ配置の定量評価',
        en: 'Humanoid whole-body control (Unitree\u00A0G1), reinforcement learning & motion tracking (BlinkMimic / MacMimic), Score-Matching Motion Priors (SMP), text-to-motion diffusion (NVIDIA Kimodo), Vision-Language-Action (SmolVLA), loco-manipulation, quantitative camera-placement evaluation',
      },
    },
    {
      area: { ja: '科学計算', en: 'Science' },
      items: {
        ja: '宇宙論シミュレーション、弱重力レンズ、超サンプル共分散（SSC）、アストロメトリ、大規模観測データ解析（すばる HSC）、統計的推論',
        en: 'Cosmological simulation, weak gravitational lensing, super-sample covariance (SSC), astrometry, large survey data analysis (Subaru HSC), statistical inference',
      },
    },
    {
      area: { ja: '技術・基盤', en: 'Stack' },
      items: {
        ja: 'Python、PyTorch、MuJoCo（C / Python / WASM）、Isaac\u00A0Lab / Isaac\u00A0Sim、Three.js / WebAssembly、TypeScript、uv、Jupyter、LaTeX、Git / GitHub',
        en: 'Python, PyTorch, MuJoCo (C / Python / WASM), Isaac\u00A0Lab / Isaac\u00A0Sim, Three.js / WebAssembly, TypeScript, uv, Jupyter, LaTeX, Git / GitHub',
      },
    },
  ],
}

export const timeline: TimelineItem[] = [
  {
    start: '2025',
    role: { ja: 'エンジニア', en: 'Engineer' },
    organization: {
      ja: 'GMOインターネットグループ株式会社 グループ研究開発本部 AI研究開発室 / GMO\u00A0AIR',
      en: 'GMO Internet Group, Inc. — Group R&D Division, AI R&D Office / GMO\u00A0AIR',
    },
    summary: {
      ja: 'Unitree\u00A0G1 を中心としたヒューマノイドの全身制御、強化学習（SMP・全身動作追従）、テキスト→モーション生成（Kimodo）、VLA モデル（SmolVLA）、loco-manipulation の研究開発。VLA におけるカメラ配置の定量評価を JSAI\u00A02026 で筆頭発表。',
      en: 'R&D on whole-body control, reinforcement learning (SMP, motion tracking), text-to-motion generation (Kimodo), VLA models (SmolVLA), and loco-manipulation for humanoids centred on the Unitree\u00A0G1. First-author talk at JSAI\u00A02026 on camera placement for VLA models.',
    },
  },
  {
    start: '2020',
    end: '2025',
    role: { ja: '博士課程、理学博士（物理学）', en: 'Ph.D. in Physics' },
    organization: {
      ja: '東京大学大学院 理学系研究科 物理学専攻 / Kavli\u00A0IPMU（データ駆動型発見センター）',
      en: 'The University of Tokyo, Department of Physics / Kavli\u00A0IPMU (Center for Data-Driven Discovery)',
    },
    summary: {
      ja: '理論・計算宇宙物理学。すばる HSC データによるろくぶんぎ座矮小楕円銀河の構造と固有運動の測定（MNRAS 筆頭）、弱重力レンズにおけるシミュレーションボックスサイズと超サンプル効果の研究（JCAP 筆頭）。',
      en: 'Theoretical and computational astrophysics: structure and proper motion of the Sextans dwarf spheroidal galaxy from Subaru HSC data (MNRAS, first author), and box-size and super-sample effects in weak-lensing simulations (JCAP, first author).',
    },
  },
]

export const publications: Publication[] = [
  {
    id: 'jsai-2026',
    year: 2026,
    field: 'robotics',
    kind: 'talk',
    firstAuthor: true,
    title: {
      ja: 'VLAモデルにおけるカメラ配置がタスク成功率に与える影響の定量的評価',
      en: 'Quantitative evaluation of camera placement on task success rate in VLA models',
    },
    venue: {
      ja: 'JSAI 2026（人工知能学会全国大会 2G4-OS-47a-04）',
      en: 'JSAI 2026 (Annual Conference of JSAI, 2G4-OS-47a-04)',
    },
    note: {
      ja: 'オーガナイズドセッション「基盤モデル時代における Physical AI」',
      en: 'Organized session: Physical AI in the era of foundation models',
    },
    url: 'https://pub.confit.atlas.jp/ja/event/jsai2026/session/HXcXqEcg',
  },
  {
    id: 'rsj-2026',
    year: 2026,
    field: 'robotics',
    kind: 'talk',
    firstAuthor: false,
    title: {
      ja: '歩容プランナの足場判定を考慮した四足歩行ロボット前方深度カメラの配置',
      en: 'Front depth-camera placement for quadruped robots considering foothold evaluation in gait planners',
    },
    venue: { ja: 'RSJ 2026（日本ロボット学会 学術講演会）', en: 'RSJ 2026 (Annual Conference of the Robotics Society of Japan)' },
  },
  {
    id: 'jcap-2026',
    year: 2026,
    field: 'astrophysics',
    kind: 'journal',
    firstAuthor: true,
    title: {
      ja: 'Impact of simulation box size for weak lensing: replication and super-sample effects',
      en: 'Impact of simulation box size for weak lensing: replication and super-sample effects',
    },
    venue: { ja: 'JCAP 2026(07) 023（arXiv:2511.20423）', en: 'JCAP 2026(07) 023 (arXiv:2511.20423)' },
    url: 'https://iopscience.iop.org/article/10.1088/1475-7516/2026/07/023',
  },
  {
    id: 'pasj-2024',
    year: 2024,
    field: 'astrophysics',
    kind: 'journal',
    firstAuthor: false,
    title: {
      ja: 'The Milky Way tomography with Subaru Hyper Suprime-Cam. I. Halo substructures',
      en: 'The Milky Way tomography with Subaru Hyper Suprime-Cam. I. Halo substructures',
    },
    venue: { ja: 'PASJ（Proc. IAU 2023 にも掲載）', en: 'PASJ (also in Proc. IAU 2023)' },
  },
  {
    id: 'mnras-2024',
    year: 2024,
    field: 'astrophysics',
    kind: 'journal',
    firstAuthor: false,
    title: {
      ja: 'Exploring faint white dwarfs and the luminosity function with Subaru HSC and SDSS in Stripe 82',
      en: 'Exploring faint white dwarfs and the luminosity function with Subaru HSC and SDSS in Stripe 82',
    },
    venue: { ja: 'MNRAS', en: 'MNRAS' },
  },
  {
    id: 'mnras-2023',
    year: 2023,
    field: 'astrophysics',
    kind: 'journal',
    firstAuthor: true,
    title: {
      ja: 'Study of structural parameters and systemic proper motion of Sextans dwarf spheroidal galaxy with Subaru Hyper Suprime-Cam data',
      en: 'Study of structural parameters and systemic proper motion of Sextans dwarf spheroidal galaxy with Subaru Hyper Suprime-Cam data',
    },
    venue: { ja: 'MNRAS 526(1), 1310', en: 'MNRAS 526(1), 1310' },
    url: 'https://academic.oup.com/mnras/article/526/1/1310/7246077',
  },
]

export const repos: Repo[] = [
  {
    name: 'LensingSSC',
    language: 'Jupyter Notebook',
    description: {
      ja: '弱重力レンズシミュレーションのボックスサイズ、複製、超サンプル効果を検証するコード（JCAP 論文）',
      en: 'Code for box-size, replication, and super-sample effects in weak-lensing simulations (JCAP paper)',
    },
    url: 'https://github.com/atokiwa-tech/LensingSSC',
  },
  {
    name: 'LensingSSC_analysis',
    language: 'Jupyter Notebook',
    description: {
      ja: 'LensingSSC の解析ノートブック。統計量の計算と図の再現',
      en: 'Analysis notebooks for LensingSSC: statistics and figure reproduction',
    },
    url: 'https://github.com/atokiwa-tech/LensingSSC_analysis',
  },
  {
    name: 'HSCSextansPMMeasurement',
    language: 'Python',
    description: {
      ja: 'すばる HSC データによるろくぶんぎ座矮小楕円銀河の構造パラメータと固有運動の測定（MNRAS 論文）',
      en: 'Structural parameters and proper motion of the Sextans dSph from Subaru HSC data (MNRAS paper)',
    },
    url: 'https://github.com/atokiwa-tech/HSCSextansPMMeasurement',
  },
  {
    name: 'PhDThesis',
    language: 'TeX',
    description: {
      ja: '博士論文の LaTeX ソース',
      en: 'LaTeX source of my Ph.D. dissertation',
    },
    url: 'https://github.com/atokiwa-tech/PhDThesis',
  },
]

export const posts: Post[] = [
  {
    id: 'macmimic',
    month: '2026-11',
    source: 'Zenn',
    title: {
      ja: 'MacMimic 解説：G1 の全身動作追従の学習を MacBook で約 22 分にした BlinkMimic の移植',
      en: 'MacMimic: porting BlinkMimic to train Unitree\u00A0G1 whole-body motion tracking on a MacBook in ~22 minutes',
    },
    summary: {
      ja: 'ヒューマノイド Unitree\u00A0G1 の全身モーショントラッキング強化学習基盤 BlinkMimic を Apple Silicon 向けに移植し、高速学習を実現した解説記事。',
      en: 'Porting the BlinkMimic whole-body motion-tracking RL pipeline to Apple Silicon so Unitree\u00A0G1 policies train locally in ~22 minutes (in Japanese).',
    },
    url: 'https://zenn.dev/atokiwa/articles/f0f9dc6d4930ee',
  },
  {
    id: 'smp-g1',
    month: '2026-07',
    source: 'GMO\u00A0AIR Blog',
    title: {
      ja: 'Unitree\u00A0G1が転倒から平均1.1秒で立ち上がる — 自然な動きを学習する「SMP」を再現',
      en: 'Unitree\u00A0G1 stands up from falls in 1.1\u00A0s on average — reproducing Score-Matching Motion Priors (SMP)',
    },
    summary: {
      ja: 'Score-Matching Motion Priors（SMP）を再現検証し、Unitree\u00A0G1 に自然な歩行や転倒からの高速起立動作を獲得させた技術記事。',
      en: 'Reproducing Score-Matching Motion Priors (SMP) in simulation so the Unitree\u00A0G1 learns natural locomotion and rapid 1.1\u00A0s fall recovery.',
    },
    url: 'https://ai-robotics.gmo/blog/article/?id=smp_unitree_g1',
  },
  {
    id: 'kimodo',
    month: '2026-06',
    source: 'GMO\u00A0AIR Blog',
    title: {
      ja: 'NVIDIA Kimodo入門 — インストールから文章を使ったUnitree\u00A0G1のモーション生成まで',
      en: 'Getting started with NVIDIA Kimodo — text-to-motion generation on the Unitree\u00A0G1',
    },
    summary: {
      ja: 'NVIDIA のテキスト→モーション拡散モデル Kimodo の環境構築（uv）から、2D ルート制御や全身制約を用いた G1 モーション生成ノウハウまでを解説。',
      en: 'From uv environment setup to prompt tuning, 2D root trajectories, and full-body constraints for generating clean Unitree\u00A0G1 motion with Kimodo.',
    },
    url: 'https://ai-robotics.gmo/blog/article/?id=kimodo-beginner',
  },
  {
    id: 'zenn-all',
    source: 'Zenn',
    title: {
      ja: 'Zenn の全記事一覧（a.tokiwa | 常盤晟）',
      en: 'All articles on Zenn (a.tokiwa)',
    },
    summary: {
      ja: 'ヒューマノイド全身制御・Physical AI に関する個人技術記事一覧。',
      en: 'Full archive of personal technical articles on humanoid control and Physical AI (in Japanese).',
    },
    url: 'https://zenn.dev/atokiwa?tab=articles',
  },
]

export const links: SocialLink[] = [
  { id: 'github', label: 'GitHub', handle: 'atokiwa-tech', url: 'https://github.com/atokiwa-tech' },
  { id: 'linkedin', label: 'LinkedIn', handle: 'in/akira-tokiwa', url: 'https://www.linkedin.com/in/akira-tokiwa' },
  { id: 'x', label: 'X', handle: '@atokiwa_tech', url: 'https://x.com/atokiwa_tech' },
  { id: 'zenn', label: 'Zenn', handle: 'atokiwa', url: 'https://zenn.dev/atokiwa?tab=articles' },
  { id: 'orcid', label: 'ORCID', handle: '0000-0002-1116-249X', url: 'https://orcid.org/0000-0002-1116-249X' },
  {
    id: 'scholar',
    label: 'Google Scholar',
    handle: 'Akira Tokiwa',
    url: 'https://scholar.google.com/scholar?q=%22Akira+Tokiwa%22',
  },
]

export const ui = {
  nav: {
    about: { ja: 'プロフィール', en: 'About' },
    work: { ja: '経歴', en: 'Work' },
    research: { ja: '研究', en: 'Research' },
    writing: { ja: '執筆', en: 'Writing' },
    contact: { ja: '連絡先', en: 'Contact' },
  },
  skip: { ja: '本文へ移動', en: 'Skip to content' },
  emailMe: { ja: 'メールを送る', en: 'Email me' },
  downloadCv: { ja: 'CV をダウンロード（PDF）', en: 'Download CV (PDF)' },
  figure: {
    caption: {
      ja: 'ポイントライト表示。関節に置いた 15 個の点だけで、人は「歩くヒト」を読み取ります。星の位置を測ってきた目で、いまはロボットの動きを見ています。',
      en: 'A point-light display. Fifteen dots on the joints are enough for us to see a person walking. I used to measure the positions of stars; now I study how robots move.',
    },
    mujocoCaption: {
      ja: 'ブラウザ上で動く MuJoCo\u00A0WASM 物理シミュレーション（500\u00A0Hz 剛体接触・50\u00A0Hz 全身バランス／歩行制御）。ドラッグで視点回転、「外力を加える」で外乱からの姿勢回復を試せます。',
      en: 'Live MuJoCo\u00A0WASM physics in your browser (500\u00A0Hz rigid-body contact, 50\u00A0Hz whole-body balance & gait controller). Drag to orbit; press “Push torso” to test disturbance recovery.',
    },
    alt: {
      ja: '星空の中で、15 個の光点が人の歩行動作を描くアニメーション',
      en: 'Animation of fifteen points of light in a star field moving as a walking person',
    },
    mujocoAlt: {
      ja: 'MuJoCo WebAssembly によるヒューマノイド G1 モデルのリアルタイム物理シミュレーション',
      en: 'Real-time MuJoCo WebAssembly physics simulation of a G1-scale humanoid robot',
    },
    modeStars: { ja: '光点表示', en: 'Point-light' },
    modeMujoco: { ja: 'MuJoCo\u00A03D', en: 'MuJoCo\u00A03D' },
    loadingMujoco: { ja: 'MuJoCo\u00A0WASM を起動中…', en: 'Loading MuJoCo\u00A0WASM…' },
    mujocoError: { ja: 'シミュレーションの起動に失敗しました。', en: 'Couldn’t start the physics engine.' },
    gaitWalk: { ja: '歩行', en: 'Walk' },
    gaitStand: { ja: '静止バランス', en: 'Balance' },
    pushTorso: { ja: '外力を加える', en: 'Push torso' },
    resetSim: { ja: 'リセット', en: 'Reset' },
    showBones: { ja: '骨格を表示', en: 'Show skeleton' },
    pause: { ja: '一時停止', en: 'Pause' },
    play: { ja: '再生', en: 'Play' },
  },
  aboutTitle: { ja: 'プロフィール', en: 'About' },
  skillsTitle: { ja: 'スキル', en: 'Skills' },
  workTitle: { ja: '経歴', en: 'Work' },
  present: { ja: '現在', en: 'Present' },
  researchTitle: { ja: '研究業績', en: 'Research' },
  filterLabel: { ja: '分野で絞り込む', en: 'Filter by field' },
  filters: {
    all: { ja: 'すべて', en: 'All' },
    robotics: { ja: 'ロボティクス', en: 'Robotics' },
    astrophysics: { ja: '宇宙物理学', en: 'Astrophysics' },
  },
  firstAuthor: { ja: '筆頭著者', en: 'First author' },
  coAuthor: { ja: '共著', en: 'Co-author' },
  journal: { ja: '論文', en: 'Paper' },
  talk: { ja: '学会発表', en: 'Talk' },
  resultCount: { ja: '{n} 件', en: '{n} items' },
  codeTitle: { ja: '公開コード', en: 'Code' },
  writingTitle: { ja: '執筆', en: 'Writing' },
  ongoing: { ja: '随時更新', en: 'Ongoing' },
  contactTitle: { ja: '連絡先', en: 'Contact' },
  contactBody: {
    ja: 'ロボティクスや AI の研究開発、共同研究、登壇や執筆のご相談はメールでどうぞ。',
    en: 'For robotics and AI R&D, research collaborations, talks, or writing, email is the best way to reach me.',
  },
  copy: { ja: 'アドレスをコピー', en: 'Copy address' },
  copied: { ja: 'コピーしました', en: 'Address copied' },
  elsewhere: { ja: 'その他のアカウント', en: 'Elsewhere' },
  backToTop: { ja: 'ページの先頭へ', en: 'Back to top' },
  theme: {
    toDark: { ja: 'ダークモードに切り替え', en: 'Switch to dark mode' },
    toLight: { ja: 'ライトモードに切り替え', en: 'Switch to light mode' },
  },
  langLabel: { ja: '表示言語', en: 'Language' },
  menu: { ja: 'メニュー', en: 'Menu' },
  mainNav: { ja: 'メイン', en: 'Main' },
  newTab: { ja: '（新しいタブで開きます）', en: ' (opens in a new tab)' },
  copyFailed: {
    ja: 'コピーできませんでした。アドレスを選択してコピーしてください。',
    en: 'Couldn’t copy. Select the address and copy it manually.',
  },
  darkMode: { ja: 'ダークモード', en: 'Dark mode' },
  animation: {
    pause: { ja: '歩行アニメーションを一時停止', en: 'Pause the walking animation' },
    play: { ja: '歩行アニメーションを再生', en: 'Play the walking animation' },
  },
  languageNames: { ja: '日本語', en: 'English' },
}
