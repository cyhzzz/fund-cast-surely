import React from 'react';
import { Link } from 'react-router-dom';
import { TrendingUp, Users, Wallet, Star, ArrowRight, Award, Target, Calendar, Shield } from 'lucide-react';
import '../../styles/swiss-design.css';

// 核心数据指标
const stats = [
  { label: '累计定投用户', value: '100万+', icon: Users },
  { label: '定投总金额', value: '50亿+', icon: Wallet },
  { label: '平均收益率', value: '8.5%', icon: TrendingUp },
  { label: '用户满意度', value: '98%', icon: Star },
];

// 定投计划
const plans = [
  {
    id: 'smart',
    title: '智能定投',
    subtitle: 'AI智能调仓，捕捉最佳时机',
    return: '8-12%',
    risk: '中低',
    icon: Award,
    features: ['智能择时', '自动调仓', '风险控制'],
  },
  {
    id: 'target',
    title: '目标定投',
    subtitle: '设定理财目标，自动规划路径',
    return: '6-10%',
    risk: '中',
    icon: Target,
    features: ['目标设定', '自动扣款', '进度追踪'],
  },
  {
    id: 'cycle',
    title: '周期定投',
    subtitle: '固定周期定额，养成理财习惯',
    return: '5-8%',
    risk: '低',
    icon: Calendar,
    features: ['定时定额', '长期坚持', '复利增长'],
  },
];

// 核心优势
const features = [
  {
    icon: Shield,
    title: '安全可靠',
    description: '天弘基金旗下，资金全程监管，安全有保障',
  },
  {
    icon: Target,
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

export default function SwissHome() {
  return (
    <div className="swiss-design">
      {/* Hero Section */}
      <section className="swiss-hero swiss-container">
        <div className="swiss-hero-label">99基金定投</div>
        <h1 className="swiss-hero-title">
          让时间成为
          <br />
          您的朋友
        </h1>
        <p className="swiss-hero-subtitle">
          定时定额投资，平滑市场波动，长期积累财富。让时间成为您的朋友，享受复利的力量。
        </p>
        <div className="swiss-flex swiss-gap-3 swiss-mt-6">
          <Link to="/invest-zone" className="swiss-btn">
            开始定投
            <ArrowRight className="swiss-ml-2" size={16} />
          </Link>
          <Link to="/profit-calc" className="swiss-btn swiss-btn-outline">
            测算收益
          </Link>
        </div>
      </section>

      {/* Stats Section */}
      <section className="swiss-container swiss-mt-8">
        <div className="swiss-grid swiss-grid-4">
          {stats.map((stat, index) => (
            <div key={index} className="swiss-card">
              <div className="swiss-card-content">
                <div className="swiss-flex swiss-items-center swiss-gap-2 swiss-mb-3">
                  <stat.icon size={20} />
                  <span className="swiss-label">{stat.label}</span>
                </div>
                <div className="swiss-h2">{stat.value}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Plans Section */}
      <section className="swiss-container swiss-mt-8 swiss-mb-8">
        <div className="swiss-mb-6">
          <div className="swiss-label swiss-label-accent">定投计划</div>
          <h2 className="swiss-h2 swiss-mt-2">选择适合您的定投策略</h2>
        </div>

        <div className="swiss-grid swiss-grid-3">
          {plans.map((plan) => (
            <div key={plan.id} className="swiss-card">
              <div className="swiss-card-content">
                <div className="swiss-flex swiss-items-center swiss-justify-between swiss-mb-4">
                  <div className="swiss-flex swiss-items-center swiss-gap-2">
                    <plan.icon size={24} />
                    <h3 className="swiss-h4">{plan.title}</h3>
                  </div>
                  <span className="swiss-tag">{plan.risk}风险</span>
                </div>

                <p className="swiss-text swiss-mb-4">{plan.subtitle}</p>

                <div className="swiss-flex swiss-flex-wrap swiss-gap-2 swiss-mb-4">
                  {plan.features.map((feature, idx) => (
                    <span key={idx} className="swiss-tag">
                      {feature}
                    </span>
                  ))}
                </div>

                <div className="swiss-card swiss-mt-4" style={{ borderColor: 'var(--swiss-red)' }}>
                  <div className="swiss-card-content">
                    <span className="swiss-label">历史年化收益</span>
                    <div className="swiss-h2" style={{ color: 'var(--swiss-red)' }}>{plan.return}</div>
                  </div>
                </div>

                <Link to="/invest-zone" className="swiss-btn swiss-mt-4 swiss-w-full">
                  立即开通
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section className="swiss-container swiss-mb-8">
        <div className="swiss-mb-6">
          <div className="swiss-label swiss-label-accent">核心优势</div>
          <h2 className="swiss-h2 swiss-mt-2">为什么选择99基金定投</h2>
        </div>

        <div className="swiss-grid swiss-grid-4">
          {features.map((feature, index) => (
            <div key={index} className="swiss-card">
              <div className="swiss-card-content">
                <div className="swiss-mb-4">
                  <feature.icon size={32} />
                </div>
                <h3 className="swiss-h4 swiss-mb-2">{feature.title}</h3>
                <p className="swiss-text">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="swiss-container swiss-mb-8">
        <div className="swiss-card" style={{ background: 'var(--swiss-black)', color: 'var(--swiss-white)' }}>
          <div className="swiss-card-content swiss-p-8">
            <div className="swiss-flex swiss-items-center swiss-justify-between">
              <div>
                <div className="swiss-label" style={{ color: 'var(--swiss-red)' }}>开始行动</div>
                <h2 className="swiss-h2 swiss-mt-2">开启您的定投之旅</h2>
                <p className="swiss-text" style={{ color: 'var(--swiss-gray-400)' }}>
                  只需10元即可开始，让时间成为您财富增长的朋友
                </p>
              </div>
              <div className="swiss-flex swiss-gap-3">
                <Link to="/invest-zone" className="swiss-btn" style={{ background: 'var(--swiss-red)', borderColor: 'var(--swiss-red)' }}>
                  立即开始
                </Link>
                <Link to="/profit-calc" className="swiss-btn swiss-btn-outline" style={{ borderColor: 'var(--swiss-white)', color: 'var(--swiss-white)' }}>
                  测算收益
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
