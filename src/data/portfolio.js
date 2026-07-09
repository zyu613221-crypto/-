import {
  BadgeCheck,
  Bot,
  Brush,
  Clapperboard,
  LayoutTemplate,
  Mail,
  MessageCircle,
  MousePointer2,
  Sparkles,
  Wand2,
} from 'lucide-react';

export const designer = {
  name: 'NOVA CHEN',
  role: 'UI / AI / Motion Designer',
  headline: 'Designing calm intelligence for future-facing products.',
  summary:
    '聚焦 AI 产品体验、复杂界面系统与轻量动效表达，擅长把抽象技术能力转化为清晰、有温度、可落地的数字体验。',
  avatar: '/media/profile-zhouyu.png',
  video: '',
  poster: '/media/hero-poster.svg',
  contacts: [
    { label: 'Email', value: 'hello@nova.design', href: 'mailto:hello@nova.design' },
    { label: 'WeChat', value: 'NovaDesignLab', href: '#contact' },
    { label: 'Location', value: 'Shanghai / Remote', href: '#profile' },
  ],
  metrics: [
    { value: '42+', label: 'AI & SaaS 项目' },
    { value: '9年', label: '体验设计经验' },
    { value: '18+', label: '品牌系统落地' },
  ],
  social: [
    { label: 'Behance', href: 'https://www.behance.net/' },
    { label: 'Dribbble', href: 'https://dribbble.com/' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/' },
  ],
};

export const profileIntro = {
  eyebrow: 'Who I Am',
  image: '/media/profile-zhouyu.png',
  name: 'Hi I am 周钰',
  role: '懂用户体验的设计师',
  traits: 'B、C、G端多端工作经验｜需求拆解｜业务目标驱动｜同理心',
  metrics: [
    { value: '6+', label: '经验' },
    { value: '20+', label: '落地项目' },
    { value: '3000+', label: '项目界面' },
  ],
  introTitle: '自我介绍',
  introParts: [
    { text: '视觉传达设计专业毕业，是一名拥有' },
    { text: '6年', highlight: true },
    { text: '经验的UX & UI设计师，主导过多个' },
    { text: '0-1项目', highlight: true },
    { text: '，专注于' },
    { text: '多端', highlight: true },
    { text: '（包含不限于 app / web端 / 大屏 / pda）的设计与落地。具备良好的' },
    { text: '全链路设计能力', highlight: true },
    {
      text:
        '，了解业务规划前期，参与产品策划讨论，确认设计目标、制定设计规范，完成全新产品及迭代产品的设计，对项目进行交互视觉上的复查，关注数据动向并不断优化迭代。近年来，也持续关注',
    },
    { text: 'AI赋能', highlight: true },
    { text: '设计工作流程，借助新工具提升工作效率/方案探索与设计验证质量。' },
  ],
  experienceTitle: '工作经历',
  experiences: [
    {
      period: '2024.04-2026.05',
      company: '武汉普宙科技',
      description:
        '负责智慧城市项目全系列ui&ux设计。产出低空态势大屏2套、低空飞行政务类工作后台8个项目、低空飞行app2套，推动10+系统上线落地。',
    },
    {
      period: '2021.12-2023.11',
      company: '上海墨玥时尚有限公司',
      description:
        '负责电商后台，仓库pda、通知机、小程序全套设计。协同产品、前端、仓库人员对接需求，梳理业务流程，绘制交互原型，统筹4套系统视觉与交互落地。',
    },
    {
      period: '2020.08-2021.11',
      company: '上海明厦科技有限公司',
      description:
        '负责智慧消防、智慧燃气两款物联网 APP 全流程 UI 设计，面向物业、C端用户，落地物联网移动端产品。',
    },
  ],
};

export const navItems = [
  { label: 'Profile', href: '#profile' },
  { label: 'Works', href: '#projects' },
  { label: 'Capabilities', href: '#capabilities' },
  { label: 'Contact', href: '#contact' },
];

export const projects = [
  {
    title: 'AI Research Copilot',
    category: 'AI Product / Interaction',
    year: '2026',
    image: '/projects/project-ai-copilot.svg',
    href: '#project-ai-copilot',
  },
  {
    title: 'Vision Studio Console',
    category: 'Design System / Dashboard',
    year: '2025',
    image: '/projects/project-vision-console.svg',
    href: '#project-vision-console',
  },
  {
    title: 'Motion Identity Kit',
    category: 'Motion / Brand System',
    year: '2025',
    image: '/projects/project-motion-kit.svg',
    href: '#project-motion-kit',
  },
];

export const capabilities = [
  {
    title: 'AI 产品体验',
    description: '构建从提示、反馈到信任感的完整 AI 交互链路。',
    icon: Bot,
  },
  {
    title: '界面系统设计',
    description: '沉淀组件、规范与复杂业务界面的长期一致性。',
    icon: LayoutTemplate,
  },
  {
    title: '动效叙事',
    description: '用克制微动效提升状态感、节奏与操作确认。',
    icon: Clapperboard,
  },
  {
    title: '视觉方向探索',
    description: '结合 AI 辅助生成建立高辨识度视觉语言。',
    icon: Wand2,
  },
];

export const footerChannels = [
  { label: 'Project Inquiry', value: 'hello@nova.design', href: 'mailto:hello@nova.design', icon: Mail },
  { label: 'WeChat', value: 'NovaDesignLab', href: '#contact', icon: MessageCircle },
  { label: 'Portfolio Deck', value: 'Available on request', href: '#projects', icon: BadgeCheck },
  { label: 'Quick Brief', value: 'Start a conversation', href: 'mailto:hello@nova.design', icon: MousePointer2 },
];

export const visualTags = [Brush, Sparkles, Bot];
