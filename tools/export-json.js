/* 导出 question-bank.json：node tools/export-json.js */
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const root = path.resolve(__dirname, "..");
const files = [
  "data/meta.js",
  ...fs.readdirSync(path.join(root, "data"))
    .filter((f) => /^part\d+\.js$/.test(f))
    .sort()
    .map((f) => "data/" + f),
  ...(fs.existsSync(path.join(root, "data/cases.js")) ? ["data/cases.js"] : []),
  "data/bank.js"
];
const sandbox = { window: {}, console };
vm.createContext(sandbox);
for (const f of files) {
  vm.runInContext(fs.readFileSync(path.join(root, f), "utf8"), sandbox, { filename: f });
}
const bank = sandbox.window.CDA_BANK;

const out = {
  meta: bank.meta,
  stats: bank.stats,
  parts: bank.parts.map(({ questions, ...p }) => ({
    ...p,
    questionIds: questions.map((q) => q.id)
  })),
  questions: bank.questions,
  cases: bank.cases
};
const dest = path.join(root, "question-bank.json");
fs.writeFileSync(dest, JSON.stringify(out, null, 2), "utf8");
console.log("已导出", dest);
console.log(`共 ${out.stats.total} 题：客观题 ${out.stats.objective}（单选 ${out.stats.single} / 多选 ${out.stats.multiple}），案例 ${out.stats.caseGroups} 组 ${out.stats.caseQuestions} 题`);
