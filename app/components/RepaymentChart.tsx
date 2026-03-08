'use client';

import { RepaymentPlan } from '@/app/types';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

interface RepaymentChartProps {
  plan: RepaymentPlan;
}

export default function RepaymentChart({ plan }: RepaymentChartProps) {
  // 准备图表数据
  const chartData = plan.months.map(month => ({
    month: month.month.slice(5), // 只显示 MM
    月初负债: month.startingBalance / 10000, // 转换为万元
    本月还款: month.payment / 10000,
    月末负债: month.endingBalance / 10000,
    累计还款: month.cumulativePayment / 10000,
    进度: (month.cumulativePayment / plan.totalDebt) * 100,
  }));

  return (
    <div className="space-y-6">
      {/* 负债余额趋势图 */}
      <div className="bg-white rounded-2xl shadow-sm overflow-hidden border border-stone-200">
        <div className="px-8 py-5 border-b border-stone-200">
          <h3 className="text-lg font-semibold text-stone-900">负债余额趋势</h3>
        </div>
        <div className="p-6">
          <div role="img" aria-label={`负债余额趋势图：从 ${chartData[0]?.month || ''} 到 ${chartData[chartData.length - 1]?.month || ''}，显示负债变化趋势`}>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E7E5E4" />
                <XAxis dataKey="month" label={{ value: '月份', position: 'insideBottom', offset: -5, fill: '#78716C', style: { fontSize: 12 } }} tick={{ fill: '#78716C', fontSize: 12 }} />
                <YAxis
                  label={{ value: '金额 (万元)', angle: -90, position: 'insideLeft', fill: '#78716C', style: { fontSize: 12 } }}
                  tickFormatter={value => `¥${value}万`}
                  tick={{ fill: '#78716C', fontSize: 12 }}
                />
                <Tooltip
                  formatter={(value: any) => [`¥${Number(value).toFixed(2)}万`, '']}
                  labelFormatter={label => `月份: ${label}`}
                  contentStyle={{ backgroundColor: '#FFFFFF', border: '1px solid #E7E5E4', borderRadius: '8px' }}
                />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="月初负债"
                  stroke="#C2410C"
                  strokeWidth={2}
                  dot={false}
                  name="月初负债"
                />
                <Line
                  type="monotone"
                  dataKey="月末负债"
                  stroke="#F97316"
                  strokeWidth={2}
                  dot={{ r: 3 }}
                  name="月末负债"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* 每月还款额柱状图 */}
      <div className="bg-white rounded-2xl shadow-sm overflow-hidden border border-stone-200">
        <div className="px-8 py-5 border-b border-stone-200">
          <h3 className="text-lg font-semibold text-stone-900">每月还款额</h3>
        </div>
        <div className="p-6">
          <div role="img" aria-label={`每月还款额柱状图：显示从 ${chartData[0]?.month || ''} 到 ${chartData[chartData.length - 1]?.month || ''} 的还款金额`}>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E7E5E4" />
                <XAxis dataKey="month" label={{ value: '月份', position: 'insideBottom', offset: -5, fill: '#78716C', style: { fontSize: 12 } }} tick={{ fill: '#78716C', fontSize: 12 }} />
                <YAxis
                  label={{ value: '金额 (万元)', angle: -90, position: 'insideLeft', fill: '#78716C', style: { fontSize: 12 } }}
                  tickFormatter={value => `¥${value}万`}
                  tick={{ fill: '#78716C', fontSize: 12 }}
                />
                <Tooltip
                  formatter={(value: any) => [`¥${Number(value).toFixed(2)}万`, '']}
                  labelFormatter={label => `月份: ${label}`}
                  contentStyle={{ backgroundColor: '#FFFFFF', border: '1px solid #E7E5E4', borderRadius: '8px' }}
                />
                <Legend />
                <Bar dataKey="本月还款" fill="#0F766E" name="本月还款" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* 累计还款进度图 */}
      <div className="bg-white rounded-2xl shadow-sm overflow-hidden border border-stone-200">
        <div className="px-8 py-5 border-b border-stone-200">
          <h3 className="text-lg font-semibold text-stone-900">累计还款进度</h3>
        </div>
        <div className="p-6">
          <div role="img" aria-label={`累计还款进度图：显示从 0% 到 100% 的还款进度，预计 ${plan.totalMonths} 个月还清`}>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E7E5E4" />
                <XAxis dataKey="month" label={{ value: '月份', position: 'insideBottom', offset: -5, fill: '#78716C', style: { fontSize: 12 } }} tick={{ fill: '#78716C', fontSize: 12 }} />
                <YAxis
                  label={{ value: '进度 (%)', angle: -90, position: 'insideLeft', fill: '#78716C', style: { fontSize: 12 } }}
                  domain={[0, 100]}
                  tickFormatter={value => `${value}%`}
                  tick={{ fill: '#78716C', fontSize: 12 }}
                />
                <Tooltip
                  formatter={(value: any) => [`${Number(value).toFixed(1)}%`, '']}
                  labelFormatter={label => `月份: ${label}`}
                  contentStyle={{ backgroundColor: '#FFFFFF', border: '1px solid #E7E5E4', borderRadius: '8px' }}
                />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="进度"
                  stroke="#0F766E"
                  strokeWidth={3}
                  dot={{ r: 4, fill: '#0F766E' }}
                  activeDot={{ r: 6 }}
                  name="还款进度"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* 关键指标卡片 */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl shadow-sm p-6 border-l-4" style={{ borderLeftColor: '#C2410C' }}>
          <div className="text-xs text-stone-500 mb-1">总负债</div>
          <div className="text-2xl font-semibold text-stone-900">¥{(plan.totalDebt / 10000).toFixed(0)}万</div>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-6 border-l-4" style={{ borderLeftColor: '#0F766E' }}>
          <div className="text-xs text-stone-500 mb-1">月储蓄能力</div>
          <div className="text-2xl font-semibold" style={{ color: '#0F766E' }}>¥{(plan.monthlySavings / 10000).toFixed(1)}万</div>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-6 border-l-4" style={{ borderLeftColor: '#1E40AF' }}>
          <div className="text-xs text-stone-500 mb-1">还款周期</div>
          <div className="text-2xl font-semibold text-stone-900">{plan.totalMonths}个月</div>
        </div>
      </div>
    </div>
  );
}
