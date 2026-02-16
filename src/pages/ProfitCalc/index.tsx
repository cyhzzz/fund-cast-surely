import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Calculator, TrendingUp, Calendar, DollarSign, PieChart, ArrowRight, ChevronRight } from 'lucide-react';

interface CalculationResult {
  totalInvestment: number;
  totalReturn: number;
  finalValue: number;
  annualizedReturn: number;
}

export default function ProfitCalc() {
  const [monthlyAmount, setMonthlyAmount] = useState<string>('1000');
  const [duration, setDuration] = useState<string>('12');
  const [expectedReturn, setExpectedReturn] = useState<string>('8');
  const [result, setResult] = useState<CalculationResult | null>(null);

  const calculate = () => {
    const monthly = parseFloat(monthlyAmount) || 0;
    const months = parseInt(duration) || 0;
    const annualRate = parseFloat(expectedReturn) || 0;
    
    const totalInvestment = monthly * months;
    const monthlyRate = annualRate / 100 / 12;
    
    let finalValue = 0;
    for (let i = 0; i < months; i++) {
      finalValue = (finalValue + monthly) * (1 + monthlyRate);
    }
    
    const totalReturn = finalValue - totalInvestment;
    const annualizedReturn = (Math.pow(finalValue / totalInvestment, 12 / months) - 1) * 100;
    
    setResult({
      totalInvestment: Math.round(totalInvestment),
      totalReturn: Math.round(totalReturn),
      finalValue: Math.round(finalValue),
      annualizedReturn: Math.round(annualizedReturn * 100) / 100
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="rounded-2xl bg-gradient-to-r from-blue-500 to-blue-600 p-6 text-white md:p-8">
        <div className="flex items-center space-x-4">
          <div className="rounded-xl bg-white/20 p-3">
            <Calculator className="h-8 w-8" />
          </div>
          <div>
            <h1 className="text-2xl font-bold md:text-3xl">盈利测算</h1>
            <p className="mt-1 text-blue-100">预估定投收益，规划财富未来</p>
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Calculator Form */}
        <div className="rounded-2xl bg-white p-6 shadow-lg dark:bg-gray-800">
          <h2 className="mb-6 flex items-center text-xl font-bold text-gray-900 dark:text-white">
            <TrendingUp className="mr-2 h-5 w-5 text-blue-500" />
            计算参数
          </h2>

          <div className="space-y-6">
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                <DollarSign className="mr-1 inline h-4 w-4" />
                每月定投金额（元）
              </label>
              <input
                type="number"
                value={monthlyAmount}
                onChange={(e) => setMonthlyAmount(e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
                placeholder="1000"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                <Calendar className="mr-1 inline h-4 w-4" />
                定投期限（月）
              </label>
              <select
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
              >
                <option value="12">1年（12个月）</option>
                <option value="24">2年（24个月）</option>
                <option value="36">3年（36个月）</option>
                <option value="60">5年（60个月）</option>
                <option value="120">10年（120个月）</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                <PieChart className="mr-1 inline h-4 w-4" />
                预期年化收益率（%）
              </label>
              <input
                type="number"
                value={expectedReturn}
                onChange={(e) => setExpectedReturn(e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
                placeholder="8"
              />
            </div>

            <button
              onClick={calculate}
              className="w-full rounded-xl bg-gradient-to-r from-blue-500 to-blue-600 px-6 py-4 text-lg font-semibold text-white shadow-lg transition-all duration-200 hover:from-blue-600 hover:to-blue-700 hover:shadow-xl active:scale-[0.98]"
            >
              开始计算
            </button>
          </div>
        </div>

        {/* Results */}
        <div className="space-y-6">
          {result ? (
            <div className="rounded-2xl bg-gradient-to-br from-emerald-400 to-emerald-600 p-8 text-white shadow-xl">
              <div className="mb-6 flex items-center space-x-3">
                <div className="rounded-xl bg-white/20 p-3">
                  <TrendingUp className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold">测算结果</h3>
                  <p className="text-emerald-100">基于您的定投计划</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-xl bg-white/10 p-4 backdrop-blur-sm">
                  <p className="text-sm text-emerald-100">累计投入</p>
                  <p className="mt-1 text-2xl font-bold">¥{result.totalInvestment.toLocaleString()}</p>
                </div>
                <div className="rounded-xl bg-white/10 p-4 backdrop-blur-sm">
                  <p className="text-sm text-emerald-100">累计收益</p>
                  <p className="mt-1 text-2xl font-bold">¥{result.totalReturn.toLocaleString()}</p>
                </div>
                <div className="rounded-xl bg-white/10 p-4 backdrop-blur-sm">
                  <p className="text-sm text-emerald-100">期末总资产</p>
                  <p className="mt-1 text-2xl font-bold">¥{result.finalValue.toLocaleString()}</p>
                </div>
                <div className="rounded-xl bg-white/10 p-4 backdrop-blur-sm">
                  <p className="text-sm text-emerald-100">年化收益率</p>
                  <p className="mt-1 text-2xl font-bold">{result.annualizedReturn}%</p>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between rounded-xl bg-white/10 p-4 backdrop-blur-sm">
                <div>
                  <p className="text-sm text-emerald-100">收益率倍数</p>
                  <p className="text-lg font-bold">
                    {(result.totalReturn / result.totalInvestment * 100).toFixed(1)}%
                  </p>
                </div>
                <TrendingUp className="h-8 w-8 text-emerald-200" />
              </div>
            </div>
          ) : (
            <div className="flex h-full min-h-[400px] flex-col items-center justify-center rounded-2xl border-2 border-dashed border-gray-200 bg-gray-50 p-8 dark:border-gray-700 dark:bg-gray-800">
              <div className="rounded-full bg-blue-100 p-4 dark:bg-blue-900/30">
                <Calculator className="h-8 w-8 text-blue-600 dark:text-blue-400" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-gray-900 dark:text-white">
                开始测算您的定投收益
              </h3>
              <p className="mt-2 max-w-sm text-center text-sm text-gray-500 dark:text-gray-400">
                在左侧输入您的定投参数，点击"开始计算"，即可获取详细的收益测算结果
              </p>
              <div className="mt-6 flex items-center space-x-4 text-sm text-gray-400">
                <span className="flex items-center">
                  <TrendingUp className="mr-1 h-4 w-4" />
                  收益预估
                </span>
                <span className="flex items-center">
                  <Calendar className="mr-1 h-4 w-4" />
                  期限规划
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}