# 财富助手应用 - UI 审查报告

根据 [Vercel Web Interface Guidelines](https://github.com/vercel-labs/web-interface-guidelines) 进行审查

---

## 评分概览

| 文件 | 问题数 | 优先级 | 状态 |
|------|--------|--------|------|
| InputForm.tsx | 12 | 高 | ⚠️ 需要优化 |
| RepaymentTable.tsx | 4 | 中 | ⚠️ 建议优化 |
| RepaymentChart.tsx | 2 | 低 | ✓ 良好 |
| ScenarioComparison.tsx | 3 | 中 | ⚠️ 建议优化 |

---

## 详细问题清单

### 1. InputForm.tsx

#### 无障碍性 (Accessibility)

**app/components/InputForm.tsx:187-193** - 输入框缺少 `<label>` 关联
```typescript
// ❌ 当前代码
<input
  type="text"
  value={asset.name}
  onChange={e => updateAsset(asset.id, 'name', e.target.value)}
  className="..."
  placeholder="资产名称"
/>

// ✅ 应该改为
<label htmlFor={`asset-name-${asset.id}`} className="sr-only">
  资产名称
</label>
<input
  id={`asset-name-${asset.id}`}
  type="text"
  name="assetName"
  value={asset.name}
  onChange={e => updateAsset(asset.id, 'name', e.target.value)}
  className="..."
  placeholder="资产名称…"
  autoComplete="off"
/>
```

**app/components/InputForm.tsx:195-203** - 数字输入框缺少 `inputmode`
```typescript
// ❌ 当前代码
<input
  type="number"
  value={yuanToWan(asset.amount)}
  onChange={e => updateAsset(asset.id, 'amount', wanToYuan(Number(e.target.value)))}
  className="..."
  placeholder="金额"
  step="0.01"
/>

// ✅ 应该改为
<input
  type="number"
  name="assetAmount"
  inputMode="decimal"
  value={yuanToWan(asset.amount)}
  onChange={e => updateAsset(asset.id, 'amount', wanToYuan(Number(e.target.value)))}
  className="..."
  placeholder="金额…"
  step="0.01"
  autoComplete="off"
/>
```

**app/components/InputForm.tsx:223-229** - 图标按钮缺少 `aria-label`
```typescript
// ❌ 当前代码
<button
  type="button"
  onClick={() => removeAsset(asset.id)}
  className="p-2 text-red-600 hover:bg-red-50 rounded-md"
>
  <Trash2 className="w-5 h-5" />
</button>

// ✅ 应该改为
<button
  type="button"
  onClick={() => removeAsset(asset.id)}
  className="p-2 text-red-600 hover:bg-red-50 rounded-md"
  aria-label={`删除 ${asset.name}`}
>
  <Trash2 className="w-5 h-5" aria-hidden="true" />
</button>
```

**app/components/InputForm.tsx:313-323** - 标签未关联到输入框
```typescript
// ❌ 当前代码
<label className="block text-sm font-medium text-gray-700 mb-2">
  月税后收入
</label>
<input
  type="number"
  value={incomeExpense.monthlyIncome}
  onChange={e =>
    setIncomeExpense({ ...incomeExpense, monthlyIncome: Number(e.target.value) })
  }
  className="..."
/>

// ✅ 应该改为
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
  className="..."
  autoComplete="off"
/>
```

#### 表单 (Forms)

**app/components/InputForm.tsx:缺失** - 缺少离开页面的警告
```typescript
// ✅ 建议添加
useEffect(() => {
  const handleBeforeUnload = (e: BeforeUnloadEvent) => {
    const hasUnsavedChanges =
      JSON.stringify(assets) !== JSON.stringify(initialAssets) ||
      JSON.stringify(liabilities) !== JSON.stringify(initialLiabilities);

    if (hasUnsavedChanges) {
      e.preventDefault();
      e.returnValue = '';
    }
  };

  window.addEventListener('beforeunload', handleBeforeUnload);
  return () => window.removeEventListener('beforeunload', handleBeforeUnload);
}, [assets, liabilities]);
```

#### 排版 (Typography)

**app/components/InputForm.tsx:192** - 占位符应该使用 `…` 而不是 `...`
```typescript
// ❌ placeholder="资产名称"
// ✅ placeholder="资产名称…"

所有占位符都需要在末尾添加 `…`：
- "资产名称" → "资产名称…"
- "金额" → "金额…"
- "可用日期" → "可用日期…"
```

---

### 2. RepaymentTable.tsx

#### 排版 (Typography)

**app/components/RepaymentTable.tsx:78-89** - 数字列缺少等宽数字格式
```typescript
// ❌ 当前代码
<td className="px-4 py-3 whitespace-nowrap text-sm text-right text-gray-900">
  ¥{month.startingBalance.toLocaleString()}
</td>

// ✅ 应该改为
<td className="px-4 py-3 whitespace-nowrap text-sm text-right text-gray-900 font-variant-numeric: tabular-nums">
  ¥{month.startingBalance.toLocaleString()}
</td>
```

**app/components/RepaymentTable.tsx:102** - 使用错误的省略号
```typescript
// ❌ 当前代码
{month.notes || '-'}

// ✅ 应该改为
{month.notes || '—'}
```

**app/components/RepaymentTable.tsx:13** - 标题应该使用 `text-wrap: balance`
```typescript
// ❌ 当前代码
<h3 className="text-xl font-bold text-gray-900">{plan.name}</h3>

// ✅ 应该改为
<h3 className="text-xl font-bold text-gray-900 text-wrap: balance">{plan.name}</h3>
```

---

### 3. RepaymentChart.tsx

#### 性能 (Performance)

**app/components/RepaymentChart.tsx:全图** - 图表数据没有虚拟化
- 如果数据超过 50 个月，建议使用虚拟化或分页
- 当前情况良好（最多 60 个月）

#### 无障碍性 (Accessibility)

**app/components/RepaymentChart.tsx:36-68** - 图表缺少 aria-label
```typescript
// ✅ 建议添加
<div
  className="bg-white rounded-lg shadow-md p-6"
  role="img"
  aria-label="负债余额趋势图，显示从 {chartData[0].month} 到 {chartData[chartData.length - 1].month} 的负债变化"
>
```

---

### 4. ScenarioComparison.tsx

#### 无障碍性 (Accessibility)

**app/components/ScenarioComparison.tsx:100-113** - 星星评分缺少 aria-label
```typescript
// ❌ 当前代码
<div className="flex items-center justify-center">
  {Array.from({ length: 5 }).map((_, i) => (
    <svg ...>...</svg>
  ))}
</div>

// ✅ 应该改为
<div
  className="flex items-center justify-center"
  role="img"
  aria-label={`${scenario.name} 推荐度：${isRecommended ? 5 : isFastest ? 4 : 3} 星`}
>
  {Array.from({ length: 5 }).map((_, i) => (
    <svg ...>...</svg>
  ))}
</div>
```

#### 排版 (Typography)

**app/components/ScenarioComparison.tsx:170** - 描述文本缺少平衡换行
```typescript
// ✅ 建议添加
<h4 className="font-semibold text-gray-900 text-wrap: balance">最快方案</h4>
```

---

## 优先修复建议

### 🔴 高优先级（影响无障碍性）

1. **所有图标按钮添加 `aria-label`** - 屏幕阅读器用户无法理解
2. **所有输入框添加关联的 `<label>`** - 违反无障碍性标准
3. **数字输入框添加 `inputmode="decimal"`** - 移动端键盘体验

### 🟡 中优先级（影响体验）

4. **添加离开页面警告** - 防止数据丢失
5. **数字列使用 `tabular-nums`** - 提升表格可读性
6. **占位符使用 `…`** - 符合排版规范

### 🟢 低优先级（优化细节）

7. **图表添加 aria-label** - 增强无障碍性
8. **标题使用 `text-wrap: balance`** - 防止孤行
9. **省略号使用 `—`** - 符合排版规范

---

## 快速修复命令

想要我帮你自动修复这些问题吗？我可以：

1. ✅ 修复所有高优先级问题（无障碍性）
2. ✅ 修复中优先级问题（用户体验）
3. ✅ 生成符合 Web Guidelines 的最佳实践代码

只需要回复："帮我修复" 或 "修复高优先级问题"
