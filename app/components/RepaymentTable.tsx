'use client';

import { RepaymentPlan } from '@/app/types';

interface RepaymentTableProps {
  plan: RepaymentPlan;
}

export default function RepaymentTable({ plan }: RepaymentTableProps) {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <div className="px-6 py-4 border-b border-gray-200">
        <h3 className="text-xl font-bold text-gray-900 text-wrap: balance">{plan.name}</h3>
        <div className="mt-2 grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
          <div>
            <div className="text-gray-600">总负债</div>
            <div className="font-semibold text-gray-900 tabular-nums">
              ¥{plan.totalDebt.toLocaleString()}
            </div>
          </div>
          <div>
            <div className="text-gray-600">月储蓄</div>
            <div className="font-semibold text-gray-900 tabular-nums">
              ¥{plan.monthlySavings.toLocaleString()}
            </div>
          </div>
          <div>
            <div className="text-gray-600">还清月份</div>
            <div className="font-semibold text-green-600">{plan.payoffMonth}</div>
          </div>
          <div>
            <div className="text-gray-600">总月数</div>
            <div className="font-semibold text-gray-900 tabular-nums">{plan.totalMonths}个月</div>
          </div>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                月份
              </th>
              <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                月初负债
              </th>
              <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                本月还款
              </th>
              <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                月末负债
              </th>
              <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                累计还款
              </th>
              <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                进度
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                备注
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {plan.months.map((month, index) => {
              const progress = (month.cumulativePayment / plan.totalDebt) * 100;
              const isLastMonth = index === plan.months.length - 1;

              return (
                <tr
                  key={month.month}
                  className={isLastMonth ? 'bg-green-50' : index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}
                >
                  <td className="px-4 py-3 whitespace-nowrap text-sm font-medium text-gray-900">
                    {month.month}
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap text-sm text-right text-gray-900 tabular-nums">
                    ¥{month.startingBalance.toLocaleString()}
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap text-sm text-right text-blue-600 font-semibold tabular-nums">
                    ¥{month.payment.toLocaleString()}
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap text-sm text-right text-gray-900 tabular-nums">
                    ¥{month.endingBalance.toLocaleString()}
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap text-sm text-right text-gray-900 tabular-nums">
                    ¥{month.cumulativePayment.toLocaleString()}
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap text-sm text-right">
                    <div className="flex items-center justify-end gap-2">
                      <div className="w-16 bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                          style={{ width: `${progress}%` }}
                        />
                      </div>
                      <span className="text-xs text-gray-600 tabular-nums">{progress.toFixed(1)}%</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-600">
                    {month.notes || '—'}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* 还清标志 */}
      {plan.months.length > 0 && (
        <div className="px-6 py-4 bg-green-50 border-t border-green-200">
          <div className="flex items-center justify-between">
            <div className="text-green-800 font-semibold">
              🎉 预计在 {plan.payoffMonth} 还清所有债务！
            </div>
            <div className="text-green-700 text-sm">
              共 {plan.totalMonths} 个月
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
