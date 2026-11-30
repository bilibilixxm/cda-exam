/* 题库校验：node tools/validate.js */
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const root = path.resolve(__dirname, "..");
const files = [
  "data/meta.js",
  ...fs.readdirSync(path.join(root, "data"))
    .filter(f => /^part\d+\.js$/.test(f))
    .sort()
    .map(f => "data/" + f),
  ...(fs.existsSync(path.join(root, "data/cases.js")) ? ["data/cases.js"] : []),
  "data/bank.js"
];

const sandbox = { window: {}, console };
vm.createContext(sandbox);
for (const f of files) {
  const code = fs.readFileSync(path.join(root, f), "utf8");
  vm.runInContext(code, sandbox, { filename: f });
}

const bank = sandbox.window.CDA_BANK;
const errors = [];
const warnings = [];
const seenIds = new Set();
const seenStems = new Map();

function checkQuestion(q, where, partIds) {
  if (!q.id) errors.push(`${where}: 缺少 id`);
  if (seenIds.has(q.id)) errors.push(`${where}: 重复 id ${q.id}`);
  seenIds.add(q.id);
  if (!partIds.has(q.part)) errors.push(`${q.id}: part ${q.part} 不存在`);
  if (!["single", "multiple"].includes(q.type)) errors.push(`${q.id}: type 非法 ${q.type}`);
  if (!q.topic) warnings.push(`${q.id}: 缺少 topic`);
  if (![1, 2, 3].includes(q.difficulty)) warnings.push(`${q.id}: difficulty 非 1-3`);
  if (!q.stem || q.stem.length < 8) errors.push(`${q.id}: 题干过短`);
  if (!Array.isArray(q.options) || q.options.length < 2) errors.push(`${q.id}: 选项不足`);
  if (new Set(q.options).size !== q.options.length) errors.push(`${q.id}: 选项重复`);
  if (!Array.isArray(q.answer) || q.answer.length === 0) errors.push(`${q.id}: 缺少答案`);
  if (new Set(q.answer).size !== q.answer.length) errors.push(`${q.id}: 答案重复`);
  q.answer.forEach(a => {
    if (!Number.isInteger(a) || a < 0 || a >= q.options.length) errors.push(`${q.id}: 答案下标越界 ${a}`);
  });
  if (q.type === "single" && q.answer.length !== 1) errors.push(`${q.id}: 单选题答案数量 ${q.answer.length}`);
  if (q.type === "multiple" && q.answer.length < 2) errors.push(`${q.id}: 多选题答案少于 2 个`);
  if (!q.explanation || q.explanation.length < 8) errors.push(`${q.id}: 缺少解析`);
  const stemKey = (q.stem || "").replace(/\s/g, "");
  if (seenStems.has(stemKey)) errors.push(`${q.id}: 题干重复（与 ${seenStems.get(stemKey)}）`);
  else seenStems.set(stemKey, q.id);
}

const partIds = new Set(bank.parts.map(p => p.id));
bank.questions.forEach(q => checkQuestion(q, "objective", partIds));

const caseIds = new Set();
bank.cases.forEach(c => {
  if (caseIds.has(c.id)) errors.push(`案例 id 重复: ${c.id}`);
  caseIds.add(c.id);
  if (!partIds.has(c.part)) errors.push(`案例 ${c.id}: part 不存在`);
  if (!c.material || c.material.length < 30) errors.push(`案例 ${c.id}: 材料过短`);
  if (!Array.isArray(c.questions) || c.questions.length === 0) errors.push(`案例 ${c.id}: 缺少题目`);
  c.questions.forEach(q => checkQuestion(q, `case ${c.id}`, partIds));
});

// 统计
console.log("=".repeat(52));
console.log("题库校验报告");
console.log("=".repeat(52));
console.log(`知识点模块: ${bank.parts.length}`);
console.log(`客观题: ${bank.questions.length}（单选 ${bank.stats.single} / 多选 ${bank.stats.multiple}）`);
console.log(`案例组: ${bank.cases.length}，案例题: ${bank.stats.caseQuestions}`);
console.log(`总题量: ${bank.stats.total}`);
console.log("-".repeat(52));
console.log("各模块题量（单选/多选/案例）:");
bank.parts.forEach(p => {
  const s = bank.stats.byPart[p.id] || { single: 0, multiple: 0, case: 0, total: 0 };
  console.log(`  P${String(p.id).padStart(2)} ${p.name.padEnd(24, " ")} ${String(s.single).padStart(3)} / ${String(s.multiple).padStart(2)} / ${String(s.case || 0).padStart(2)}  共 ${s.total}`);
});
console.log("-".repeat(52));

if (warnings.length) {
  console.log(`警告 ${warnings.length} 条:`);
  warnings.slice(0, 20).forEach(w => console.log("  ! " + w));
}
if (errors.length) {
  console.log(`错误 ${errors.length} 条:`);
  errors.forEach(e => console.log("  x " + e));
  process.exit(1);
}
console.log("校验通过：未发现结构错误。");
