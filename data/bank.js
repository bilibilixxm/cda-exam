/* 汇总题库数据（请在所有 part 文件与 cases.js 之后加载） */
(function () {
  const meta = window.CDA_META;
  const partMeta = new Map(meta.parts.map(p => [p.id, p]));
  const partMap = window.CDA_PARTS || {};
  const parts = meta.parts.map(p => {
    const data = partMap[p.id] || {};
    return {
      ...p,
      summary: data.summary || "",
      questions: (data.questions || []).map(q => ({ ...q, part: p.id }))
    };
  });

  const questions = [];
  parts.forEach(p => {
    p.questions.forEach(q => {
      questions.push({ ...q, part: p.id, partName: p.name, section: "objective" });
    });
  });

  const cases = (window.CDA_CASES || []).map(c => ({
    ...c,
    partName: (partMeta.get(c.part) || {}).name || "",
    questions: c.questions.map(q => ({
      ...q,
      part: c.part,
      partName: (partMeta.get(c.part) || {}).name || "",
      section: "case",
      caseId: c.id,
      caseTitle: c.title,
      caseMaterial: c.material
    }))
  }));

  const byPart = {};
  meta.parts.forEach(p => { byPart[p.id] = { single: 0, multiple: 0, case: 0, objective: 0, total: 0 }; });
  questions.forEach(q => {
    if (!byPart[q.part]) byPart[q.part] = { single: 0, multiple: 0, case: 0, objective: 0, total: 0 };
    byPart[q.part][q.type] += 1;
    byPart[q.part].objective += 1;
    byPart[q.part].total += 1;
  });
  cases.forEach(c => {
    c.questions.forEach(q => {
      if (!byPart[q.part]) byPart[q.part] = { single: 0, multiple: 0, case: 0, objective: 0, total: 0 };
      byPart[q.part].case += 1;
      byPart[q.part].total += 1;
    });
  });

  const caseQuestions = cases.reduce((n, c) => n + c.questions.length, 0);
  const stats = {
    total: questions.length + caseQuestions,
    objective: questions.length,
    single: questions.filter(q => q.type === "single").length,
    multiple: questions.filter(q => q.type === "multiple").length,
    caseGroups: cases.length,
    caseQuestions,
    sourceCount: new Set(questions.map(q => q.source).filter(Boolean)).size,
    byPart
  };

  window.CDA_BANK = { meta, parts, questions, cases, stats };
})();
