'use client';

import { useState, useEffect } from 'react';
import { Plus, Trash2, DollarSign, Wallet, TrendingDown, Save } from 'lucide-react';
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
  { id: '1', name: '现金', amount: 320000, type: 'cash' },
  { id: '2', name: '股票', amount: 770000, type: 'stock' },
  { id: '3', name: '3月底激励', amount: 50000, type: 'bonus', availableDate: '2026-03' },
  { id: '4', name: '4月底激励', amount: 50000, type: 'bonus', availableDate: '2026-04' },
  { id: '5', name: '6月激励', amount: 50000, type: 'bonus', availableDate: '2026-06' },
  { id: '6', name: '外债回收', amount: 100000, type: 'receivable', availableDate: '2026-05' },
  { id: '7', name: '远期股票', amount: 100000, type: 'stock', availableDate: '2026-06' },
  { id: '8', name: '老婆支援', amount: 200000, type: 'other', availableDate: '2026-04' },
];

const initialLiabilities: Liability[] = [
  { id: '1', name: '总负债', amount: 2000000 },
];

const initialIncomeExpense: MonthlyIncomeExpense = {
  monthlyIncome: 41530,
  monthlyExpense: 20000,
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({ assets, liabilities, incomeExpense });
  };

  const totalAssets = assets.reduce((sum, asset) => sum + asset.amount, 0);
  const totalLiabilities = liabilities.reduce((sum, liability) => sum + liability.amount, 0);
  const monthlySavings = incomeExpense.monthlyIncome - incomeExpense.monthlyExpense;

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* 资产部分 */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <Wallet className="w-6 h-6 text-green-600" />
            资产
          </h2>
          <div className="text-sm text-gray-600">
            总计: <span className="font-semibold text-green-600">{yuanToWan(totalAssets)}万</span>
          </div>
        </div>

        <div className="space-y-3">
          {assets.map(asset => (
            <div key={asset.id} className="flex gap-3 items-start">
              <input
                type="text"
                name={`asset-name-${asset.id}`}
                value={asset.name}
                onChange={e => updateAsset(asset.id, 'name', e.target.value)}
                className="flex-1 px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="资产名称…"
                aria-label={`资产名称`}
                autoComplete="off"
              />
              <div className="flex items-center gap-1">
                <input
                  type="number"
                  name={`asset-amount-${asset.id}`}
                  inputMode="decimal"
                  value={yuanToWan(asset.amount)}
                  onChange={e => updateAsset(asset.id, 'amount', wanToYuan(Number(e.target.value)))}
                  className="w-28 px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="金额…"
                  step="0.01"
                  aria-label={`资产金额（万）`}
                  autoComplete="off"
                />
                <span className="text-sm text-gray-500 whitespace-nowrap">万</span>
              </div>
              <select
                name={`asset-type-${asset.id}`}
                value={asset.type}
                onChange={e => updateAsset(asset.id, 'type', e.target.value)}
                className="w-32 px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                aria-label={`资产类型`}
              >
                <option value="cash">现金</option>
                <option value="stock">股票</option>
                <option value="receivable">应收款</option>
                <option value="bonus">奖金</option>
                <option value="other">其他</option>
              </select>
              <input
                type="month"
                name={`asset-date-${asset.id}`}
                value={asset.availableDate || ''}
                onChange={e => updateAsset(asset.id, 'availableDate', e.target.value)}
                className="w-36 px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="可用日期…"
                aria-label={`资产可用日期`}
              />
              <button
                type="button"
                onClick={() => removeAsset(asset.id)}
                className="p-2 text-red-600 hover:bg-red-50 rounded-md"
                aria-label={`删除资产: ${asset.name}`}
              >
                <Trash2 className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
          ))}
          <button
            type="button"
            onClick={addAsset}
            className="w-full py-2 border-2 border-dashed border-gray-300 rounded-md text-gray-600 hover:border-blue-500 hover:text-blue-500 transition flex items-center justify-center gap-2"
          >
            <Plus className="w-4 h-4" />
            添加资产
          </button>
        </div>
      </div>

      {/* 负债部分 */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <TrendingDown className="w-6 h-6 text-red-600" />
            负债
          </h2>
          <div className="text-sm text-gray-600">
            总计: <span className="font-semibold text-red-600">{yuanToWan(totalLiabilities)}万</span>
          </div>
        </div>

        <div className="space-y-3">
          {liabilities.map(liability => (
            <div key={liability.id} className="flex gap-3 items-start">
              <input
                type="text"
                name={`liability-name-${liability.id}`}
                value={liability.name}
                onChange={e => updateLiability(liability.id, 'name', e.target.value)}
                className="flex-1 px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="负债名称…"
                aria-label={`负债名称`}
                autoComplete="off"
              />
              <div className="flex items-center gap-1">
                <input
                  type="number"
                  name={`liability-amount-${liability.id}`}
                  inputMode="decimal"
                  value={yuanToWan(liability.amount)}
                  onChange={e => updateLiability(liability.id, 'amount', wanToYuan(Number(e.target.value)))}
                  className="w-28 px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="金额…"
                  step="0.01"
                  aria-label={`负债金额（万）`}
                  autoComplete="off"
                />
                <span className="text-sm text-gray-500 whitespace-nowrap">万</span>
              </div>
              <input
                type="number"
                name={`liability-rate-${liability.id}`}
                inputMode="decimal"
                value={liability.interestRate || ''}
                onChange={e => updateLiability(liability.id, 'interestRate', Number(e.target.value))}
                className="w-32 px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="年利率%…"
                step="0.1"
                aria-label={`负债年利率`}
                autoComplete="off"
              />
              <button
                type="button"
                onClick={() => removeLiability(liability.id)}
                className="p-2 text-red-600 hover:bg-red-50 rounded-md"
                aria-label={`删除负债: ${liability.name}`}
              >
                <Trash2 className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
          ))}
          <button
            type="button"
            onClick={addLiability}
            className="w-full py-2 border-2 border-dashed border-gray-300 rounded-md text-gray-600 hover:border-blue-500 hover:text-blue-500 transition flex items-center justify-center gap-2"
          >
            <Plus className="w-4 h-4" />
            添加负债
          </button>
        </div>
      </div>

      {/* 月度收支部分 */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-bold flex items-center gap-2 mb-4">
          <DollarSign className="w-6 h-6 text-blue-600" />
          月度收支
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <div>
            <label htmlFor="monthly-income" className="block text-sm font-medium text-gray-700 mb-2">
              月税后收入
            </label>
            <input
              id="monthly-income"
              type="number"
              name="monthlyIncome"
              inputMode="decimal"
              value={incomeExpense.monthlyIncome}
              onChange={e =>
                setIncomeExpense({ ...incomeExpense, monthlyIncome: Number(e.target.value) })
              }
              className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="月税后收入金额…"
              autoComplete="off"
            />
          </div>
          <div>
            <label htmlFor="monthly-expense" className="block text-sm font-medium text-gray-700 mb-2">
              月支出
            </label>
            <input
              id="monthly-expense"
              type="number"
              name="monthlyExpense"
              inputMode="decimal"
              value={incomeExpense.monthlyExpense}
              onChange={e =>
                setIncomeExpense({ ...incomeExpense, monthlyExpense: Number(e.target.value) })
              }
              className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="月支出金额…"
              autoComplete="off"
            />
          </div>
        </div>

        <div className="bg-blue-50 rounded-md p-3 mb-4">
          <div className="text-sm text-gray-600">月储蓄能力</div>
          <div className="text-2xl font-bold text-blue-600">
            ¥{monthlySavings.toLocaleString()}
          </div>
        </div>

        {/* 特殊收入 */}
        <div className="mt-6">
          <h3 className="text-lg font-semibold mb-3">特殊收入</h3>
          <div className="space-y-3">
            {incomeExpense.specialIncomes?.map(income => (
              <div key={income.id} className="flex gap-3 items-start">
                <input
                  type="text"
                  name={`income-name-${income.id}`}
                  value={income.name}
                  onChange={e => updateSpecialIncome(income.id, 'name', e.target.value)}
                  className="flex-1 px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="收入名称…"
                  aria-label={`收入名称`}
                  autoComplete="off"
                />
                <div className="flex items-center gap-1">
                  <input
                    type="number"
                    name={`income-amount-${income.id}`}
                    inputMode="decimal"
                    value={yuanToWan(income.amount)}
                    onChange={e => updateSpecialIncome(income.id, 'amount', wanToYuan(Number(e.target.value)))}
                    className="w-28 px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="金额…"
                    step="0.01"
                    aria-label={`收入金额（万）`}
                    autoComplete="off"
                  />
                  <span className="text-sm text-gray-500 whitespace-nowrap">万</span>
                </div>
                <input
                  type="month"
                  name={`income-month-${income.id}`}
                  value={income.month}
                  onChange={e => updateSpecialIncome(income.id, 'month', e.target.value)}
                  className="w-36 px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  aria-label={`收入月份`}
                />
                <button
                  type="button"
                  onClick={() => removeSpecialIncome(income.id)}
                  className="p-2 text-red-600 hover:bg-red-50 rounded-md"
                  aria-label={`删除特殊收入: ${income.name}`}
                >
                  <Trash2 className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>
            ))}
            <button
              type="button"
              onClick={addSpecialIncome}
              className="w-full py-2 border-2 border-dashed border-gray-300 rounded-md text-gray-600 hover:border-blue-500 hover:text-blue-500 transition flex items-center justify-center gap-2"
            >
              <Plus className="w-4 h-4" />
              添加特殊收入
            </button>
          </div>
        </div>
      </div>

      {/* 净资产概览 */}
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg shadow-md p-6 text-white">
        <h3 className="text-lg font-semibold mb-3">净资产概览</h3>
        <div className="grid grid-cols-3 gap-4">
          <div>
            <div className="text-sm opacity-90">总资产</div>
            <div className="text-2xl font-bold">{yuanToWan(totalAssets)}万</div>
          </div>
          <div>
            <div className="text-sm opacity-90">总负债</div>
            <div className="text-2xl font-bold">{yuanToWan(totalLiabilities)}万</div>
          </div>
          <div>
            <div className="text-sm opacity-90">净资产</div>
            <div className={`text-2xl font-bold ${totalAssets - totalLiabilities >= 0 ? 'text-green-300' : 'text-red-300'}`}>
              {yuanToWan(totalAssets - totalLiabilities)}万
            </div>
          </div>
        </div>
      </div>

      {/* 自动保存提示和清除按钮 */}
      <div className="flex items-center justify-between bg-blue-50 rounded-lg p-4">
        <div className="flex items-center gap-2 text-sm text-blue-700">
          <Save className="w-4 h-4" />
          <span>数据已自动保存到浏览器</span>
        </div>
        <button
          type="button"
          onClick={handleClearData}
          className="px-4 py-2 text-sm text-red-600 hover:bg-red-50 rounded-md transition"
        >
          清除所有数据
        </button>
      </div>

      {/* 提交按钮 */}
      <button
        type="submit"
        className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition shadow-md"
      >
        计算还款计划
      </button>
    </form>
  );
}
