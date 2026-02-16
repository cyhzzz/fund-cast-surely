import React from 'react';
import { Link } from 'react-router-dom';
import { 
  TrendingUp, 
  Calendar, 
  PieChart, 
  Target, 
  ArrowRight,
  Shield,
  Clock,
  Wallet,
  ChevronRight,
  Star,
  BarChart3,
  LineChart
} from 'lucide-react';
import { useTheme } from '../../contexts/ThemeContext';
import { useStyle } from '../../contexts/StyleContext';

// 核心数据指标
const stats = [
  { label: '累计定投用户', value: '100万+', icon: UsersIcon },
  { label: '定投总金额', value: '50亿+', icon: WalletIcon },
  { label: '平均收益率', value: '8.5%', icon: TrendingUpIcon },
  { label: '用户满意度', value: '98%', icon: StarIcon },
];

// 定投计划类型
const investPlans = [
  {
    title: '智能定投',
    subtitle: 'AI智能调仓，捕捉最佳时机',
    return: '8-12%',
    risk: '中低',
    icon: BrainIcon,
    color: 'from-emerald-400 to-emerald-600',
    features: ['智能择时', '自动调仓', '风险控制'],
  },
  {
    title: '目标定投',
    subtitle: '设定理财目标，自动规划路径',
    return: '6-10%',
    risk: '中',
    icon: TargetIcon,
    color: 'from-blue-400 to-blue-600',
    features: ['目标设定', '自动扣款', '进度追踪'],
  },
  {
    title: '周期定投',
    subtitle: '固定周期定额，养成理财习惯',
    return: '5-8%',
    risk: '低',
    icon: CalendarIcon,
    color: 'from-purple-400 to-purple-600',
    features: ['定时定额', '长期坚持', '复利增长'],
  },
];

// 为什么选择我们
const features = [
  {
    icon: Shield,
    title: '安全可靠',
    description: '天弘基金旗下，资金全程监管，安全有保障',
  },
  {
    icon: Clock,
    title: '省时省心',
    description: '自动扣款投资，无需盯盘，解放您的时间',
  },
  {
    icon: TrendingUp,
    title: '专业管理',
    description: '专业投研团队，精选优质基金，优化投资组合',
  },
  {
    icon: Wallet,
    title: '低门槛',
    description: '10元起投，灵活金额，让每个人都能开始投资',
  },
];

// 用户评价
const testimonials = [
  {
    name: '张先生',
    role: '白领',
    content: '定投3年了，收益稳定，不用操心，真的很省心！',
    avatar: '👨‍💼',
  },
  {
    name: '李女士',
    role: '全职妈妈',
    content: '从孩子出生开始定投教育金，现在孩子上小学了，教育金也存了不少。',
    avatar: '👩‍👧‍👦',
  },
  {
    name: '王工程师',
    role: '程序员',
    content: '智能定投功能很赞，自动调整策略，比我自己操作收益好。',
    avatar: '👨‍💻',
  },
];

export default function Home() {
  const { effectiveTheme } = useTheme();
  const { styleMode, toggleStyleMode } = useStyle();

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-500 via-blue-600 to-blue-700 p-8 text-white md:p-12 lg:p-16">
        {/* 装饰背景 */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute -right-20 -top-20 h-96 w-96 rounded-full bg-white/30 blur-3xl"></div>
          <div className="absolute -bottom-20 -left-20 h-96 w-96 rounded-full bg-white/20 blur-3xl"></div>
        </div>
        
        <div className="relative z-10 mx-auto max-w-4xl text-center">
          <div className="inline-flex items-center space-x-2 rounded-full bg-white/20 px-4 py-1.5 backdrop-blur-sm">
            <span className="flex h-2 w-2 animate-pulse rounded-full bg-green-400"></span>
            <span className="text-sm font-medium">智能定投 · 稳健增值</span>
          </div>
          
          <h1 className="mt-6 text-4xl font-bold tracking-tight md:text-6xl">
            让时间成为
            <span className="bg-gradient-to-r from-yellow-300 to-yellow-500 bg-clip-text text-transparent">
              您的朋友
            </span>
          </h1>
          
          <p className="mx-auto mt-6 max-w-2xl text-lg text-blue-100">
            99基金定投，专业的智能定投平台。定时定额投资，平滑市场波动，长期积累财富，享受复利的力量。
          </p>
          
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              to="/invest-zone"
              className="group inline-flex items-center rounded-xl bg-white px-6 py-3 font-semibold text-blue-600 transition-all hover:bg-blue-50 hover:shadow-lg"
            >
              开始定投
              <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              to="/profit-calc"
              className="group inline-flex items-center rounded-xl border-2 border-white/30 bg-white/10 px-6 py-3 font-semibold text-white backdrop-blur-sm transition-all hover:bg-white/20"
            >
              测算收益
              <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>

      {/* 数据指标 */}
      <section className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="rounded-2xl bg-white p-6 text-center shadow-sm transition-all hover:shadow-md dark:bg-gray-800"
          >
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400">
              <stat.icon className="h-6 w-6" />
            </div>
            <div className="text-2xl font-bold text-gray-900 dark:text-white">
              {stat.value}
            </div>
            <div className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              {stat.label}
            </div>
          </div>
        ))}
      </section>

      {/* 定投计划 */}
      <section>
        <div className="mb-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
            选择适合您的定投计划
          </h2>
          <p className="mt-3 text-gray-600 dark:text-gray-400">
            多种定投策略，满足不同理财需求
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {investPlans.map((plan, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-2xl bg-white p-6 shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl dark:bg-gray-800"
            >
              <div
                className={`absolute inset-0 bg-gradient-to-br ${plan.color} opacity-0 transition-opacity duration-300 group-hover:opacity-5`}
              />
              
              <div className="relative z-10">
                <div className={`inline-flex rounded-xl bg-gradient-to-br ${plan.color} p-3 text-white`}>
                  <plan.icon className="h-6 w-6" />
                </div>
                
                <h3 className="mt-4 text-xl font-bold text-gray-900 dark:text-white">
                  {plan.title}
                </h3>
                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                  {plan.subtitle}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {plan.features.map((feature, idx) => (
                    <span
                      key={idx}
                      className="rounded-full bg-gray-100 px-3 py-1 text-xs text-gray-600 dark:bg-gray-700 dark:text-gray-300"
                    >
                      {feature}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex items-center justify-between">
                  <div>
                    <span className="text-3xl font-bold text-gray-900 dark:text-white">
                      {plan.return}
                    </span>
                    <span className="ml-1 text-sm text-gray-500">年化</span>
                  </div>
                  <div className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-600 dark:bg-gray-700 dark:text-gray-300">
                    {plan.risk}风险
                  </div>
                </div>

                <Link
                  to="/invest-zone"
                  className="mt-6 flex w-full items-center justify-center rounded-xl bg-blue-500 py-3 font-semibold text-white transition-all hover:bg-blue-600"
                >
                  立即开始
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 为什么选择我们 */}
      <section className="rounded-3xl bg-gray-50 p-8 dark:bg-gray-800/50 md:p-12">
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
            为什么选择99基金定投
          </h2>
          <p className="mt-3 text-gray-600 dark:text-gray-400">
            天弘基金旗下，专业、安全、省心
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <div
              key={index}
              className="rounded-2xl bg-white p-6 text-center shadow-sm transition-all hover:shadow-md dark:bg-gray-800"
            >
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400">
                <feature.icon className="h-7 w-7" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                {feature.title}
              </h3>
              <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 用户评价 */}
      <section>
        <div className="mb-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
            用户真实评价
          </h2>
          <p className="mt-3 text-gray-600 dark:text-gray-400">
            听听他们怎么说
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="rounded-2xl bg-white p-6 shadow-sm transition-all hover:shadow-md dark:bg-gray-800"
            >
              <div className="flex items-center space-x-1 text-yellow-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <p className="mt-4 text-gray-600 dark:text-gray-300">
                "{testimonial.content}"
              </p>
              <div className="mt-6 flex items-center">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 text-lg dark:bg-blue-900/30">
                  {testimonial.avatar}
                </div>
                <div className="ml-3">
                  <p className="text-sm font-semibold text-gray-900 dark:text-white">
                    {testimonial.name}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-500 via-blue-600 to-blue-700 p-8 text-center text-white md:p-12">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute -left-20 -top-20 h-96 w-96 rounded-full bg-white/30 blur-3xl"></div>
          <div className="absolute -bottom-20 -right-20 h-96 w-96 rounded-full bg-white/20 blur-3xl"></div>
        </div>
        
        <div className="relative z-10">
          <h2 className="text-3xl font-bold md:text-4xl">
            开启您的定投之旅
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-blue-100">
            只需10元即可开始，让时间成为您财富增长的朋友
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              to="/invest-zone"
              className="inline-flex items-center rounded-xl bg-white px-8 py-4 font-semibold text-blue-600 transition-all hover:bg-blue-50 hover:shadow-lg"
            >
              立即开始定投
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
            <Link
              to="/profit-calc"
              className="inline-flex items-center rounded-xl border-2 border-white/30 bg-white/10 px-8 py-4 font-semibold text-white backdrop-blur-sm transition-all hover:bg-white/20"
            >
              测算收益
              <Calculator className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

// 图标组件
function UsersIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-12 0v1z" />
    </svg>
  );
}

function WalletIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
    </svg>
  );
}

function TrendingUpIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
    </svg>
  );
}

function StarIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
    </svg>
  );
}

function BrainIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
    </svg>
  );
}

function TargetIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  );
}

function CalendarIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
  );
}