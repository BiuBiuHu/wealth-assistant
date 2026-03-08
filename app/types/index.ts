// 资产类型
export interface Asset {
  id: string;
  name: string;
  amount: number;
  type: 'cash' | 'stock' | 'receivable' | 'bonus' | 'other';
  availableDate?: string; // 可用日期，格式：YYYY-MM
  description?: string;
}

// 负债类型
export interface Liability {
  id: string;
  name: string;
  amount: number;
  interestRate?: number; // 年利率，%
  description?: string;
}

// 支出明细
export interface Expense {
  id: string;
  name: string;
  amount: number;
}

// 月度收支
export interface MonthlyIncomeExpense {
  monthlyIncome: number; // 月税后收入
  monthlyExpense: number; // 月支出
  expenses?: Expense[]; // 支出明细
  specialIncomes?: SpecialIncome[]; // 特殊收入
}

// 特殊收入（如年终奖）
export interface SpecialIncome {
  id: string;
  name: string;
  amount: number;
  month: string; // YYYY-MM
}

// 还款计划月度记录
export interface RepaymentMonth {
  month: string; // YYYY-MM
  startingBalance: number; // 月初负债
  payment: number; // 本月还款
  endingBalance: number; // 月末负债
  paymentSources: {
    fromCash: number;
    fromStock: number;
    fromOther: number;
  };
  cumulativePayment: number; // 累计还款
  notes?: string; // 备注
}

// 还款方案
export interface RepaymentPlan {
  name: string;
  totalDebt: number;
  totalAssets: number;
  monthlySavings: number;
  months: RepaymentMonth[];
  payoffMonth: string; // 还清月份
  totalMonths: number; // 总月数
  totalInterestPaid?: number; // 总利息支出
}

// 方案对比
export interface ScenarioComparison {
  scenarios: RepaymentPlan[];
  recommendation: string;
}
