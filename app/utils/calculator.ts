import { Asset, Liability, MonthlyIncomeExpense, RepaymentMonth, RepaymentPlan } from '@/app/types';

/**
 * 计算还款计划
 * @param assets 资产列表
 * @param liabilities 负债列表
 * @param incomeExpense 月度收支
 * @param startMonth 开始月份，格式：YYYY-MM
 * @returns 还款计划
 */
export function calculateRepaymentPlan(
  assets: Asset[],
  liabilities: Liability[],
  incomeExpense: MonthlyIncomeExpense,
  startMonth: string
): RepaymentPlan {
  // 计算总负债
  const totalDebt = liabilities.reduce((sum, liability) => sum + liability.amount, 0);

  // 计算总资产（当前可用的）
  const totalAssets = assets
    .filter(asset => !asset.availableDate || asset.availableDate <= startMonth)
    .reduce((sum, asset) => sum + asset.amount, 0);

  // 计算月储蓄
  const monthlySavings = incomeExpense.monthlyIncome - incomeExpense.monthlyExpense;

  // 生成还款计划
  const months: RepaymentMonth[] = [];
  let currentBalance = totalDebt;
  let cumulativePayment = 0;

  // 按可用日期排序资产
  const sortedAssets = [...assets].sort((a, b) => {
    if (!a.availableDate) return -1;
    if (!b.availableDate) return 1;
    return a.availableDate.localeCompare(b.availableDate);
  });

  // 跟踪已使用的资产
  const usedAssetIds = new Set<string>();

  let currentMonth = new Date(startMonth);
  let monthIndex = 0;
  const maxMonths = 60; // 最多计算5年

  while (currentBalance > 0 && monthIndex < maxMonths) {
    const monthStr = formatDate(currentMonth);

    // 本月可用现金
    let monthlyPayment = monthlySavings;

    // 检查是否有新的资产可用
    const newlyAvailableAssets = sortedAssets.filter(asset => {
      if (usedAssetIds.has(asset.id)) return false;
      return !asset.availableDate || asset.availableDate <= monthStr;
    });

    // 添加新可用资产到本月还款
    newlyAvailableAssets.forEach(asset => {
      monthlyPayment += asset.amount;
      usedAssetIds.add(asset.id);
    });

    // 检查特殊收入（如年终奖）
    const specialIncomeThisMonth = incomeExpense.specialIncomes?.find(
      income => income.month === monthStr
    );
    if (specialIncomeThisMonth) {
      monthlyPayment += specialIncomeThisMonth.amount;
    }

    // 计算还款来源
    const fromOther = monthlyPayment - monthlySavings;
    const fromCash = Math.min(monthlySavings, monthlyPayment);
    const fromStock = Math.max(0, fromOther - newlyAvailableAssets.reduce((sum, a) => sum + a.amount, 0));

    // 执行还款
    const payment = Math.min(monthlyPayment, currentBalance);
    currentBalance -= payment;
    cumulativePayment += payment;

    // 记录本月
    months.push({
      month: monthStr,
      startingBalance: currentBalance + payment,
      payment,
      endingBalance: currentBalance,
      paymentSources: {
        fromCash,
        fromStock,
        fromOther,
      },
      cumulativePayment,
      notes: newlyAvailableAssets.length > 0
        ? `收到: ${newlyAvailableAssets.map(a => a.name).join(', ')}`
        : specialIncomeThisMonth
        ? `收到: ${specialIncomeThisMonth.name}`
        : undefined,
    });

    // 下个月
    currentMonth.setMonth(currentMonth.getMonth() + 1);
    monthIndex++;
  }

  return {
    name: '默认方案',
    totalDebt,
    totalAssets,
    monthlySavings,
    months,
    payoffMonth: formatDate(currentMonth),
    totalMonths: monthIndex,
  };
}

/**
 * 计算多个还款方案进行对比
 */
export function calculateScenarios(
  assets: Asset[],
  liabilities: Liability[],
  baseIncomeExpense: MonthlyIncomeExpense,
  startMonth: string
): RepaymentPlan[] {
  const scenarios: RepaymentPlan[] = [];

  // 方案1：保守（生活质量优先，延后使用大额资产，保留更多现金）
  const conservativeAssets = assets.map(asset => {
    if (asset.type === 'stock') {
      return { ...asset, availableDate: asset.availableDate || '2026-08' }; // 延后到8月
    }
    return asset;
  });
  scenarios.push(
    calculateRepaymentPlan(
      conservativeAssets,
      liabilities,
      { ...baseIncomeExpense, monthlyExpense: Math.min(28000, baseIncomeExpense.monthlyIncome * 0.7) },
      startMonth
    )
  );
  scenarios[scenarios.length - 1].name = '保守方案';

  // 方案2：默认（推荐）
  scenarios.push(
    calculateRepaymentPlan(
      assets,
      liabilities,
      baseIncomeExpense,
      startMonth
    )
  );
  scenarios[scenarios.length - 1].name = '推荐方案';

  // 方案3：激进（最快还清，立即变现所有资产，极低支出）
  const aggressiveAssets = assets.map(asset => {
    // 移除所有可用日期限制，让资产立即可用
    return { ...asset, availableDate: undefined };
  });
  scenarios.push(
    calculateRepaymentPlan(
      aggressiveAssets,
      liabilities,
      { ...baseIncomeExpense, monthlyExpense: Math.max(12000, baseIncomeExpense.monthlyExpense * 0.6) },
      startMonth
    )
  );
  scenarios[scenarios.length - 1].name = '激进方案';

  return scenarios;
}

/**
 * 格式化日期为 YYYY-MM
 */
function formatDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  return `${year}-${month}`;
}

/**
 * 计算剩余月数
 */
export function calculateMonthsRemaining(plan: RepaymentPlan): number {
  return plan.totalMonths;
}

/**
 * 格式化金额
 */
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('zh-CN', {
    style: 'currency',
    currency: 'CNY',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * 计算还款进度百分比
 */
export function calculateProgress(plan: RepaymentPlan, currentMonthIndex: number): number {
  if (plan.months.length === 0) return 0;
  const month = plan.months[Math.min(currentMonthIndex, plan.months.length - 1)];
  return (month.cumulativePayment / plan.totalDebt) * 100;
}
