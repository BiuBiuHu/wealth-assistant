'use client';

import { useState, useEffect } from 'react';
import { Plus, Trash2, Calendar } from 'lucide-react';
import { Asset, Liability, MonthlyIncomeExpense, SpecialIncome } from '@/app/types';

interface InputFormProps {
  onSubmit: (data: {
    assets: Asset[];
    liabilities: Liability[];
    incomeExpense: MonthlyIncomeExpense;
  }) => void;
}

// 简单的 ID 生成器
let nextId = 100;
const generateId = () => `${nextId++}`;

// 初始数据（组件外部常量，SSR/CSR 一致）
const initialAssets: Asset[] = [
  { id: '1', name: '现金及存款', amount: 320000, type: 'cash' },
  { id: '2', name: '股票投资', amount: 770000, type: 'stock' },
  { id: '3', name: '其他资产', amount: 550000, type: 'other' },
];

const initialLiabilities: Liability[] = [
  { id: '1', name: '房屋贷款', amount: 1800000 },
  { id: '2', name: '其他负债', amount: 200000 },
];

const initialIncomeExpense: MonthlyIncomeExpense = {
  monthlyIncome: 41530,
  monthlyExpense: 20000,
  expenses: [
    { id: 'e1', name: '房贷还款', amount: 12000 },
    { id: 'e2', name: '生活费', amount: 8000 },
  ],
  specialIncomes: [
    { id: '1', name: '年终奖', amount: 400000, month: '2027-01' },
  ],
};

export default function InputForm({ onSubmit }: InputFormProps) {
  const [assets, setAssets] = useState<Asset[]>(initialAssets);
  const [liabilities, setLiabilities] = useState<Liability[]>(initialLiabilities);
  const [incomeExpense, setIncomeExpense] = useState<MonthlyIncomeExpense>(initialIncomeExpense);
  const [isClient, setIsClient] = useState(false);

  // 从 localStorage 加载数据
  useEffect(() => {
    setIsClient(true);
    const savedAssets = localStorage.getItem('assets');
    const savedLiabilities = localStorage.getItem('liabilities');
    const savedIncomeExpense = localStorage.getItem('incomeExpense');

    if (savedAssets) setAssets(JSON.parse(savedAssets));
    if (savedLiabilities) setLiabilities(JSON.parse(savedLiabilities));
    if (savedIncomeExpense) setIncomeExpense(JSON.parse(savedIncomeExpense));
  }, []);

  // 保存数据到 localStorage
  useEffect(() => {
    if (isClient) {
      localStorage.setItem('assets', JSON.stringify(assets));
      localStorage.setItem('liabilities', JSON.stringify(liabilities));
      localStorage.setItem('incomeExpense', JSON.stringify(incomeExpense));
    }
  }, [assets, liabilities, incomeExpense, isClient]);

  // 离开页面警告（防止数据丢失）
  useEffect(() => {
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      const hasUnsavedChanges =
        JSON.stringify(assets) !== JSON.stringify(initialAssets) ||
        JSON.stringify(liabilities) !== JSON.stringify(initialLiabilities) ||
        JSON.stringify(incomeExpense) !== JSON.stringify(initialIncomeExpense);

      if (hasUnsavedChanges) {
        e.preventDefault();
        e.returnValue = '';
      }
    };

    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [assets, liabilities, incomeExpense]);

  const addAsset = () => {
    setAssets(prevAssets => [
      ...prevAssets,
      {
        id: generateId(),
        name: '新资产',
        amount: 0,
        type: 'other',
      },
    ]);
  };

  const updateAsset = (id: string, field: keyof Asset, value: any) => {
    setAssets(prevAssets => prevAssets.map(asset => (asset.id === id ? { ...asset, [field]: value } : asset)));
  };

  const removeAsset = (id: string) => {
    setAssets(prevAssets => prevAssets.filter(asset => asset.id !== id));
  };

  const addLiability = () => {
    setLiabilities(prevLiabilities => [
      ...prevLiabilities,
      { id: generateId(), name: '新负债', amount: 0 },
    ]);
  };

  const updateLiability = (id: string, field: keyof Liability, value: any) => {
    setLiabilities(prevLiabilities =>
      prevLiabilities.map(liability =>
        liability.id === id ? { ...liability, [field]: value } : liability
      )
    );
  };

  const removeLiability = (id: string) => {
    setLiabilities(prevLiabilities => prevLiabilities.filter(liability => liability.id !== id));
  };

  // 辅助函数：元转万（用于显示）
  const yuanToWan = (yuan: number) => (yuan / 10000).toFixed(2);

  // 辅助函数：万转元（用于保存）
  const wanToYuan = (wan: number) => Math.round(wan * 10000);

  // 清除所有数据
  const handleClearData = () => {
    if (confirm('确定要清除所有数据吗？这将恢复到初始状态。')) {
      setAssets(initialAssets);
      setLiabilities(initialLiabilities);
      setIncomeExpense(initialIncomeExpense);
      localStorage.removeItem('assets');
      localStorage.removeItem('liabilities');
      localStorage.removeItem('incomeExpense');
    }
  };

  const addSpecialIncome = () => {
    const now = new Date();
    const currentMonth = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;

    setIncomeExpense(prevExpense => ({
      ...prevExpense,
      specialIncomes: [
        ...(prevExpense.specialIncomes || []),
        {
          id: generateId(),
          name: '特殊收入',
          amount: 0,
          month: currentMonth,
        },
      ],
    }));
  };

  const updateSpecialIncome = (id: string, field: keyof SpecialIncome, value: any) => {
    setIncomeExpense(prevExpense => ({
      ...prevExpense,
      specialIncomes: prevExpense.specialIncomes?.map(income =>
        income.id === id ? { ...income, [field]: value } : income
      ),
    }));
  };

  const removeSpecialIncome = (id: string) => {
    setIncomeExpense(prevExpense => ({
      ...prevExpense,
      specialIncomes: prevExpense.specialIncomes?.filter(income => income.id !== id),
    }));
  };

  // 新增：添加支出项
  const addExpense = () => {
    setIncomeExpense(prevExpense => ({
      ...prevExpense,
      expenses: [
        ...(prevExpense.expenses || []),
        { id: generateId(), name: '新支出', amount: 0 },
      ],
    }));
  };

  // 更新支出项
  const updateExpense = (id: string, field: keyof { name: string; amount: number }, value: any) => {
    setIncomeExpense(prevExpense => ({
      ...prevExpense,
      expenses: prevExpense.expenses?.map(exp =>
        exp.id === id ? { ...exp, [field]: value } : exp
      ),
    }));
  };

  // 删除支出项
  const removeExpense = (id: string) => {
    setIncomeExpense(prevExpense => ({
      ...prevExpense,
      expenses: prevExpense.expenses?.filter(exp => exp.id !== id),
    }));
  };

  // 计算支出总额
  const totalExpenses = (incomeExpense.expenses || []).reduce((sum, exp) => sum + exp.amount, 0);
  // 更新月支出总额
  useEffect(() => {
    setIncomeExpense(prev => ({ ...prev, monthlyExpense: totalExpenses }));
  }, [totalExpenses]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({ assets, liabilities, incomeExpense });
  };

  const totalAssets = assets.reduce((sum, asset) => sum + asset.amount, 0);
  const totalLiabilities = liabilities.reduce((sum, liability) => sum + liability.amount, 0);
  const monthlySavings = incomeExpense.monthlyIncome - incomeExpense.monthlyExpense;

  // 资产类型配置
  const assetTypeConfig = {
    cash: { color: '#0F766E', label: '流动资产' },
    stock: { color: '#1E40AF', label: '权益资产' },
    receivable: { color: '#78716C', label: '应收款' },
    bonus: { color: '#78716C', label: '奖金' },
    other: { color: '#78716C', label: '固定资产' },
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* 左右两栏布局 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* 左栏：资产 */}
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden border border-stone-200">
          {/* 资产头部 */}
          <div className="px-8 space-y-4 pt-8 pb-6">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold uppercase tracking-wider" style={{ color: '#44403C', letterSpacing: '0.1em' }}>资产</h2>
              <div className="text-2xl font-semibold tabular-nums" style={{ color: '#0F766E' }}>
                ¥{yuanToWan(totalAssets)}万
              </div>
            </div>
            <div className="h-px" style={{ backgroundColor: '#E7E5E4' }} />
          </div>

          {/* 资产列表 */}
          <div className="p-6">
            <div className="space-y-3">
              {assets.map(asset => {
                const config = assetTypeConfig[asset.type] || assetTypeConfig.other;
                return (
                  <div
                    key={asset.id}
                    className="group flex items-center justify-between gap-4 py-0 px-4 h-14 rounded-xl hover:shadow-sm transition cursor-pointer"
                    style={{ backgroundColor: '#F5F5F4' }}
                    onClick={() => document.getElementById(`asset-amount-${asset.id}`)?.focus()}
                  >
                    {/* 图标 */}
                    <div
                      className="w-9 h-9 rounded-full flex-shrink-0"
                      style={{ backgroundColor: config.color }}
                    />

                    {/* 信息 */}
                    <div className="flex-1 min-w-0 flex flex-col justify-center" style={{ gap: '2px' }}>
                      <div className="text-base font-medium" style={{ color: '#1C1917' }}>{asset.name}</div>
                      <div className="text-xs" style={{ color: '#78716C' }}>{config.label}</div>
                    </div>

                    {/* 金额输入 */}
                    <input
                      id={`asset-amount-${asset.id}`}
                      type="number"
                      inputMode="decimal"
                      value={yuanToWan(asset.amount)}
                      onChange={e => updateAsset(asset.id, 'amount', wanToYuan(Number(e.target.value)))}
                      className="w-24 bg-transparent border-none focus:outline-none text-base font-semibold tabular-nums text-right"
                      style={{ color: config.color }}
                      step="0.01"
                      onClick={e => e.stopPropagation()}
                    />

                    {/* 编辑控件（hover时显示） */}
                    <div className="hidden group-hover:flex items-center gap-2">
                      <select
                        value={asset.type}
                        onChange={e => updateAsset(asset.id, 'type', e.target.value)}
                        className="px-2 py-1 bg-white border border-stone-200 rounded text-xs text-stone-600 focus:outline-none focus:ring-1 focus:ring-emerald-600"
                        onClick={e => e.stopPropagation()}
                      >
                        <option value="cash">流动资产</option>
                        <option value="stock">权益资产</option>
                        <option value="receivable">应收款</option>
                        <option value="bonus">奖金</option>
                        <option value="other">固定资产</option>
                      </select>
                      <button
                        type="button"
                        onClick={(e) => { e.stopPropagation(); removeAsset(asset.id); }}
                        className="p-1.5 text-stone-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* 添加资产按钮 */}
            <button
              type="button"
              onClick={addAsset}
              className="w-full mt-4 h-12 border rounded-xl text-stone-500 hover:border-stone-300 hover:text-stone-700 transition flex items-center justify-center gap-2 font-medium text-sm"
              style={{ borderColor: '#D6D3D1', borderWidth: '1.5px' }}
            >
              <Plus className="w-4 h-4" />
              添加资产
            </button>
          </div>
        </div>

        {/* 右栏：负债 + 收支 */}
        <div className="space-y-8">
          {/* 负债卡片 */}
          <div className="bg-white rounded-2xl shadow-sm overflow-hidden border border-stone-200">
            {/* 负债头部 */}
            <div className="px-8 space-y-4 pt-8 pb-6">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-semibold uppercase tracking-wider" style={{ color: '#44403C', letterSpacing: '0.1em' }}>负债</h2>
                <div className="text-2xl font-semibold tabular-nums" style={{ color: '#C2410C' }}>
                  ¥{yuanToWan(totalLiabilities)}万
                </div>
              </div>
              <div className="h-px" style={{ backgroundColor: '#E7E5E4' }} />
            </div>

            {/* 负债列表 */}
            <div className="p-6">
              <div className="space-y-3">
                {liabilities.map((liability, index) => (
                  <div
                    key={liability.id}
                    className="group flex items-center justify-between gap-4 py-0 px-4 h-14 rounded-xl hover:shadow-sm transition cursor-pointer"
                    style={{ backgroundColor: '#F5F5F4' }}
                    onClick={() => document.getElementById(`liability-name-${liability.id}`)?.focus()}
                  >
                    {/* 图标 */}
                    <div className="w-9 h-9 rounded-full flex-shrink-0" style={{ backgroundColor: '#C2410C' }} />

                    {/* 信息 */}
                    <div className="flex-1 min-w-0 flex flex-col justify-center" style={{ gap: '2px' }}>
                      <input
                        id={`liability-name-${liability.id}`}
                        type="text"
                        value={liability.name}
                        onChange={e => updateLiability(liability.id, 'name', e.target.value)}
                        className="w-full bg-transparent border-none focus:outline-none text-base font-medium p-0"
                        style={{ color: '#1C1917' }}
                        onClick={e => e.stopPropagation()}
                      />
                      <div className="text-xs" style={{ color: '#78716C' }}>{index === 0 ? '房贷' : '消费贷'}</div>
                    </div>

                    {/* 金额 */}
                    <input
                      id={`liability-amount-${liability.id}`}
                      type="number"
                      inputMode="decimal"
                      value={yuanToWan(liability.amount)}
                      onChange={e => updateLiability(liability.id, 'amount', wanToYuan(Number(e.target.value)))}
                      className="w-24 bg-transparent border-none focus:outline-none text-base font-semibold tabular-nums text-right"
                      style={{ color: '#C2410C' }}
                      step="0.01"
                      onClick={e => e.stopPropagation()}
                    />

                    {/* 删除按钮（hover时显示） */}
                    <button
                      type="button"
                      onClick={(e) => { e.stopPropagation(); removeLiability(liability.id); }}
                      className="hidden group-hover:block p-1.5 text-stone-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>

              {/* 添加负债按钮 */}
              <button
                type="button"
                onClick={addLiability}
                className="w-full mt-4 h-12 border-2 rounded-xl text-stone-500 hover:border-stone-300 hover:text-stone-700 transition flex items-center justify-center gap-2 font-medium text-sm"
                style={{ borderColor: '#D6D3D1' }}
              >
                <Plus className="w-4 h-4" />
                添加负债
              </button>
            </div>
          </div>

          {/* 收支卡片 */}
          <div className="bg-white rounded-2xl shadow-sm overflow-hidden border border-stone-200">
            {/* 收支头部 */}
            <div className="px-8 space-y-4 pt-8 pb-6">
              <h2 className="text-sm font-semibold uppercase tracking-wider" style={{ color: '#44403C', letterSpacing: '0.1em' }}>月度收支</h2>
              <div className="h-px" style={{ backgroundColor: '#E7E5E4' }} />
            </div>

            <div className="p-8 space-y-6">
              {/* 储蓄卡片 */}
              <div className="flex items-center justify-between p-5 rounded-xl border" style={{ backgroundColor: '#F0FDFA', borderColor: '#0F766E30' }}>
                <div className="space-y-1">
                  <div className="text-sm font-medium" style={{ color: '#0F766E' }}>月储蓄能力</div>
                  <div className="text-xs text-stone-500">储蓄率 {((monthlySavings / incomeExpense.monthlyIncome) * 100).toFixed(1)}%</div>
                </div>
                <div className="text-2xl font-semibold tabular-nums" style={{ color: '#0F766E' }}>
                  ¥{monthlySavings.toLocaleString()}
                </div>
              </div>

              {/* 月收入 */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-stone-500">月收入</span>
                  <span className="text-xl font-semibold tabular-nums" style={{ color: '#0F766E' }}>
                    ¥{incomeExpense.monthlyIncome.toLocaleString()}
                  </span>
                </div>
              </div>

              {/* 月支出 */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-stone-500">月支出</span>
                  <span className="text-xl font-semibold tabular-nums" style={{ color: '#C2410C' }}>
                    ¥{incomeExpense.monthlyExpense.toLocaleString()}
                  </span>
                </div>

                {/* 支出明细 */}
                <div className="mt-3 space-y-2">
                  {(incomeExpense.expenses || []).map(expense => (
                    <div
                      key={expense.id}
                      className="group flex items-center justify-between gap-2 py-0 px-3 h-10 rounded-lg"
                      style={{ backgroundColor: '#FEF3F7' }}
                    >
                      <input
                        type="text"
                        value={expense.name}
                        onChange={e => updateExpense(expense.id, 'name', e.target.value)}
                        className="flex-1 bg-transparent border-none focus:outline-none text-sm p-0"
                        style={{ color: '#1C1917' }}
                      />
                      <div className="flex items-center gap-2">
                        <input
                          type="number"
                          inputMode="decimal"
                          value={expense.amount}
                          onChange={e => updateExpense(expense.id, 'amount', Number(e.target.value))}
                          className="w-20 bg-transparent border-none focus:outline-none text-right text-sm font-medium tabular-nums p-0"
                          style={{ color: '#C2410C' }}
                        />
                        <button
                          type="button"
                          onClick={() => removeExpense(expense.id)}
                          className="hidden group-hover:block p-1 text-stone-400 hover:text-red-600"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={addExpense}
                    className="w-full h-9 border rounded-lg text-stone-500 hover:bg-stone-50 transition flex items-center justify-center gap-1 text-xs"
                    style={{ borderColor: '#D6D3D1' }}
                  >
                    <Plus className="w-3 h-3" />
                    添加支出项
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* 净资产卡片 */}
          <div className="rounded-2xl border overflow-hidden" style={{ backgroundColor: '#F0FDFA', borderColor: '#0F766E20' }}>
            <div className="px-8 py-6 border-b" style={{ borderColor: '#0F766E20' }}>
              <h3 className="text-sm font-semibold uppercase tracking-wider" style={{ color: '#0F766E' }}>净资产</h3>
            </div>
            <div className="p-8">
              <div className="space-y-6">
                {/* 总资产 */}
                <div className="flex items-center justify-between">
                  <span className="text-sm text-stone-600">总资产</span>
                  <span className="text-xl font-semibold tabular-nums" style={{ color: '#34D399' }}>
                    {yuanToWan(totalAssets)}万
                  </span>
                </div>
                {/* 总负债 */}
                <div className="flex items-center justify-between">
                  <span className="text-sm text-stone-600">总负债</span>
                  <span className="text-xl font-semibold tabular-nums" style={{ color: '#F87171' }}>
                    {yuanToWan(totalLiabilities)}万
                  </span>
                </div>
                {/* 分隔线 */}
                <div className="h-px" style={{ backgroundColor: '#CCFBF1' }} />
                {/* 净资产 */}
                <div className="flex items-center justify-between">
                  <span className="text-base font-semibold text-stone-900">净资产</span>
                  <span className="text-3xl font-semibold tabular-nums text-stone-900">
                    {yuanToWan(totalAssets - totalLiabilities)}万
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 操作栏 */}
      <div className="flex flex-wrap items-center gap-4">
        {/* 自动保存提示 */}
        <div className="flex items-center gap-2 text-xs rounded-lg px-4 py-2.5" style={{ backgroundColor: '#F5F5F4', color: '#78716C' }}>
          <div className="w-3.5 h-3.5 rounded-full" style={{ backgroundColor: '#0F766E' }} />
          <span>已自动保存</span>
        </div>

        <div className="flex-1" />

        {/* 清除按钮 */}
        <button
          type="button"
          onClick={handleClearData}
          className="h-12 px-6 text-sm text-stone-500 hover:bg-stone-50 rounded-xl transition font-medium border"
          style={{ borderColor: '#D6D3D1' }}
        >
          清除数据
        </button>

        {/* 计算按钮 */}
        <button
          type="submit"
          className="h-11 px-6 rounded-xl font-semibold text-sm border-2 transition hover:bg-stone-50"
          style={{ backgroundColor: '#F5F5F4', borderColor: '#0F766E', color: '#0F766E' }}
        >
          生成还款计划
        </button>
      </div>
    </form>
  );
}
