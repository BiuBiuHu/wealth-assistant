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
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-lg font-semibold mb-4 text-wrap: balance">负债余额趋势</h3>
        <div role="img" aria-label={`负债余额趋势图：从 ${chartData[0]?.month || ''} 到 ${chartData[chartData.length - 1]?.month || ''}，显示负债变化趋势`}>
          <ResponsiveContainer width="100%" height={300}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" label={{ value: '月份', position: 'insideBottom', offset: -5 }} />
            <YAxis
              label={{ value: '金额 (万元)', angle: -90, position: 'insideLeft' }}
              tickFormatter={value => `¥${value}万`}
            />
            <Tooltip
              formatter={(value: number) => [`¥${value.toFixed(2)}万`, '']}
              labelFormatter={label => `月份: ${label}`}
            />
            <Legend />
            <Line
              type="monotone"
              dataKey="月初负债"
              stroke="#ef4444"
              strokeWidth={2}
              dot={false}
              name="月初负债"
            />
            <Line
              type="monotone"
              dataKey="月末负债"
              stroke="#f97316"
              strokeWidth={2}
              dot={{ r: 3 }}
              name="月末负债"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* 每月还款额柱状图 */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-lg font-semibold mb-4">每月还款额</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" label={{ value: '月份', position: 'insideBottom', offset: -5 }} />
            <YAxis
              label={{ value: '金额 (万元)', angle: -90, position: 'insideLeft' }}
              tickFormatter={value => `¥${value}万`}
            />
            <Tooltip
              formatter={(value: number) => [`¥${value.toFixed(2)}万`, '']}
              labelFormatter={label => `月份: ${label}`}
            />
            <Legend />
            <Bar dataKey="本月还款" fill="#3b82f6" name="本月还款" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* 累计还款进度图 */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-lg font-semibold mb-4">累计还款进度</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" label={{ value: '月份', position: 'insideBottom', offset: -5 }} />
            <YAxis
              label={{ value: '进度 (%)', angle: -90, position: 'insideLeft' }}
              domain={[0, 100]}
              tickFormatter={value => `${value}%`}
            />
            <Tooltip
              formatter={(value: number) => [`${value.toFixed(1)}%`, '']}
              labelFormatter={label => `月份: ${label}`}
            />
            <Legend />
            <Line
              type="monotone"
              dataKey="进度"
              stroke="#10b981"
              strokeWidth={3}
              dot={{ r: 4 }}
              activeDot={{ r: 6 }}
              name="还款进度"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* 关键指标卡片 */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg shadow-md p-6 text-white">
          <div className="text-sm opacity-90 mb-1">总负债</div>
          <div className="text-3xl font-bold">¥{(plan.totalDebt / 10000).toFixed(0)}万</div>
        </div>
        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-lg shadow-md p-6 text-white">
          <div className="text-sm opacity-90 mb-1">月储蓄能力</div>
          <div className="text-3xl font-bold">¥{(plan.monthlySavings / 10000).toFixed(1)}万</div>
        </div>
        <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg shadow-md p-6 text-white">
          <div className="text-sm opacity-90 mb-1">还款周期</div>
          <div className="text-3xl font-bold">{plan.totalMonths}个月</div>
        </div>
      </div>
    </div>
  );
}
