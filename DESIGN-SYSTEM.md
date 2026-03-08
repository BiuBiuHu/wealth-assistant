# 财富助手 - 设计系统建议

基于 **UI/UX Pro Max** 技能的专业设计建议

---

## 🎨 核心设计风格

### 主要风格：现代专业金融仪表板
- **参考风格**：Glassmorphism + Dark Mode（可选）+ Flat Design
- **关键词**：专业、可信赖、现代、清晰、数据驱动
- **最佳实践**：实时监控 + 预测分析仪表板风格

### 备选风格
- **次要风格**：Trust & Authority + Minimalism
- **适用场景**：如果需要更强的信任感，可以采用更简洁的设计

---

## 🎨 色彩方案

### 主色板（推荐 - 银行/传统金融）
```css
/* Trust Navy + Premium Gold */
--primary: #0F172A;      /* 深蓝 - 信任、专业 */
--secondary: #1E3A8A;    /* 中蓝 - 稳定、可靠 */
--cta: #CA8A04;          /* 金色 - 高端、品质 */
--background: #F8FAFC;   /* 浅灰 - 干净、清爽 */
--text: #020617;         /* 深色 - 可读性 */
```

### 强调色
```css
--success: #22C55E;      /* 绿色 - 收入、资产增长 */
--danger: #EF4444;       /* 红色 - 支出、负债 */
--warning: #F97316;      /* 橙色 - 提醒、注意 */
--info: #3B82F6;         /* 蓝色 - 信息、提示 */
```

### Tailwind 配置
```javascript
// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#F0F4FF',
          100: '#E0E9FF',
          500: '#1E3A8A',
          900: '#0F172A',
        },
        gold: {
          400: '#FBBF24',
          500: '#CA8A04',
          600: '#A16207',
        },
      }
    }
  }
}
```

---

## 🔤 字体排版

### 推荐方案：现代专业（Modern Professional）
**最佳选择** - 适合金融科技应用

```css
/* 标题字体 - Poppins（几何感、现代） */
font-family: 'Poppins', sans-serif;

/* 正文字体 - Open Sans（易读性、亲切） */
font-family: 'Open Sans', sans-serif;
```

#### Google Fonts 导入
```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Open+Sans:wght@300;400;500;600;700&family=Poppins:wght@400;500;600;700&display=swap" rel="stylesheet">
```

#### Tailwind 配置
```javascript
// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      fontFamily: {
        heading: ['Poppins', 'sans-serif'],
        body: ['Open Sans', 'sans-serif'],
      }
    }
  }
}
```

#### 使用指南
```css
/* 标题 */
h1, h2, h3, h4, h5, h6 {
  font-family: 'Poppins', sans-serif;
  font-weight: 600; /* Semi-bold */
}

/* 正文 */
body, p, span, div {
  font-family: 'Open Sans', sans-serif;
  font-weight: 400; /* Regular */
}
```

---

### 备选方案：金融信任（Financial Trust）
**更加正式** - 适合银行、保险场景

```css
/* IBM Plex Sans - 专业、数据友好 */
font-family: 'IBM Plex Sans', sans-serif;
```

**特点**：
- ✅ 传递信任和专业感
- ✅ 优秀的数据显示能力
- ✅ 适合银行、金融、保险、投资应用
- ⚠️ 相对严肃，不如 Poppins 友好

---

## 📐 布局与间距

### 容器系统
```css
/* 主容器 */
max-w-7xl  /* 1280px - 主内容区 */

/* 卡片间距 */
gap-4      /* 16px - 卡片之间 */
gap-6      /* 24px - 区块之间 */
gap-8      /* 32px - 大区块之间 */
```

### 内边距
```css
/* 按钮 */
px-4 py-2  /* 基础按钮 */
px-6 py-3  /* 大按钮 */

/* 卡片 */
p-6        /* 24px - 标准卡片 */
p-8        /* 32px - 大卡片 */
```

---

## ✨ 动画与交互

### 微交互（150-300ms）
```css
/* 按钮悬停 */
transition-colors duration-200

/* 卡片悬停 */
transition-all duration-300 ease-in-out

/* 避免的动画 */
❌ animate-bounce on icons  /* 分散注意力 */
❌ 连续循环动画（加载除外）
```

### 加载状态
```css
/* 推荐使用 */
✅ animate-pulse skeleton  /* 骨架屏 */
✅ animate-spin on loader  /* 加载指示器 */

/* 避免使用 */
❌ 空白屏幕无反馈
❌ 冻结 UI 无提示
```

### 滚动行为
```css
/* 平滑滚动 */
html {
  scroll-behavior: smooth;
}
```

---

## 🎯 交互状态

### 所有可点击元素必须包含
```css
/* 1. 鼠标指针 */
cursor-pointer

/* 2. 悬停反馈 */
hover:bg-blue-50
hover:shadow-md

/* 3. 焦点状态（键盘导航） */
focus-visible:ring-2
focus-visible:ring-blue-500
focus-visible:ring-offset-2

/* 4. 平滑过渡 */
transition-colors duration-200
```

### 示例
```jsx
// ✅ 好的按钮
<button className="px-4 py-2 bg-blue-600 text-white rounded-md
                 cursor-pointer
                 hover:bg-blue-700
                 focus-visible:ring-2 focus-visible:ring-blue-500
                 transition-colors duration-200">
  点击按钮
</button>

// ❌ 错误的按钮
<div className="px-4 py-2">  {/* 缺少交互状态 */}
  点击按钮
</div>
```

---

## 📱 响应式设计

### 断点检查
- ✅ **375px** - 移动设备（最小）
- ✅ **768px** - 平板设备
- ✅ **1024px** - 小型桌面
- ✅ **1440px** - 大型桌面

### 移动端要求
- ✅ 最小字体 16px（正文）
- ✅ 触摸目标最小 44x44px
- ✅ 无水平滚动
- ✅ 内容适配视口宽度

---

## ♿ 无障碍性（关键！）

### WCAG AA 标准

#### 1. 颜色对比度
- ✅ 正文文本最小 4.5:1
- ✅ 大文本（18px+）最小 3:1
- ✅ 颜色不是唯一的指示器

#### 2. 键盘导航
- ✅ Tab 键顺序符合视觉顺序
- ✅ 所有交互元素可键盘访问
- ✅ 焦点状态可见

#### 3. ARIA 标签
```jsx
// ✅ 图标按钮
<button aria-label="删除资产">
  <Trash2 aria-hidden="true" />
</button>

// ✅ 图表 aria-label
<div role="img" aria-label="负债余额趋势图：从 2026-03 到 2027-01">
  <Chart />
</div>

// ✅ 表单标签关联
<label htmlFor="monthly-income">月税后收入</label>
<input id="monthly-income" name="monthlyIncome" />
```

#### 4. 图像 alt 文本
```jsx
// ✅ 有意义的图像
<img src="chart.png" alt="2026年负债变化趋势图" />

// ✅ 装饰性图像
<img src="decoration.svg" alt="" />
```

#### 5. 动画减弱
```css
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

---

## 🚫 必须避免的反模式

### 图标与视觉元素
| ❌ 不要这样做 | ✅ 应该这样做 |
|--------------|-------------|
| 使用 emoji 作为图标 🎨 | 使用 SVG 图标（Lucide） |
| 悬停时 scale 缩放 | 使用颜色/透明度过渡 |
| 混合不同大小的图标 | 固定 viewBox (24x24) |

### 交互与光标
| ❌ 不要这样做 | ✅ 应该这样做 |
|--------------|-------------|
| 可点击元素没有 cursor-pointer | 所有可点击元素添加 cursor-pointer |
| 无悬停反馈 | 提供视觉反馈 |
| 瞬间状态变化 | 平滑过渡 150-300ms |

### 浅色模式对比度
| ❌ 不要这样做 | ✅ 应该这样做 |
|--------------|-------------|
| bg-white/10（太透明） | bg-white/80 或更高 |
| 正文用 gray-400 | 正文最少 gray-600 |
| border-white/10（不可见） | border-gray-200 |

---

## ✅ 交付前检查清单

### 视觉质量
- [ ] 无 emoji 图标（使用 SVG）
- [ ] 所有图标来自统一图标集（Lucide）
- [ ] 悬停状态不会导致布局移动
- [ ] 使用主题色直接调用（bg-primary）而非 var()

### 交互
- [ ] 所有可点击元素有 cursor-pointer
- [ ] 悬停状态提供清晰的视觉反馈
- [ ] 过渡平滑（150-300ms）
- [ ] 焦点状态对键盘导航可见

### 浅色/深色模式
- [ ] 浅色模式文本有足够对比度（4.5:1 最小）
- [ ] 玻璃/透明元素在浅色模式可见
- [ ] 两种模式下边框都可见
- [ ] 交付前测试两种模式

### 布局
- [ ] 浮动元素距边缘有适当间距
- [ ] 内容不隐藏在固定导航栏后面
- [ ] 响应式：375px, 768px, 1024px, 1440px
- [ ] 移动端无水平滚动

### 无障碍性
- [ ] 所有图像有 alt 文本
- [ ] 表单输入有关联的 label
- [ ] 颜色不是唯一的指示器
- [ ] 尊重 prefers-reduced-motion

---

## 🎯 推荐实施优先级

### 🔴 P0 - 立即实施（影响无障碍性）
1. 添加所有缺失的 aria-label
2. 确保所有交互元素有 cursor-pointer
3. 修复颜色对比度问题
4. 添加键盘导航焦点状态

### 🟡 P1 - 高优先级（影响体验）
5. 更新字体为 Poppins + Open Sans
6. 应用金融色彩方案（海军蓝 + 金色）
7. 添加平滑过渡动画
8. 优化加载状态

### 🟢 P2 - 中优先级（优化细节）
9. 统一图标大小和样式
10. 优化悬停反馈
11. 添加骨架屏加载
12. 响应式优化

---

## 📚 相关资源

- **UI/UX Pro Max 技能**：已安装到 `.agents/skills/ui-ux-pro-max`
- **Google Fonts**：https://fonts.google.com/share?selection?family=Open+Sans:wght@300;400;500;600;700|Poppins:wght@400;500;600;700
- **Tailwind CSS**：https://tailwindcss.com/docs
- **WCAG 标准**：https://www.w3.org/WAI/WCAG21/quickref/

---

*由 UI/UX Pro Max 技能生成 | 基于 50+ 风格、97 色彩方案、57 字体配对的智能推荐*
