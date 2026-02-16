import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from '../../contexts/ThemeContext';
import { useStyle } from '../../contexts/StyleContext';
import { 
  TrendingUp, 
  Calendar, 
  Target, 
  PieChart, 
  ChevronRight,
  Search,
  Filter,
  Star,
  BarChart3,
  ArrowRight,
  Heart,
  Info,
  Clock,
  Shield,
  Award
} from 'lucide-react';

// 基金产品数据
const fundProducts = [
  {
    id: '001',
    name: '天弘沪深300ETF联接A',
    code: '000961',
    type: '指数型',
    category: '大盘蓝筹',
    riskLevel: '中',
    return1y: 8.52,
    return3y: 12.35,
    return5y: 28.76,
    aum: '120.5亿',
    rating: 5,
    tags: ['人气热销', '长期绩优'],
    isFavorite: false,
  },
  {
    id: '002',
    name: '天弘中证500ETF联接A',
    code: '000962',
    type: '指数型',
    category: '中小成长',
    riskLevel: '中高',
    return1y: 12.35,
    return3y: 18.52,
    return5y: 35.28,
    aum: '85.3亿',
    rating: 4,
    tags: ['成长优选'],
    isFavorite: true,
  },
  {
    id: '003',
    name: '天弘创业板ETF联接A',
    code: '001592',
    type: '指数型',
    category: '科技创新',
    riskLevel: '高',
    return1y: 15.28,
    return3y: 22.15,
    return5y: 42.35,
    aum: '65.8亿',
    rating: 4,
    tags: ['科技主题', '高风险高收益'],
    isFavorite: false,
  },
  {
    id: '004',
    name: '天弘沪深300指数增强A',
    code: '008592',
    type: '增强指数型',
    category: '大盘蓝筹',
    riskLevel: '中',
    return1y: 10.52,
    return3y: 15.28,
    return5y: '-',
    aum: '32.5亿',
    rating: 4,
    tags: ['超额收益'],
    isFavorite: false,
  },
  {
    id: '005',
    name: '天弘中证银行ETF联接A',
    code: '001595',
    type: '行业指数',
    category: '金融地产',
    riskLevel: '中',
    return1y: 6.28,
    return3y: 8.52,
    return5y: 18.35,
    aum: '28.6亿',
    rating: 3,
    tags: ['高股息'],
    isFavorite: false,
  },
  {
    id: '006',
    name: '天弘中证医药100A',
    code: '001550',
    type: '行业指数',
    category: '医药健康',
    riskLevel: '中高',
    return1y: -2.35,
    return3y: 5.28,
    return5y: 25.68,
    aum: '45.2亿',
    rating: 3,
    tags: ['长期布局'],
    isFavorite: true,
  },
];

// 定投计划类型
const investPlans = [
  {
    id: 'smart',
    title: '智能定投',
    subtitle: 'AI智能调仓，捕捉最佳时机',
    return: '8-12%',
    risk: '中低',
    icon: BrainIcon,
    color: 'from-emerald-400 to-emerald-600',
    features: ['智能择时', '自动调仓', '风险控制'],
    description: '基于AI算法，自动判断市场估值水平，动态调整定投金额，高位少投、低位多投，提升投资收益。',
  },
  {
    id: 'target',
    title: '目标定投',
    subtitle: '设定理财目标，自动规划路径',
    return: '6-10%',
    risk: '中',
    icon: TargetIcon,
    color: 'from-blue-400 to-blue-600',
    features: ['目标设定', '自动扣款', '进度追踪'],
    description: '设定您的理财目标（如购房、教育、养老），系统自动计算所需定投金额和期限，并持续追踪进度。',
  },
  {
    id: 'cycle',
    title: '周期定投',
    subtitle: '固定周期定额，养成理财习惯',
    return: '5-8%',
    risk: '低',
    icon: CalendarIcon,
    color: 'from-purple-400 to-purple-600',
    features: ['定时定额', '长期坚持', '复利增长'],
    description: '传统的定投方式，固定周期（每周/每月）投入固定金额，简单省心，适合长期投资者。',
  },
];

// 图标组件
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
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-12 0v1z" />
    </svg>
  );
}

export default function InvestZone() {
  const { effectiveTheme } = useTheme();
  const { styleMode } = useStyle();
  const [activeTab, setActiveTab] = useState<'plans' | 'funds'>('plans');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('全部');
  const [favorites, setFavorites] = useState<string[]>(['002', '006']);

  const categories = ['全部', '大盘蓝筹', '中小成长', '科技创新', '金融地产', '医药健康'];

  const filteredFunds = fundProducts.filter(fund => {
    const matchesSearch = fund.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         fund.code.includes(searchQuery);
    const matchesCategory = selectedCategory === '全部' || fund.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const toggleFavorite = (fundId: string) => {
    setFavorites(prev => 
      prev.includes(fundId) 
        ? prev.filter(id => id !== fundId)
        : [...prev, fundId]
    );
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-500 via-blue-600 to-blue-700 p-8 text-white md:p-12">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute -right-20 -top-20 h-96 w-96 rounded-full bg-white/30 blur-3xl"></div>
          <div className="absolute -bottom-20 -left-20 h-96 w-96 rounded-full bg-white/20 blur-3xl"></div>
        </div>
        
        <div className="relative z-10">
          <div className="inline-flex items-center space-x-2 rounded-full bg-white/20 px-4 py-1.5 backdrop-blur-sm">
            <Award className="h-4 w-4" />
            <span className="text-sm font-medium">专业定投平台</span>
          </div>
          
          <h1 className="mt-6 text-4xl font-bold md:text-5xl">
            定投专区
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-blue-100">
            选择适合您的定投计划或基金产品，让时间成为您财富增长的朋友。智能定投，稳健增值。
          </p>
          
          <div className="mt-8 flex flex-wrap gap-4">
            <div className="rounded-xl bg-white/20 px-6 py-3 backdrop-blur-sm">
              <span className="text-2xl font-bold">10+</span>
              <span className="ml-2 text-sm text-blue-100">定投计划</span>
            </div>
            <div className="rounded-xl bg-white/20 px-6 py-3 backdrop-blur-sm">
              <span className="text-2xl font-bold">50+</span>
              <span className="ml-2 text-sm text-blue-100">优质基金</span>
            </div>
            <div className="rounded-xl bg-white/20 px-6 py-3 backdrop-blur-sm">
              <span className="text-2xl font-bold">8.5%</span>
              <span className="ml-2 text-sm text-blue-100">平均收益</span>
            </div>
          </div>
        </div>
      </section>

      {/* Tab Switcher */}
      <div className="flex justify-center">
        <div className="inline-flex rounded-xl bg-gray-100 p-1 dark:bg-gray-800">
          <button
            onClick={() => setActiveTab('plans')}
            className={`rounded-lg px-6 py-2.5 text-sm font-medium transition-all ${
              activeTab === 'plans'
                ? 'bg-white text-blue-600 shadow-sm dark:bg-gray-700 dark:text-blue-400'
                : 'text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-200'
            }`}
          >
            <Target className="mr-2 inline h-4 w-4" />
            定投计划
          </button>
          <button
            onClick={() => setActiveTab('funds')}
            className={`rounded-lg px-6 py-2.5 text-sm font-medium transition-all ${
              activeTab === 'funds'
                ? 'bg-white text-blue-600 shadow-sm dark:bg-gray-700 dark:text-blue-400'
                : 'text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-200'
            }`}
          >
            <BarChart3 className="mr-2 inline h-4 w-4" />
            基金产品
          </button>
        </div>
      </div>

      {/* 定投计划 Tab */}
      {activeTab === 'plans' && (
        <section>
          <div className="mb-8 text-center">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              选择适合您的定投计划
            </h2>
            <p className="mt-2 text-gray-600 dark:text-gray-400">
              三种定投策略，满足不同投资需求
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {investPlans.map((plan) => (
              <div
                key={plan.id}
                className="group relative overflow-hidden rounded-2xl bg-white shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl dark:bg-gray-800"
              >
                {/* 顶部渐变条 */}
                <div className={`h-2 bg-gradient-to-r ${plan.color}`} />
                
                <div className="p-6">
                  {/* 图标和标题 */}
                  <div className="flex items-start justify-between">
                    <div className={`rounded-xl bg-gradient-to-br ${plan.color} p-3 text-white`}>
                      <plan.icon className="h-6 w-6" />
                    </div>
                    <div className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-600 dark:bg-gray-700 dark:text-gray-300">
                      {plan.risk}风险
                    </div>
                  </div>

                  <h3 className="mt-4 text-xl font-bold text-gray-900 dark:text-white">
                    {plan.title}
                  </h3>
                  <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                    {plan.subtitle}
                  </p>

                  {/* 特性标签 */}
                  <div className="mt-4 flex flex-wrap gap-2">
                    {plan.features.map((feature, idx) => (
                      <span
                        key={idx}
                        className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-600 dark:bg-blue-900/30 dark:text-blue-400"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>

                  {/* 收益展示 */}
                  <div className="mt-4 rounded-xl bg-gray-50 p-4 dark:bg-gray-700/50">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-500 dark:text-gray-400">历史年化收益</span>
                      <span className="text-2xl font-bold text-emerald-500">{plan.return}</span>
                    </div>
                  </div>

                  {/* 描述 */}
                  <p className="mt-4 text-sm text-gray-600 dark:text-gray-400">
                    {plan.description}
                  </p>

                  {/* 按钮 */}
                  <Link
                    to="/invest-flow"
                    className={`mt-6 flex w-full items-center justify-center rounded-xl bg-gradient-to-r ${plan.color} py-3 font-semibold text-white transition-all hover:opacity-90`}
                  >
                    立即开通
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 基金产品 Tab */}
      {activeTab === 'funds' && (
        <section>
          {/* 搜索和筛选 */}
          <div className="mb-6 rounded-2xl bg-white p-4 shadow-sm dark:bg-gray-800">
            <div className="flex flex-col gap-4 md:flex-row md:items-center">
              {/* 搜索框 */}
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="搜索基金名称或代码"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full rounded-xl border border-gray-200 py-3 pl-10 pr-4 text-gray-900 placeholder-gray-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
                />
              </div>
              
              {/* 筛选标签 */}
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`rounded-lg px-4 py-2 text-sm font-medium transition-all ${
                      selectedCategory === category
                        ? 'bg-blue-500 text-white'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-300'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* 基金列表 */}
          <div className="space-y-4">
            {filteredFunds.map((fund) => (
              <div
                key={fund.id}
                className="group rounded-2xl bg-white p-6 shadow-sm transition-all hover:shadow-md dark:bg-gray-800"
              >
                <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                  {/* 基金信息 */}
                  <div className="flex-1">
                    <div className="flex items-start gap-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-600 dark:bg-blue-900/30">
                        <BarChart3 className="h-6 w-6" />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                          {fund.name}
                        </h3>
                        <div className="mt-1 flex items-center gap-2 text-sm text-gray-500">
                          <span>{fund.code}</span>
                          <span>·</span>
                          <span>{fund.type}</span>
                          <span>·</span>
                          <span className="rounded-full bg-gray-100 px-2 py-0.5 dark:bg-gray-700">
                            {fund.riskLevel}风险
                          </span>
                        </div>
                      </div>
                    </div>
                    
                    {/* 标签 */}
                    <div className="mt-3 flex flex-wrap gap-2">
                      {fund.tags.map((tag, idx) => (
                        <span
                          key={idx}
                          className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                            tag.includes('热销') || tag.includes('优选')
                              ? 'bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400'
                              : 'bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400'
                          }`}
                        >
                          {tag}
                        </span>
                      ))}
                      <span className="flex items-center gap-1 rounded-full bg-yellow-100 px-2.5 py-1 text-xs font-medium text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400">
                        {[...Array(fund.rating)].map((_, i) => (
                          <Star key={i} className="h-3 w-3 fill-current" />
                        ))}
                      </span>
                    </div>
                  </div>

                  {/* 收益数据 */}
                  <div className="grid grid-cols-3 gap-4 border-t border-gray-100 pt-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6 dark:border-gray-700">
                    <div className="text-center">
                      <p className="text-xs text-gray-500 dark:text-gray-400">近1年</p>
                      <p className={`text-lg font-bold ${fund.return1y >= 0 ? 'text-red-500' : 'text-green-500'}`}>
                        {fund.return1y >= 0 ? '+' : ''}{fund.return1y}%
                      </p>
                    </div>
                    <div className="text-center">
                      <p className="text-xs text-gray-500 dark:text-gray-400">近3年</p>
                      <p className={`text-lg font-bold ${fund.return3y >= 0 ? 'text-red-500' : 'text-green-500'}`}>
                        {fund.return3y >= 0 ? '+' : ''}{fund.return3y}%
                      </p>
                    </div>
                    <div className="text-center">
                      <p className="text-xs text-gray-500 dark:text-gray-400">规模</p>
                      <p className="text-lg font-bold text-gray-900 dark:text-white">{fund.aum}</p>
                    </div>
                  </div>

                  {/* 操作按钮 */}
                  <div className="flex items-center gap-3 lg:flex-col">
                    <button
                      onClick={() => toggleFavorite(fund.id)}
                      className={`flex h-10 w-10 items-center justify-center rounded-xl transition-all ${
                        favorites.includes(fund.id)
                          ? 'bg-red-100 text-red-500 dark:bg-red-900/30'
                          : 'bg-gray-100 text-gray-400 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600'
                      }`}
                    >
                      <Heart className={`h-5 w-5 ${favorites.includes(fund.id) ? 'fill-current' : ''}`} />
                    </button>
                    <Link
                      to="/invest-flow"
                      className="flex items-center justify-center rounded-xl bg-blue-500 px-6 py-2.5 font-medium text-white transition-all hover:bg-blue-600 lg:w-full"
                    >
                      立即定投
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* 空状态 */}
          {filteredFunds.length === 0 && (
            <div className="flex flex-col items-center justify-center rounded-2xl bg-gray-50 py-16 dark:bg-gray-800">
              <div className="rounded-full bg-gray-100 p-4 dark:bg-gray-700">
                <Search className="h-8 w-8 text-gray-400" />
              </div>
              <h3 className="mt-4 text-lg font-medium text-gray-900 dark:text-white">
                未找到相关基金
              </h3>
              <p className="mt-2 text-gray-500 dark:text-gray-400">
                请尝试调整搜索关键词或筛选条件
              </p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('全部');
                }}
                className="mt-4 rounded-lg bg-blue-500 px-4 py-2 text-sm font-medium text-white hover:bg-blue-600"
              >
                重置筛选
              </button>
            </div>
          )}
        </section>
      )}
    </div>
  );
}
