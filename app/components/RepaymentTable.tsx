'use client';

import { RepaymentPlan } from '@/app/types';

interface RepaymentTableProps {
  plan: RepaymentPlan;
}

export default function RepaymentTable({ plan }: RepaymentTableProps) {
  return (
    <div className="bg-white rounded-2xl shadow-sm overflow-hidden border border-stone-200">
      <div className="px-8 py-5 border-b border-stone-200">
        <h3 className="text-lg font-semibold text-stone-900">{plan.name}</h3>
        <div className="mt-3 grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
          <div>
            <div className="text-stone-500 text-xs">总负债</div>
            <div className="font-semibold text-stone-900 tabular-nums">
              ¥{plan.totalDebt.toLocaleString()}
            </div>
          </div>
          <div>
            <div className="text-stone-500 text-xs">月储蓄</div>
            <div className="font-semibold tabular-nums" style={{ color: '#0F766E' }}>
              ¥{plan.monthlySavings.toLocaleString()}
            </div>
          </div>
          <div>
            <div className="text-stone-500 text-xs">还清月份</div>
            <div className="font-semibold text-emerald-600">{plan.payoffMonth}</div>
          </div>
          <div>
            <div className="text-stone-500 text-xs">总月数</div>
            <div className="font-semibold text-stone-900 tabular-nums">{plan.totalMonths}个月</div>
          </div>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-stone-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-stone-500 uppercase tracking-wider">
                月份
              </th>
              <th className="px-6 py-3 text-right text-xs font-medium text-stone-500 uppercase tracking-wider">
                月初负债
              </th>
              <th className="px-6 py-3 text-right text-xs font-medium text-stone-500 uppercase tracking-wider">
                本月还款
              </th>
              <th className="px-6 py-3 text-right text-xs font-medium text-stone-500 uppercase tracking-wider">
                月末负债
              </th>
              <th className="px-6 py-3 text-right text-xs font-medium text-stone-500 uppercase tracking-wider">
                累计还款
              </th>
              <th className="px-6 py-3 text-right text-xs font-medium text-stone-500 uppercase tracking-wider">
                进度
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-stone-500 uppercase tracking-wider">
                备注
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-stone-100">
            {plan.months.map((month, index) => {
              const progress = (month.cumulativePayment / plan.totalDebt) * 100;
              const isLastMonth = index === plan.months.length - 1;

              return (
                <tr
                  key={month.month}
                  className={isLastMonth ? 'bg-emerald-50' : index % 2 === 0 ? 'bg-white' : 'bg-stone-50'}
                >
                  <td className="px-6 py-3 whitespace-nowrap text-sm font-medium text-stone-700">
                    {month.month}
                  </td>
                  <td className="px-6 py-3 whitespace-nowrap text-sm text-right text-stone-700 tabular-nums">
                    ¥{month.startingBalance.toLocaleString()}
                  </td>
                  <td className="px-6 py-3 whitespace-nowrap text-sm text-right font-semibold tabular-nums" style={{ color: '#0F766E' }}>
                    ¥{month.payment.toLocaleString()}
                  </td>
                  <td className="px-6 py-3 whitespace-nowrap text-sm text-right text-stone-700 tabular-nums">
                    ¥{month.endingBalance.toLocaleString()}
                  </td>
                  <td className="px-6 py-3 whitespace-nowrap text-sm text-right text-stone-700 tabular-nums">
                    ¥{month.cumulativePayment.toLocaleString()}
                  </td>
                  <td className="px-6 py-3 whitespace-nowrap text-sm text-right">
                    <div className="flex items-center justify-end gap-2">
                      <div className="w-16 bg-stone-200 rounded-full h-2">
                        <div
                          className="h-2 rounded-full transition-all duration-300"
                          style={{ width: `${progress}%`, backgroundColor: '#0F766E' }}
                        />
                      </div>
                      <span className="text-xs text-stone-500 tabular-nums">{progress.toFixed(1)}%</span>
                    </div>
                  </td>
                  <td className="px-6 py-3 whitespace-nowrap text-sm text-stone-500">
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
        <div className="px-8 py-4 bg-emerald-50 border-t border-emerald-200">
          <div className="flex items-center justify-between">
            <div className="text-emerald-800 font-semibold">
              🎉 预计在 {plan.payoffMonth} 还清所有债务！
            </div>
            <div className="text-emerald-700 text-sm">
              共 {plan.totalMonths} 个月
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
