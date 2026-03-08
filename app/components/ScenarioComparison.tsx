'use client';

import { RepaymentPlan } from '@/app/types';
import { TrendingUp, Clock, Wallet } from 'lucide-react';

interface ScenarioComparisonProps {
  scenarios: RepaymentPlan[];
}

export default function ScenarioComparison({ scenarios }: ScenarioComparisonProps) {
  // 找出最优方案
  const fastestPayoff = scenarios.reduce((prev, current) =>
    prev.totalMonths < current.totalMonths ? prev : current
  );

  const lowestMonthlyExpense = scenarios.reduce((prev, current) =>
    prev.monthlySavings > current.monthlySavings ? prev : current
  );

  // 推荐方案（平衡速度和生活质量）
  const recommended = scenarios.find(s => s.name === '推荐方案') || scenarios[1];

  return (
    <div className="space-y-6">
      {/* 方案对比表格 */}
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-xl font-bold text-gray-900">方案对比</h3>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  方案名称
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  月储蓄
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  还款周期
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  还清月份
                </th>
                <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                  推荐度
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {scenarios.map(scenario => {
                const isRecommended = scenario.name === recommended.name;
                const isFastest = scenario.name === fastestPayoff.name;
                const isMostComfortable = scenario.name === lowestMonthlyExpense.name;

                return (
                  <tr
                    key={scenario.name}
                    className={
                      isRecommended
                        ? 'bg-green-50 hover:bg-green-100'
                        : 'hover:bg-gray-50'
                    }
                  >
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="text-sm font-medium text-gray-900">
                          {scenario.name}
                          {isRecommended && (
                            <span className="ml-2 inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-green-100 text-green-800">
                              推荐
                            </span>
                          )}
                          {isFastest && (
                            <span className="ml-2 inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-blue-100 text-blue-800">
                              最快
                            </span>
                          )}
                          {isMostComfortable && (
                            <span className="ml-2 inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-purple-100 text-purple-800">
                              舒适
                            </span>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm text-gray-900">
                      ¥{scenario.monthlySavings.toLocaleString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm text-gray-900">
                      {scenario.totalMonths}个月
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm text-gray-900">
                      {scenario.payoffMonth}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-center">
                      <div
                        className="flex items-center justify-center"
                        role="img"
                        aria-label={`${scenario.name} 推荐度：${isRecommended ? 5 : isFastest ? 4 : 3} 星`}
                      >
                        {Array.from({ length: 5 }).map((_, i) => (
                          <svg
                            key={i}
                            className={`w-5 h-5 ${
                              i < (isRecommended ? 5 : isFastest ? 4 : 3)
                                ? 'text-yellow-400'
                                : 'text-gray-300'
                            }`}
                            fill="currentColor"
                            viewBox="0 0 20 20"
                            aria-hidden="true"
                          >
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                        ))}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* 推荐方案说明 */}
      <div className="bg-gradient-to-r from-green-500 to-emerald-600 rounded-lg shadow-md p-6 text-white">
        <div className="flex items-start gap-4">
          <div className="flex-shrink-0">
            <div className="w-12 h-12 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
              <TrendingUp className="w-6 h-6" />
            </div>
          </div>
          <div className="flex-1">
            <h4 className="text-lg font-bold mb-2">推荐方案：{recommended.name}</h4>
            <p className="text-sm opacity-90 mb-3">
              该方案在还款速度和生活质量之间取得了最佳平衡，预计在{' '}
              <span className="font-bold">{recommended.payoffMonth}</span> 还清所有债务，
              共需要 <span className="font-bold">{recommended.totalMonths}</span> 个月。
            </p>
            <div className="grid grid-cols-3 gap-4 text-sm">
              <div className="bg-white bg-opacity-20 rounded-lg p-3">
                <div className="opacity-90">月储蓄</div>
                <div className="text-lg font-bold">¥{recommended.monthlySavings.toLocaleString()}</div>
              </div>
              <div className="bg-white bg-opacity-20 rounded-lg p-3">
                <div className="opacity-90">还款周期</div>
                <div className="text-lg font-bold">{recommended.totalMonths}个月</div>
              </div>
              <div className="bg-white bg-opacity-20 rounded-lg p-3">
                <div className="opacity-90">还清月份</div>
                <div className="text-lg font-bold">{recommended.payoffMonth}</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 方案特点说明 */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-lg shadow-md p-5 border-l-4 border-blue-500">
          <div className="flex items-center gap-3 mb-3">
            <Clock className="w-5 h-5 text-blue-600" />
            <h4 className="font-semibold text-gray-900">最快方案</h4>
          </div>
          <div className="text-sm text-gray-600 mb-2">
            {fastestPayoff.name} - {fastestPayoff.totalMonths}个月还清
          </div>
          <div className="text-xs text-gray-500">
            需要极限节省月支出，最快摆脱债务，但生活质量较低
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-5 border-l-4 border-green-500">
          <div className="flex items-center gap-3 mb-3">
            <Wallet className="w-5 h-5 text-green-600" />
            <h4 className="font-semibold text-gray-900">平衡方案</h4>
          </div>
          <div className="text-sm text-gray-600 mb-2">
            {recommended.name} - {recommended.totalMonths}个月还清
          </div>
          <div className="text-xs text-gray-500">
            在速度和舒适度之间取得平衡，最推荐的选择
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-5 border-l-4 border-purple-500">
          <div className="flex items-center gap-3 mb-3">
            <TrendingUp className="w-5 h-5 text-purple-600" />
            <h4 className="font-semibold text-gray-900">舒适方案</h4>
          </div>
          <div className="text-sm text-gray-600 mb-2">
            {lowestMonthlyExpense.name} - {lowestMonthlyExpense.totalMonths}个月还清
          </div>
          <div className="text-xs text-gray-500">
            保持较高的月支出，还款周期较长但生活质量最好
          </div>
        </div>
      </div>
    </div>
  );
}
