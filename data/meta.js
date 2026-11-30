/* CDA Level I 模拟考试平台 - 元数据 */
window.CDA_META = {
  title: "CDA Level I 模拟考试平台",
  subtitle: "基于 CDA LEVEL I 考试大纲（2025年9月）构建",
  version: "1.0.0",
  passScore: 60,
  parts: [
    { id: 1,  name: "数据分析思维",                 short: "分析思维", weight: 2,  color: "#6366f1" },
    { id: 2,  name: "数据分析方法",                 short: "分析方法", weight: 15, color: "#0ea5e9" },
    { id: 3,  name: "商业数据分析框架",             short: "分析框架", weight: 2,  color: "#14b8a6" },
    { id: 4,  name: "战略与业务数据分析",           short: "战略业务", weight: 10, color: "#f59e0b" },
    { id: 5,  name: "业务数据的特征、处理与透视分析", short: "数据处理", weight: 18, color: "#ef4444" },
    { id: 6,  name: "统计分析",                     short: "统计分析", weight: 12, color: "#8b5cf6" },
    { id: 7,  name: "指标体系构建方法",             short: "指标体系", weight: 8,  color: "#10b981" },
    { id: 8,  name: "SQL 数据库应用",               short: "SQL",     weight: 12, color: "#3b82f6" },
    { id: 9,  name: "用户标签与用户画像",           short: "标签画像", weight: 5,  color: "#ec4899" },
    { id: 10, name: "简单时间序列分析",             short: "时间序列", weight: 3,  color: "#06b6d4" },
    { id: 11, name: "数据治理",                     short: "数据治理", weight: 3,  color: "#84cc16" },
    { id: 12, name: "数据模型",                     short: "数据模型", weight: 8,  color: "#f97316" },
    { id: 13, name: "指标体系管理",                 short: "指标管理", weight: 2,  color: "#64748b" }
  ],
  presets: [
    {
      id: "quick",
      name: "快速自测",
      desc: "适合碎片时间，快速检验薄弱环节",
      single: 30, multiple: 8, caseGroups: 0, duration: 40,
      icon: "bolt"
    },
    {
      id: "standard",
      name: "标准模拟",
      desc: "推荐模式，按大纲权重覆盖有题模块",
      single: 60, multiple: 20, caseGroups: 0, duration: 90,
      icon: "target"
    },
    {
      id: "full",
      name: "全真模拟",
      desc: "接近真实考试的题量与时长，挑战耐力",
      single: 90, multiple: 30, caseGroups: 0, duration: 120,
      icon: "flame"
    }
  ]
};
