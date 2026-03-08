'use client';

import { useState } from 'react';
import { Download, Calculator, FileSpreadsheet, FileText, BarChart3 } from 'lucide-react';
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
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* 顶部导航 */}
      <nav className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-3">
              <Calculator className="w-8 h-8 text-blue-600" />
              <h1 className="text-xl font-bold text-gray-900">个人资产助手</h1>
            </div>
            {plan && (
              <div className="flex gap-2">
                <button
                  onClick={() => setCurrentView('comparison')}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition ${
                    currentView === 'comparison'
                      ? 'bg-blue-600 text-white'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  方案对比
                </button>
                <button
                  onClick={() => setCurrentView('plan')}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition ${
                    currentView === 'plan'
                      ? 'bg-blue-600 text-white'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  还款计划
                </button>
                <button
                  onClick={() => setCurrentView('chart')}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition ${
                    currentView === 'chart'
                      ? 'bg-blue-600 text-white'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  图表分析
                </button>
              </div>
            )}
          </div>
        </div>
      </nav>

      {/* 主内容区 */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {currentView === 'input' && (
          <div className="max-w-4xl mx-auto">
            <div className="mb-8 text-center">
              <h2 className="text-3xl font-bold text-gray-900 mb-2">
                输入您的财务信息
              </h2>
              <p className="text-gray-600">
                填写资产、负债和收支信息，我们将为您生成详细的还款计划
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
                className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition"
              >
                <FileSpreadsheet className="w-4 h-4" />
                导出 Excel
              </button>
              <button
                onClick={handleExportPDF}
                className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition"
              >
                <FileText className="w-4 h-4" />
                导出 PDF
              </button>
              <button
                onClick={() => setCurrentView('input')}
                className="flex items-center gap-2 px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700 transition"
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
            {/* 导出按钮 */}
            <div className="flex gap-3 justify-end">
              <button
                onClick={() => setCurrentView('input')}
                className="flex items-center gap-2 px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700 transition"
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
            {/* 导出按钮 */}
            <div className="flex gap-3 justify-end">
              <button
                onClick={handleExportScenarios}
                className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition"
              >
                <Download className="w-4 h-4" />
                导出所有方案
              </button>
              <button
                onClick={() => setCurrentView('input')}
                className="flex items-center gap-2 px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700 transition"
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
      <footer className="bg-white border-t border-gray-200 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="text-center text-sm text-gray-600">
            <p>个人资产助手 - 帮助您管理资产、规划财务、追踪还款进度，实现财富自由</p>
            <p className="mt-1">数据仅供参考，请根据实际情况调整还款计划</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
