import { RepaymentPlan } from '@/app/types';
import * as XLSX from 'xlsx';
import jsPDF from 'jspdf';
import { formatCurrency } from './calculator';

/**
 * 导出还款计划为Excel
 */
export function exportToExcel(plan: RepaymentPlan, filename: string = '还款计划.xlsx') {
  // 准备数据
  const data = plan.months.map(month => ({
    '月份': month.month,
    '月初负债': month.startingBalance,
    '本月还款': month.payment,
    '月末负债': month.endingBalance,
    '累计还款': month.cumulativePayment,
    '进度%': ((month.cumulativePayment / plan.totalDebt) * 100).toFixed(2) + '%',
    '备注': month.notes || '',
  }));

  // 创建工作簿
  const wb = XLSX.utils.book_new();

  // 创建工作表
  const ws = XLSX.utils.json_to_sheet(data);

  // 设置列宽
  ws['!cols'] = [
    { wch: 12 }, // 月份
    { wch: 15 }, // 月初负债
    { wch: 15 }, // 本月还款
    { wch: 15 }, // 月末负债
    { wch: 15 }, // 累计还款
    { wch: 10 }, // 进度
    { wch: 30 }, // 备注
  ];

  // 添加工作表到工作簿
  XLSX.utils.book_append_sheet(wb, ws, '还款计划');

  // 导出文件
  XLSX.writeFile(wb, filename);
}

/**
 * 导出还款计划为PDF
 */
export function exportToPDF(plan: RepaymentPlan, filename: string = '还款计划.pdf') {
  const doc = new jsPDF();

  let yPos = 20;
  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 20;
  const contentWidth = pageWidth - 2 * margin;

  // 标题
  doc.setFontSize(20);
  doc.text(plan.name, margin, yPos);
  yPos += 15;

  // 基本信息
  doc.setFontSize(12);
  doc.text(`总负债: ${formatCurrency(plan.totalDebt)}`, margin, yPos);
  yPos += 8;
  doc.text(`月储蓄: ${formatCurrency(plan.monthlySavings)}`, margin, yPos);
  yPos += 8;
  doc.text(`还清月份: ${plan.payoffMonth}`, margin, yPos);
  yPos += 8;
  doc.text(`总月数: ${plan.totalMonths}个月`, margin, yPos);
  yPos += 15;

  // 表头
  const headers = ['月份', '月初负债', '本月还款', '月末负债', '累计还款', '进度%'];
  const colWidths = [20, 30, 30, 30, 30, 15];
  let xPos = margin;

  doc.setFontSize(10);
  doc.setFont('helvetica', 'bold');
  headers.forEach((header, i) => {
    doc.text(header, xPos, yPos);
    xPos += colWidths[i];
  });
  yPos += 8;

  // 表格数据
  doc.setFont('helvetica', 'normal');
  plan.months.forEach((month, index) => {
    // 检查是否需要新页面
    if (yPos > 270) {
      doc.addPage();
      yPos = 20;
    }

    xPos = margin;
    const progress = ((month.cumulativePayment / plan.totalDebt) * 100).toFixed(1);

    const row = [
      month.month,
      formatCurrency(month.startingBalance),
      formatCurrency(month.payment),
      formatCurrency(month.endingBalance),
      formatCurrency(month.cumulativePayment),
      `${progress}%`,
    ];

    row.forEach((cell, i) => {
      doc.text(cell, xPos, yPos);
      xPos += colWidths[i];
    });
    yPos += 7;
  });

  // 保存
  doc.save(filename);
}

/**
 * 导出方案对比为Excel
 */
export function exportScenariosToExcel(
  scenarios: RepaymentPlan[],
  filename: string = '方案对比.xlsx'
) {
  // 准备对比数据
  const comparisonData = scenarios.map(scenario => ({
    '方案名称': scenario.name,
    '总负债': scenario.totalDebt,
    '月储蓄': scenario.monthlySavings,
    '还清月份': scenario.payoffMonth,
    '总月数': scenario.totalMonths,
  }));

  // 创建工作簿
  const wb = XLSX.utils.book_new();

  // 创建对比表
  const comparisonWs = XLSX.utils.json_to_sheet(comparisonData);
  comparisonWs['!cols'] = [{ wch: 15 }, { wch: 15 }, { wch: 15 }, { wch: 15 }, { wch: 10 }];
  XLSX.utils.book_append_sheet(wb, comparisonWs, '方案对比');

  // 为每个方案创建详细表
  scenarios.forEach(scenario => {
    const detailData = scenario.months.map(month => ({
      '月份': month.month,
      '月初负债': month.startingBalance,
      '本月还款': month.payment,
      '月末负债': month.endingBalance,
      '累计还款': month.cumulativePayment,
      '进度%': ((month.cumulativePayment / scenario.totalDebt) * 100).toFixed(2) + '%',
      '备注': month.notes || '',
    }));

    const detailWs = XLSX.utils.json_to_sheet(detailData);
    detailWs['!cols'] = [
      { wch: 12 },
      { wch: 15 },
      { wch: 15 },
      { wch: 15 },
      { wch: 15 },
      { wch: 10 },
      { wch: 30 },
    ];
    XLSX.utils.book_append_sheet(wb, detailWs, scenario.name);
  });

  // 导出
  XLSX.writeFile(wb, filename);
}
