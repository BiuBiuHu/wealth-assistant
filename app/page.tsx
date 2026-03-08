'use client';

import { useState } from 'react';
import { Download, Calculator, FileSpreadsheet, FileText } from 'lucide-react';
import InputForm from '@/app/components/InputForm';
import RepaymentTable from '@/app/components/RepaymentTable';
import RepaymentChart from '@/app/components/RepaymentChart';
import ScenarioComparison from '@/app/components/ScenarioComparison';
import { Asset, Liability, MonthlyIncomeExpense, RepaymentPlan } from '@/app/types';
import { calculateRepaymentPlan, calculateScenarios } from '@/app/utils/calculator';
import { exportToExcel, exportToPDF, exportScenariosToExcel } from '@/app/utils/export';

type View = 'input' | 'plan' | 'chart' | 'comparison';

export default function Home() {
  const [currentView, setCurrentView] = useState<View>('input');
  const [plan, setPlan] = useState<RepaymentPlan | null>(null);
  const [scenarios, setScenarios] = useState<RepaymentPlan[]>([]);
  const [inputData, setInputData] = useState<{
    assets: Asset[];
    liabilities: Liability[];
    incomeExpense: MonthlyIncomeExpense;
  } | null>(null);

  const handleFormSubmit = (data: {
    assets: Asset[];
    liabilities: Liability[];
    incomeExpense: MonthlyIncomeExpense;
  }) => {
    setInputData(data);

    // 计算默认方案
    const startMonth = new Date().toISOString().slice(0, 7);
    const calculatedPlan = calculateRepaymentPlan(
      data.assets,
      data.liabilities,
      data.incomeExpense,
      startMonth
    );

    // 计算多个方案对比
    const calculatedScenarios = calculateScenarios(
      data.assets,
      data.liabilities,
      data.incomeExpense,
      startMonth
    );

    setPlan(calculatedPlan);
    setScenarios(calculatedScenarios);
    setCurrentView('comparison'); // 默认显示方案对比
  };

  const handleExportExcel = () => {
    if (plan) {
      exportToExcel(plan);
    }
  };

  const handleExportPDF = () => {
    if (plan) {
      exportToPDF(plan);
    }
  };

  const handleExportScenarios = () => {
    if (scenarios.length > 0) {
      exportScenariosToExcel(scenarios);
    }
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#FAFAF9' }}>
      {/* 顶部导航 */}
      <nav className="sticky top-0 z-50" style={{ backgroundColor: '#0F172A', borderBottom: '1px solid #334155' }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-16">
          <div className="flex justify-between items-center" style={{ height: '56px' }}>
            <div className="flex items-center gap-12">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full" style={{ backgroundColor: '#0F766E' }} />
                <h1 className="text-lg font-semibold text-stone-100">WealthFlow</h1>
              </div>
              {plan && (
                <div className="flex gap-12">
                  <button
                    onClick={() => setCurrentView('input')}
                    className={`text-sm font-medium transition ${
                      currentView === 'input'
                        ? 'text-emerald-400'
                        : 'text-stone-400 hover:text-stone-200'
                    }`}
                  >
                    资产
                  </button>
                  <button
                    onClick={() => setCurrentView('comparison')}
                    className={`text-sm font-medium transition ${
                      currentView === 'comparison'
                        ? 'text-emerald-400'
                        : 'text-stone-400 hover:text-stone-200'
                    }`}
                  >
                    方案
                  </button>
                  <button
                    onClick={() => setCurrentView('plan')}
                    className={`text-sm font-medium transition ${
                      currentView === 'plan'
                        ? 'text-emerald-400'
                        : 'text-stone-400 hover:text-stone-200'
                    }`}
                  >
                    还款
                  </button>
                  <button
                    onClick={() => setCurrentView('chart')}
                    className={`text-sm font-medium transition ${
                      currentView === 'chart'
                        ? 'text-emerald-400'
                        : 'text-stone-400 hover:text-stone-200'
                    }`}
                  >
                    图表
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* 主内容区 */}
      <main className="max-w-7xl mx-auto px-6 lg:px-16 py-12">
        {currentView === 'input' && (
          <div>
            <div className="mb-12 flex flex-col items-center gap-3">
              <h2 className="text-4xl font-semibold text-stone-900" style={{ letterSpacing: '-0.02em' }}>
                您的财务状况
              </h2>
              <p className="text-base" style={{ color: '#78716C' }}>
                清晰的财务洞察，从了解现状开始
              </p>
            </div>
            <InputForm onSubmit={handleFormSubmit} />
          </div>
        )}

        {currentView === 'plan' && plan && (
          <div className="space-y-6">
            {/* 导出按钮 */}
            <div className="flex gap-3 justify-end">
              <button
                onClick={handleExportExcel}
                className="flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition"
              >
                <FileSpreadsheet className="w-4 h-4" />
                导出 Excel
              </button>
              <button
                onClick={handleExportPDF}
                className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
              >
                <FileText className="w-4 h-4" />
                导出 PDF
              </button>
              <button
                onClick={() => setCurrentView('input')}
                className="flex items-center gap-2 px-4 py-2 bg-stone-700 text-stone-200 rounded-lg hover:bg-stone-600 transition"
              >
                <Calculator className="w-4 h-4" />
                重新计算
              </button>
            </div>

            {/* 还款计划表格 */}
            <RepaymentTable plan={plan} />
          </div>
        )}

        {currentView === 'chart' && plan && (
          <div className="space-y-6">
            <div className="flex gap-3 justify-end">
              <button
                onClick={() => setCurrentView('input')}
                className="flex items-center gap-2 px-4 py-2 bg-stone-700 text-stone-200 rounded-lg hover:bg-stone-600 transition"
              >
                <Calculator className="w-4 h-4" />
                重新计算
              </button>
            </div>

            {/* 图表展示 */}
            <RepaymentChart plan={plan} />
          </div>
        )}

        {currentView === 'comparison' && scenarios.length > 0 && (
          <div className="space-y-6">
            <div className="flex gap-3 justify-end">
              <button
                onClick={handleExportScenarios}
                className="flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition"
              >
                <Download className="w-4 h-4" />
                导出所有方案
              </button>
              <button
                onClick={() => setCurrentView('input')}
                className="flex items-center gap-2 px-4 py-2 bg-stone-700 text-stone-200 rounded-lg hover:bg-stone-600 transition"
              >
                <Calculator className="w-4 h-4" />
                重新计算
              </button>
            </div>

            {/* 方案对比 */}
            <ScenarioComparison scenarios={scenarios} />
          </div>
        )}
      </main>

      {/* 页脚 */}
      <footer className="border-t border-stone-200 mt-16" style={{ backgroundColor: '#FAFAF9' }}>
        <div className="max-w-6xl mx-auto px-6 lg:px-8 py-8">
          <div className="text-center text-sm text-stone-400">
            <p>WealthFlow - 帮助您管理资产、规划财务、追踪还款进度，实现财富自由</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
