import { useEffect, useMemo, useState } from "react";
import {
  GRADES,
  INITIAL_CASES,
  generateQuizForCase,
  getOptionCount,
} from "./curriculumData";
import { getBookStyleQuestions } from "./bookQuestionBank";

const STORAGE_KEY = "azra_gulec_student_lab_meb_v20_test20";
const QUESTIONS_PER_TOPIC = 20;

const FONT_STACK =
  '"Inter", "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';

const styles = {
  page: {
    width: "100%",
    minHeight: "100vh",
    background: "linear-gradient(180deg, #fffaf5 0%, #f7f1e8 100%)",
    fontFamily: FONT_STACK,
    color: "#292524",
    padding: "28px 20px 48px",
  },
  shell: { maxWidth: 1180, width: "100%", margin: "0 auto" },

  topBar: {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 18,
    marginBottom: 20,
  },
  brandBlock: { display: "flex", alignItems: "center", gap: 14 },
  brandMark: {
    width: 50,
    height: 50,
    borderRadius: 16,
    background: "linear-gradient(135deg, #ea580c 0%, #f97316 100%)",
    color: "#ffffff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 22,
    fontWeight: 800,
    boxShadow: "0 10px 22px rgba(234, 88, 12, 0.24)",
  },
  eyebrow: {
    fontSize: 11.5,
    fontWeight: 700,
    letterSpacing: "0.05em",
    textTransform: "uppercase",
    color: "#c2410c",
    marginBottom: 2,
  },
  title: {
    margin: 0,
    fontSize: 26,
    fontWeight: 800,
    letterSpacing: "-0.025em",
    color: "#1c1917",
    lineHeight: 1.2,
  },
  subtitle: { margin: "4px 0 0", fontSize: 13.5, color: "#78716c", fontWeight: 500 },

  segmented: {
    display: "inline-flex",
    background: "#efe7dc",
    padding: 5,
    borderRadius: 16,
    gap: 4,
  },
  segBtn: {
    display: "inline-flex",
    alignItems: "center",
    gap: 8,
    border: "none",
    background: "transparent",
    padding: "10px 18px",
    borderRadius: 12,
    fontSize: 13.5,
    fontWeight: 600,
    color: "#57534e",
    cursor: "pointer",
  },
  segActive: {
    background: "#ffffff",
    color: "#1c1917",
    boxShadow: "0 4px 12px rgba(28, 25, 23, 0.08)",
  },
  segCount: {
    fontSize: 11.5,
    fontWeight: 700,
    padding: "2px 8px",
    borderRadius: 999,
    background: "#ffedd5",
    color: "#c2410c",
    fontVariantNumeric: "tabular-nums",
  },

  filterBar: {
    display: "flex",
    flexWrap: "wrap",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 16,
    background: "#ffffff",
    border: "1px solid #ece4d8",
    borderRadius: 20,
    padding: "14px 20px",
    marginBottom: 22,
    boxShadow: "0 8px 24px rgba(120, 113, 108, 0.06)",
  },
  filterGroup: { display: "flex", alignItems: "center", gap: 10 },
  filterLabel: { fontSize: 13, fontWeight: 700, color: "#57534e" },
  select: {
    padding: "9px 14px",
    borderRadius: 12,
    border: "1.5px solid #e7dfd3",
    background: "#fffaf5",
    fontSize: 13.5,
    fontWeight: 600,
    color: "#292524",
    cursor: "pointer",
    outline: "none",
  },
  filterSummary: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    fontSize: 13,
    color: "#78716c",
    fontVariantNumeric: "tabular-nums",
  },
  dot: { color: "#d6d3d1" },

  gridMain: {
    display: "grid",
    gridTemplateColumns: "296px minmax(0, 1fr)",
    gap: 22,
    alignItems: "start",
  },
  sidebar: {
    background: "#ffffff",
    border: "1px solid #ece4d8",
    borderRadius: 22,
    padding: 16,
    boxShadow: "0 10px 28px rgba(120, 113, 108, 0.07)",
  },
  sidebarHeader: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "4px 6px 12px",
    borderBottom: "1px solid #f5efe6",
    marginBottom: 10,
  },
  cardTitle: { fontSize: 13.5, fontWeight: 800, color: "#292524" },
  pillCount: {
    fontSize: 12,
    fontWeight: 700,
    color: "#c2410c",
    background: "#fff7ed",
    border: "1px solid #fed7aa",
    padding: "2px 9px",
    borderRadius: 999,
  },
  caseList: {
    display: "flex",
    flexDirection: "column",
    gap: 7,
    maxHeight: 620,
    overflowY: "auto",
    paddingRight: 2,
  },
  caseItem: {
    textAlign: "left",
    padding: "12px 14px",
    borderRadius: 15,
    border: "1.5px solid transparent",
    background: "#faf6f0",
    color: "#292524",
    cursor: "pointer",
  },
  caseItemActive: {
    background: "#fff7ed",
    borderColor: "#fb923c",
    boxShadow: "0 4px 12px rgba(249, 115, 22, 0.12)",
  },
  caseMeta: {
    display: "flex",
    justifyContent: "space-between",
    fontSize: 11.5,
    color: "#78716c",
    fontWeight: 600,
  },
  caseTopic: { fontSize: 13.5, fontWeight: 700, marginTop: 4, color: "#1c1917" },

  card: {
    background: "#ffffff",
    border: "1px solid #ece4d8",
    borderRadius: 24,
    padding: 30,
    color: "#292524",
    boxShadow: "0 12px 32px rgba(120, 113, 108, 0.08)",
  },
  testHeaderRow: {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 12,
    marginBottom: 14,
  },
  progressMeta: { fontSize: 13.5, color: "#78716c", fontVariantNumeric: "tabular-nums" },
  progressTrack: {
    width: "100%",
    height: 7,
    borderRadius: 999,
    background: "#f3ece2",
    overflow: "hidden",
    marginBottom: 16,
  },
  progressFill: {
    height: "100%",
    borderRadius: 999,
    background: "linear-gradient(90deg, #f97316 0%, #fb923c 100%)",
    transition: "width 220ms ease",
  },

  qNavGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(10, minmax(0, 1fr))",
    gap: 7,
    marginBottom: 20,
  },
  qNumBtn: {
    padding: "8px 0",
    borderRadius: 11,
    border: "1.5px solid #ede5d9",
    background: "#fcf9f5",
    color: "#57534e",
    fontSize: 12.5,
    fontWeight: 700,
    cursor: "pointer",
  },
  qNumAnswered: {
    background: "#ecfdf5",
    borderColor: "#6ee7b7",
    color: "#047857",
  },
  qNumCurrent: {
    background: "#ea580c",
    color: "#ffffff",
    borderColor: "#ea580c",
    boxShadow: "0 4px 10px rgba(234, 88, 12, 0.25)",
  },

  badgeRow: { display: "flex", gap: 8, flexWrap: "wrap" },
  badgePrimary: {
    background: "#ea580c",
    color: "#ffffff",
    fontSize: 12,
    fontWeight: 700,
    padding: "5px 12px",
    borderRadius: 999,
  },
  badgeSecondary: {
    background: "#f5efe6",
    color: "#44403c",
    fontSize: 12,
    fontWeight: 700,
    padding: "5px 12px",
    borderRadius: 999,
  },

  grade1VisualBox: {
    marginTop: 8,
    padding: "14px 18px",
    borderRadius: 16,
    background: "#fffaf5",
    border: "1.5px solid #fed7aa",
    display: "inline-block",
  },
  visualBox: {
    marginTop: 8,
    padding: "14px 18px",
    borderRadius: 16,
    background: "#fcf9f5",
    border: "1.5px solid #ece4d8",
    display: "inline-block",
  },

  question: {
    fontSize: 21,
    fontWeight: 700,
    margin: "18px 0 22px",
    lineHeight: 1.5,
    color: "#1c1917",
  },
  optionStack: { display: "flex", flexDirection: "column", gap: 11 },
  optionCard: {
    display: "flex",
    alignItems: "center",
    gap: 14,
    textAlign: "left",
    padding: "15px 18px",
    borderRadius: 16,
    border: "1.5px solid #e7dfd3",
    background: "#ffffff",
    color: "#292524",
    fontSize: 15.5,
    cursor: "pointer",
  },
  optionSelected: {
    borderColor: "#f97316",
    background: "#fff7ed",
    fontWeight: 700,
    boxShadow: "0 4px 14px rgba(249, 115, 22, 0.12)",
  },
  optionCorrect: {
    borderColor: "#10b981",
    background: "#ecfdf5",
    fontWeight: 700,
  },
  optionWrong: {
    borderColor: "#f43f5e",
    background: "#fff1f2",
    fontWeight: 700,
  },
  optionText: { color: "#1c1917", lineHeight: 1.4 },
  indexPill: {
    width: 32,
    height: 32,
    borderRadius: 11,
    background: "#f5efe6",
    color: "#57534e",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 13,
    fontWeight: 800,
    flexShrink: 0,
  },
  indexPillSelected: { background: "#ea580c", color: "#ffffff" },

  actionBar: {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 12,
    marginTop: 24,
    paddingTop: 20,
    borderTop: "1px solid #f3ece2",
  },
  actionGroup: { display: "flex", flexWrap: "wrap", gap: 9 },
  primaryBtn: {
    background: "linear-gradient(135deg, #ea580c 0%, #f97316 100%)",
    color: "#ffffff",
    border: "none",
    padding: "11px 20px",
    borderRadius: 13,
    fontWeight: 700,
    fontSize: 13.5,
    cursor: "pointer",
    boxShadow: "0 6px 16px rgba(234, 88, 12, 0.22)",
  },
  secondaryBtn: {
    background: "#fff7ed",
    color: "#c2410c",
    border: "1.5px solid #fdba74",
    padding: "10px 16px",
    borderRadius: 13,
    fontWeight: 700,
    fontSize: 13,
    cursor: "pointer",
  },
  ghostBtn: {
    background: "#fcf9f5",
    color: "#44403c",
    border: "1.5px solid #e7dfd3",
    padding: "10px 15px",
    borderRadius: 13,
    fontWeight: 600,
    fontSize: 13,
    cursor: "pointer",
  },
  btnDisabled: { opacity: 0.45, cursor: "not-allowed" },

  alertOk: {
    marginTop: 18,
    padding: "14px 18px",
    borderRadius: 15,
    fontSize: 13.5,
    background: "#ecfdf5",
    border: "1.5px solid #a7f3d0",
    color: "#065f46",
  },

  matiBox: {
    display: "flex",
    alignItems: "center",
    gap: 14,
    padding: 16,
    borderRadius: 20,
    border: "1.5px solid #ece4d8",
  },
  matiBoxGreen: { background: "#ecfdf5", borderColor: "#a7f3d0" },
  matiBoxYellow: { background: "#fffbeb", borderColor: "#fde68a" },
  matiBoxRed: { background: "#fff1f2", borderColor: "#fecdd3" },
  matiBubble: {
    flex: 1,
    minWidth: 0,
    background: "#ffffff",
    borderRadius: 16,
    padding: "12px 16px",
    border: "1px solid #f0e8dc",
  },
  matiHeader: { display: "flex", alignItems: "center", gap: 8, marginBottom: 4 },
  matiName: { fontSize: 14, fontWeight: 800, color: "#1c1917" },
  matiTag: {
    fontSize: 11,
    fontWeight: 700,
    color: "#ffffff",
    padding: "2px 9px",
    borderRadius: 999,
  },
  matiTagGreen: { background: "#059669" },
  matiTagYellow: { background: "#d97706" },
  matiTagRed: { background: "#e11d48" },
  matiText: { margin: 0, fontSize: 13.5, lineHeight: 1.55, color: "#44403c" },

  answerKeyBox: {
    marginTop: 22,
    padding: 18,
    borderRadius: 18,
    background: "#fcf9f5",
    border: "1px solid #ece4d8",
  },
  answerKeyTitle: { fontSize: 14.5, fontWeight: 800, color: "#1c1917", marginBottom: 12 },
  answerKeyList: {
    display: "flex",
    flexDirection: "column",
    gap: 10,
    maxHeight: 420,
    overflowY: "auto",
  },
  answerKeyItem: { borderRadius: 14, padding: 12, border: "1px solid #ece4d8" },
  answerKeyTop: { display: "flex", alignItems: "flex-start", gap: 10 },
  answerKeyHeading: { fontSize: 13.5, fontWeight: 700, color: "#1c1917" },
  answerKeyBody: { fontSize: 12.5, color: "#57534e", marginTop: 3, lineHeight: 1.45 },

  analyticsWrap: { display: "flex", flexDirection: "column", gap: 18 },
  kpiGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: 14,
  },
  kpiCard: {
    background: "#ffffff",
    border: "1px solid #ece4d8",
    borderRadius: 20,
    padding: 20,
    boxShadow: "0 8px 22px rgba(120, 113, 108, 0.06)",
  },
  kpiLabel: { fontSize: 12, color: "#78716c", fontWeight: 700, textTransform: "uppercase" },
  kpiValue: {
    fontSize: 30,
    fontWeight: 800,
    marginTop: 8,
    color: "#1c1917",
    fontVariantNumeric: "tabular-nums",
  },
  kpiValueSmall: { fontSize: 20, fontWeight: 800, marginTop: 10, color: "#ea580c" },
  sectionTop: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: 12,
  },
  h2: { margin: 0, fontSize: 18, fontWeight: 800, color: "#1c1917" },
  muted: { fontSize: 13, color: "#78716c", marginTop: 4 },
  tagChip: {
    background: "#fff7ed",
    color: "#9a3412",
    border: "1px solid #fed7aa",
    fontSize: 12.5,
    fontWeight: 700,
    padding: "6px 13px",
    borderRadius: 999,
  },

  pieLayout: { display: "flex", flexWrap: "wrap", gap: 26, alignItems: "center" },
  emptyChartBox: {
    padding: 24,
    borderRadius: 16,
    background: "#fcf9f5",
    border: "1.5px dashed #d6cfc2",
    color: "#78716c",
    fontSize: 13.5,
  },
  legendList: { flex: 1, minWidth: 260, display: "flex", flexDirection: "column", gap: 9 },
  legendRow: {
    display: "flex",
    alignItems: "center",
    gap: 12,
    padding: "11px 14px",
    borderRadius: 14,
    border: "1px solid #ece4d8",
    background: "#fcf9f5",
  },
  legendRowWeakest: { background: "#fff1f2", borderColor: "#fecdd3" },
  legendSwatch: { width: 13, height: 13, borderRadius: 4, flexShrink: 0 },
  legendTitle: {
    fontSize: 13.5,
    fontWeight: 700,
    color: "#1c1917",
    display: "flex",
    alignItems: "center",
    gap: 8,
  },
  weakestBadge: {
    background: "#e11d48",
    color: "#ffffff",
    fontSize: 10.5,
    fontWeight: 700,
    padding: "2px 8px",
    borderRadius: 999,
  },
  legendMeta: { fontSize: 12, color: "#78716c", marginTop: 2 },
  lineChartWrap: { display: "flex", flexDirection: "column", gap: 14 },
  lineLegendGrid: { display: "flex", flexWrap: "wrap", gap: 8 },
  lineLegendItem: {
    display: "inline-flex",
    alignItems: "center",
    gap: 8,
    padding: "6px 12px",
    borderRadius: 999,
    border: "1px solid #ece4d8",
    background: "#fcf9f5",
  },
  lineSwatch: { width: 14, height: 4, borderRadius: 999 },

  footer: {
    maxWidth: 1180,
    margin: "30px auto 0",
    paddingTop: 16,
    borderTop: "1px solid #e7dfd3",
    display: "flex",
    justifyContent: "space-between",
    fontSize: 12.5,
    color: "#78716c",
  },
};

function hashString(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i += 1) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function sanitizeQuestionText(rawText) {
  let t = String(rawText ?? "").trim();
  if (!t) return "";

  t = t.replace(
    /^(?:[^.!?\n]{0,80}?\s+)?(?:işlemi\s+)?(?:için|ile\s+ilgili)\s+örnek(?:\s+sorular?)?\s*[:\-–—.,]?\s*/gi,
    ""
  );
  t = t.replace(
    /^(?:[^.!?\n]{0,60}?\s+işlemi\s+)?için\s+örnek\s+/gi,
    ""
  );
  t = t.replace(
    /(?:^|[\s:–—\-–])(?:işlemi\s+)?(?:için|ile\s+ilgili)\s+örnek(?:\s+sorular?)?\s*[:\-–—.,]?\s*/gi,
    " "
  );
  t = t.replace(
    /^(?:1\.\s*sınıf\s*[:\-–—]?\s*)?(?:toplama|çıkarma|çarpma|bölme)\s*(?:işlemi)?\s*[:\-–—.,]?\s*/i,
    ""
  );
  t = t.replace(/^\[\s*[^\]]+\]\s*/i, "");
  t = t.replace(/^(?:soru\s*\d*\s*[:\-–—.,]?\s*)/i, "");
  t = t.replace(/^[\s:–—\-.,;]+/, "").replace(/\s{2,}/g, " ").trim();

  if (!t) return "";
  return t.charAt(0).toLocaleUpperCase("tr-TR") + t.slice(1);
}

function normalizeQuestionKey(questionObj) {
  const q = sanitizeQuestionText(questionObj?.question || "")
    .toLowerCase()
    .replace(/\d+/g, "#")
    .replace(/[^a-z0-9ğüşöçıı#\s]/gi, " ")
    .replace(/\s+/g, " ")
    .trim();
  const correctIdx = Number.isInteger(questionObj?.correctIndex)
    ? questionObj.correctIndex
    : 0;
  const correctAns = String(questionObj?.options?.[correctIdx] ?? "")
    .toLowerCase()
    .trim();
  return `${q}__${correctAns}`;
}

function matchesActiveTopic(activeCase, questionObj) {
  if (!activeCase || !questionObj) return false;
  const targetTopic = String(activeCase.topic || "").trim().toLowerCase();
  const targetGrade = String(activeCase.grade || "").trim().toLowerCase();
  const targetId = String(activeCase.id || "").trim().toLowerCase();

  const qGrade = String(questionObj.grade || "").trim().toLowerCase();
  if (qGrade && targetGrade && qGrade !== targetGrade) return false;

  const qCaseId = String(questionObj.caseId || questionObj.id || "").trim().toLowerCase();
  if (qCaseId && targetId && !qCaseId.startsWith(targetId)) return false;

  const qTopic = String(questionObj.topic || "").trim().toLowerCase();
  if (qTopic && targetTopic && qTopic !== targetTopic) return false;

  return true;
}

function ensureValidQuestion(activeCase, rawQ, fallbackSeed) {
  const optCount = getOptionCount(activeCase?.grade);
  const question = sanitizeQuestionText(rawQ?.question || "");
  if (!question) return null;

  const rawOptions = Array.isArray(rawQ?.options)
    ? rawQ.options
        .map((o) => (o === null || o === undefined ? "" : String(o).trim()))
        .filter((o) => o.length > 0)
    : [];

  const candidateCorrect =
    rawOptions[rawQ?.correctIndex] ??
    (rawQ?.answer !== undefined && rawQ?.answer !== null
      ? String(rawQ.answer).trim()
      : "") ??
    rawOptions[0];

  if (!candidateCorrect) return null;

  const uniqueOptions = [];
  const seenLower = new Set();
  for (const opt of [candidateCorrect, ...rawOptions]) {
    const key = opt.toLowerCase();
    if (!seenLower.has(key)) {
      seenLower.add(key);
      uniqueOptions.push(opt);
    }
  }

  let step = 1;
  while (uniqueOptions.length < optCount) {
    const numMatch = candidateCorrect.match(/-?\d+(?:[.,]\d+)?/);
    let candidate = "";
    if (numMatch) {
      const hasComma = numMatch[0].includes(",");
      const parsed = parseFloat(numMatch[0].replace(",", "."));
      if (Number.isFinite(parsed)) {
        const delta = step % 2 === 0 ? step : -step;
        const nextVal = Math.max(0, parsed + delta);
        const formatted = hasComma ? String(nextVal).replace(".", ",") : String(nextVal);
        candidate = candidateCorrect.replace(numMatch[0], formatted);
      }
    }
    if (!candidate) {
      candidate = `${candidateCorrect} +${step}`;
    }
    const key = candidate.toLowerCase();
    if (!seenLower.has(key)) {
      seenLower.add(key);
      uniqueOptions.push(candidate);
    }
    step += 1;
  }

  const sliced = uniqueOptions.slice(0, optCount);
  const shift = Math.abs(Math.floor(fallbackSeed)) % sliced.length;
  const options = sliced.map((_, idx) => sliced[(idx + shift) % sliced.length]);
  const correctIndex = Math.max(0, options.indexOf(candidateCorrect));

  return {
    ...rawQ,
    question,
    options,
    correctIndex,
  };
}

function buildTopicTest(activeCase, count = QUESTIONS_PER_TOPIC, seed = 1) {
  if (!activeCase) return [];
  const items = [];
  const seenKeys = new Set();
  const seenTexts = new Set();

  const caseHash = hashString(
    `${activeCase.id || ""}::${activeCase.grade || ""}::${activeCase.topic || ""}`
  );
  const topicSeed = (Math.abs(Math.floor(seed)) ^ caseHash) >>> 0;

  let prevQ = `${activeCase.id}::${activeCase.topic}::${topicSeed}`;
  let variantIndex = 0;
  let guard = 0;

  while (items.length < count && guard < count * 80) {
    guard += 1;
    let generated = null;
    try {
      generated = generateQuizForCase(
        activeCase,
        `${prevQ}#${topicSeed}#${guard}`,
        variantIndex
      );
    } catch {
      generated = null;
    }
    variantIndex += 1;
    prevQ = `${generated?.question || ""}#${activeCase.id}#${guard}`;

    if (!generated || !matchesActiveTopic(activeCase, generated)) continue;

    const valid = ensureValidQuestion(activeCase, generated, topicSeed + guard * 23);
    if (!valid) continue;

    const cleanText = valid.question.toLowerCase().replace(/\s+/g, " ").trim();
    const key = normalizeQuestionKey(valid);
    if (seenTexts.has(cleanText) || seenKeys.has(key)) continue;

    seenTexts.add(cleanText);
    seenKeys.add(key);
    items.push({
      index: items.length,
      caseId: activeCase.id,
      topic: activeCase.topic,
      grade: activeCase.grade,
      ...valid,
      solution: sanitizeQuestionText(valid.solution || ""),
    });
  }

  if (items.length < count) {
    let bookQuestions = [];
    try {
      bookQuestions = getBookStyleQuestions(activeCase, count * 2, topicSeed) || [];
    } catch {
      bookQuestions = [];
    }

    for (let i = 0; i < bookQuestions.length && items.length < count; i += 1) {
      const bq = bookQuestions[i];
      if (!matchesActiveTopic(activeCase, bq)) continue;
      const valid = ensureValidQuestion(activeCase, bq, topicSeed + i * 11);
      if (!valid) continue;

      const cleanText = valid.question.toLowerCase().replace(/\s+/g, " ").trim();
      const key = normalizeQuestionKey(valid);
      if (seenTexts.has(cleanText) || seenKeys.has(key)) continue;

      seenTexts.add(cleanText);
      seenKeys.add(key);
      items.push({
        index: items.length,
        caseId: activeCase.id,
        topic: activeCase.topic,
        grade: activeCase.grade,
        ...valid,
        solution: sanitizeQuestionText(valid.solution || ""),
      });
    }
  }

  return items;
}

function getScoreTier(pct) {
  const safe = Number.isFinite(pct) ? pct : 0;
  if (safe >= 80) {
    return {
      tier: "high",
      mood: "happy",
      label: "Yüksek Uyum (%80+)",
      boxStyle: styles.matiBoxGreen,
      tagStyle: styles.matiTagGreen,
      accentHex: "#059669",
    };
  }
  if (safe >= 50) {
    return {
      tier: "mid",
      mood: "mid",
      label: "Gelişiyor (%50–80)",
      boxStyle: styles.matiBoxYellow,
      tagStyle: styles.matiTagYellow,
      accentHex: "#d97706",
    };
  }
  return {
    tier: "low",
    mood: "sad",
    label: "Tekrar Önerilir (%50 altı)",
    boxStyle: styles.matiBoxRed,
    tagStyle: styles.matiTagRed,
    accentHex: "#e11d48",
  };
}

function getGradeGroupLabel(gradeFilter, activeGrade) {
  if (gradeFilter !== "Tümü") {
    const num = parseInt(gradeFilter, 10);
    return num <= 4
      ? `${gradeFilter} • 3 Şıklı Değerlendirme • 20 Tekrarsız Soru`
      : `${gradeFilter} • 4 Şıklı Değerlendirme • 20 Tekrarsız Soru`;
  }
  const num = parseInt(activeGrade || "1", 10);
  return num <= 4
    ? `1–4. Sınıf Grubu (3 Şık) • ${activeGrade}`
    : `5–8. Sınıf Grubu (4 Şık) • ${activeGrade}`;
}

function buildMatiExplanation(activeCase, question, qNum) {
  if (!question) return "";
  const safeIdx = Number.isInteger(question.correctIndex) ? question.correctIndex : 0;
  const correctLetter = String.fromCharCode(65 + safeIdx);
  const correctText = question.options?.[safeIdx] ?? "";
  const baseNote =
    question.solution ||
    question.explanation ||
    activeCase?.solution ||
    activeCase?.hint ||
    "";

  const lines = [`${qNum}. soruda doğru seçenek ${correctLetter} (${correctText}).`];
  if (baseNote) lines.push(baseNote);
  if (activeCase?.misconceptionTag) {
    lines.push(`Dikkat: "${activeCase.misconceptionTag}" yanılgısına düşme.`);
  }
  return lines.join(" ");
}

function MatiRobot({ mood = "happy", accentHex = "#059669", size = 68 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 96 96"
      role="img"
      aria-label="Mati robot karakteri"
      style={{ flexShrink: 0 }}
    >
      <line x1="48" y1="8" x2="48" y2="22" stroke={accentHex} strokeWidth="3.5" strokeLinecap="round" />
      <circle cx="48" cy="9" r="5.5" fill={accentHex} />
      <rect x="24" y="64" width="48" height="22" rx="11" fill="#ffffff" stroke={accentHex} strokeWidth="2.5" />
      <circle cx="48" cy="75" r="4.5" fill={accentHex} />
      <rect x="16" y="21" width="64" height="46" rx="18" fill="#ffffff" stroke={accentHex} strokeWidth="3" />
      <rect x="23" y="28" width="50" height="32" rx="13" fill="#fffaf5" />
      <circle cx="29" cy="49" r="4" fill={mood === "sad" ? "#fda4af" : "#fed7aa"} opacity="0.8" />
      <circle cx="67" cy="49" r="4" fill={mood === "sad" ? "#fda4af" : "#fed7aa"} opacity="0.8" />
      {mood === "happy" ? (
        <>
          <path d="M31 43 Q36 37 41 43" fill="none" stroke="#292524" strokeWidth="3" strokeLinecap="round" />
          <path d="M55 43 Q60 37 65 43" fill="none" stroke="#292524" strokeWidth="3" strokeLinecap="round" />
        </>
      ) : (
        <>
          <circle cx="36" cy="42" r="4.2" fill="#292524" />
          <circle cx="60" cy="42" r="4.2" fill="#292524" />
          <circle cx="37.4" cy="40.6" r="1.4" fill="#ffffff" />
          <circle cx="61.4" cy="40.6" r="1.4" fill="#ffffff" />
        </>
      )}
      {mood === "happy" && (
        <path d="M38 51 Q48 59 58 51" fill="none" stroke="#059669" strokeWidth="3" strokeLinecap="round" />
      )}
      {mood === "mid" && (
        <path d="M40 53 Q48 56.5 56 53" fill="none" stroke="#d97706" strokeWidth="3" strokeLinecap="round" />
      )}
      {mood === "sad" && (
        <path d="M39 57 Q48 50 57 57" fill="none" stroke="#e11d48" strokeWidth="3" strokeLinecap="round" />
      )}
    </svg>
  );
}

function MatiSpeechCard({ title, message, scorePct = 80 }) {
  const tier = getScoreTier(scorePct);
  return (
    <div style={{ ...styles.matiBox, ...tier.boxStyle }}>
      <MatiRobot mood={tier.mood} accentHex={tier.accentHex} size={66} />
      <div style={styles.matiBubble}>
        <div style={styles.matiHeader}>
          <span style={styles.matiName}>Mati Asistan</span>
          <span style={{ ...styles.matiTag, ...tier.tagStyle }}>{title || tier.label}</span>
        </div>
        <p style={styles.matiText}>{message}</p>
      </div>
    </div>
  );
}

function polarToCartesian(cx, cy, r, angleDeg) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
}

function describePieSlice(cx, cy, r, startAngle, endAngle) {
  const start = polarToCartesian(cx, cy, r, endAngle);
  const end = polarToCartesian(cx, cy, r, startAngle);
  const largeArcFlag = endAngle - startAngle <= 180 ? "0" : "1";
  return ["M", cx, cy, "L", start.x, start.y, "A", r, r, 0, largeArcFlag, 0, end.x, end.y, "Z"].join(" ");
}

function getTopicColorMap(topics, weakestTopic) {
  const palette = ["#ea580c", "#0d9488", "#d97706", "#6366f1", "#78716c", "#f59e0b", "#059669", "#c2410c"];
  const map = new Map();
  let colorIdx = 0;
  topics.forEach((topic) => {
    map.set(topic, topic === weakestTopic ? "#e11d48" : palette[colorIdx++ % palette.length]);
  });
  return map;
}

function TopicPieChart({ slices, weakestTopic, colorMap }) {
  const totalWeight = slices.reduce((sum, s) => sum + s.weight, 0);
  if (!slices.length || totalWeight <= 0) {
    return (
      <div style={styles.emptyChartBox}>
        Bu sınıf grubunda henüz tamamlanmış 20 soruluk konu testi kaydı yok.
      </div>
    );
  }

  let currentAngle = 0;
  const coloredSlices = slices.map((s) => {
    const isWeakest = s.topic === weakestTopic;
    const color = colorMap.get(s.topic) || "#ea580c";
    const sweep = (s.weight / totalWeight) * 360;
    const startAngle = currentAngle;
    const endAngle = currentAngle + sweep;
    currentAngle = endAngle;
    return { ...s, color, isWeakest, startAngle, endAngle, pct: Math.round((s.weight / totalWeight) * 100) };
  });

  return (
    <div style={styles.pieLayout}>
      <svg width="228" height="228" viewBox="0 0 240 240" role="img" aria-label="Konu bazlı eksiklik daire grafiği">
        {coloredSlices.length === 1 ? (
          <circle cx="120" cy="120" r="102" fill={coloredSlices[0].color} stroke="#ffffff" strokeWidth="2.5" />
        ) : (
          coloredSlices.map((sl) => (
            <path
              key={sl.topic}
              d={describePieSlice(120, 120, 102, sl.startAngle, sl.endAngle)}
              fill={sl.color}
              stroke="#ffffff"
              strokeWidth="2.5"
            />
          ))
        )}
      </svg>

      <div style={styles.legendList}>
        {coloredSlices.map((sl) => (
          <div
            key={sl.topic}
            style={{ ...styles.legendRow, ...(sl.isWeakest ? styles.legendRowWeakest : {}) }}
          >
            <span style={{ ...styles.legendSwatch, background: sl.color }} />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={styles.legendTitle}>
                {sl.topic}
                {sl.isWeakest && <span style={styles.weakestBadge}>Öncelikli</span>}
              </div>
              <div style={styles.legendMeta}>
                {sl.tests} test • Doğru: {sl.correct}/{sl.totalQuestions} • Başarı: %{sl.accuracyPct} • Pay: %{sl.pct}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function TopicLineChart({ series, weakestTopic, colorMap }) {
  if (!series.length) {
    return (
      <div style={styles.emptyChartBox}>
        Çizgi grafiği için bu sınıf grubunda en az 1 tamamlanmış konu testi gerekli.
      </div>
    );
  }

  const maxRuns = Math.max(1, ...series.map((s) => s.points.length));
  const width = 760;
  const height = 250;
  const padLeft = 48;
  const padRight = 24;
  const padTop = 20;
  const padBottom = 38;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;

  const getX = (idx) => (maxRuns === 1 ? padLeft + plotW / 2 : padLeft + (idx / (maxRuns - 1)) * plotW);
  const getY = (pct) => padTop + (1 - Math.max(0, Math.min(100, pct)) / 100) * plotH;

  return (
    <div style={styles.lineChartWrap}>
      <svg width="100%" viewBox={`0 0 ${width} ${height}`} style={{ maxWidth: width, height: "auto" }} role="img" aria-label="Konu konu başarı çizgi grafiği">
        {[0, 25, 50, 75, 100].map((tick) => {
          const y = getY(tick);
          return (
            <g key={tick}>
              <line x1={padLeft} y1={y} x2={width - padRight} y2={y} stroke="#ece4d8" strokeWidth="1" />
              <text x={padLeft - 8} y={y + 4} textAnchor="end" fontSize="11" fontWeight="600" fill="#78716c">
                %{tick}
              </text>
            </g>
          );
        })}
        {Array.from({ length: maxRuns }).map((_, idx) => (
          <text key={idx} x={getX(idx)} y={height - 12} textAnchor="middle" fontSize="11" fontWeight="600" fill="#78716c">
            {idx + 1}. Deneme
          </text>
        ))}
        {series.map((s) => {
          const isWeakest = s.topic === weakestTopic;
          const color = colorMap.get(s.topic) || "#ea580c";
          const coords = s.points.map((pt, i) => ({ x: getX(i), y: getY(pt.accuracyPct), pct: pt.accuracyPct }));
          const pathD = coords.map((c, i) => `${i === 0 ? "M" : "L"} ${c.x} ${c.y}`).join(" ");
          return (
            <g key={s.topic}>
              {coords.length > 1 && <path d={pathD} fill="none" stroke={color} strokeWidth={isWeakest ? 3 : 2} />}
              {coords.map((c, i) => (
                <circle key={i} cx={c.x} cy={c.y} r={isWeakest ? 5 : 3.8} fill={color} stroke="#ffffff" strokeWidth="1.5" />
              ))}
            </g>
          );
        })}
      </svg>

      <div style={styles.lineLegendGrid}>
        {series.map((s) => {
          const isWeakest = s.topic === weakestTopic;
          const color = colorMap.get(s.topic) || "#ea580c";
          const lastPct = s.points[s.points.length - 1]?.accuracyPct ?? 0;
          return (
            <div key={s.topic} style={{ ...styles.lineLegendItem, ...(isWeakest ? styles.legendRowWeakest : {}) }}>
              <span style={{ ...styles.lineSwatch, background: color }} />
              <span style={{ fontWeight: 600, fontSize: 13 }}>{s.topic}</span>
              <span style={{ color: "#78716c", fontSize: 12, fontVariantNumeric: "tabular-nums" }}>Son: %{lastPct}</span>
              {isWeakest && <span style={styles.weakestBadge}>Öncelikli</span>}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function QuestionVisual({ grade, spec }) {
  if (!spec) return null;
  const isGrade1 = grade === "1. Sınıf";
  const boxStyle = isGrade1 ? styles.grade1VisualBox : styles.visualBox;
  const palette = ["#ea580c", "#0d9488", "#d97706", "#6366f1", "#059669", "#78716c"];

  if (spec.kind === "bar_chart") {
    const bars = spec.bars || [];
    const maxVal = Math.max(1, ...bars.map((b) => b.value || 0), spec.showAvg && typeof spec.avg === "number" ? spec.avg : 0);
    const chartH = 116;
    return (
      <div style={boxStyle} aria-hidden="true">
        <svg width={Math.max(220, bars.length * 76 + 32)} height={chartH + 40} viewBox={`0 0 ${Math.max(220, bars.length * 76 + 32)} ${chartH + 40}`}>
          <line x1="24" y1={chartH + 10} x2={bars.length * 76 + 24} y2={chartH + 10} stroke="#d6cfc2" strokeWidth="1.5" />
          {bars.map((b, i) => {
            const h = Math.max(8, (b.value / maxVal) * (chartH - 16));
            const x = 40 + i * 72;
            const y = chartH + 10 - h;
            return (
              <g key={i}>
                <rect x={x} y={y} width="38" height={h} rx="7" fill={palette[i % palette.length]} />
                <text x={x + 19} y={y - 5} textAnchor="middle" fontSize="12" fontWeight="700" fill="#292524">{b.value}</text>
                <text x={x + 19} y={chartH + 26} textAnchor="middle" fontSize="12" fontWeight="600" fill="#78716c">{b.label}</text>
              </g>
            );
          })}
        </svg>
      </div>
    );
  }

  if (spec.kind === "prob_bars") {
    const target = Math.max(0, spec.target || 0);
    const other = Math.max(0, spec.other || 0);
    const total = Math.max(1, target + other);
    const targetPct = Math.round((target / total) * 100);
    return (
      <div style={boxStyle} aria-hidden="true">
        <div style={{ fontSize: 12, fontWeight: 600, color: "#44403c", marginBottom: 6 }}>
          Toplam: {target + other} ({spec.targetLabel}: {target}, {spec.otherLabel}: {other})
        </div>
        <div style={{ display: "flex", width: 280, height: 24, borderRadius: 8, overflow: "hidden", border: "1px solid #e7dfd3" }}>
          <div style={{ width: `${targetPct}%`, background: "#ea580c" }} />
          <div style={{ width: `${100 - targetPct}%`, background: "#0d9488" }} />
        </div>
      </div>
    );
  }

  return null;
}

export default function App() {
  const [gradeFilter, setGradeFilter] = useState("Tümü");
  const [activeTab, setActiveTab] = useState("test");

  const [savedState, setSavedState] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch {
      // ignore storage errors
    }
    return {
      selectedCaseId: INITIAL_CASES[0].id,
      testAttempts: [],
    };
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(savedState));
    } catch {
      // ignore storage errors
    }
  }, [savedState]);

  const filteredCases = useMemo(() => {
    if (gradeFilter === "Tümü") return INITIAL_CASES;
    return INITIAL_CASES.filter((c) => c.grade === gradeFilter);
  }, [gradeFilter]);

  const activeCase = useMemo(() => {
    return (
      filteredCases.find((c) => c.id === savedState.selectedCaseId) ||
      filteredCases[0] ||
      INITIAL_CASES[0]
    );
  }, [filteredCases, savedState.selectedCaseId]);

  const [testRunSeed, setTestRunSeed] = useState(1);
  const topicTestQuestions = useMemo(
    () => buildTopicTest(activeCase, QUESTIONS_PER_TOPIC, testRunSeed),
    [activeCase, testRunSeed]
  );

  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showHint, setShowHint] = useState(false);
  const [showMatiExplain, setShowMatiExplain] = useState(false);
  const [testCompleted, setTestCompleted] = useState(false);

  const resetTestState = () => {
    setCurrentIndex(0);
    setAnswers({});
    setShowHint(false);
    setShowMatiExplain(false);
    setTestCompleted(false);
  };

  const handleSelectCase = (caseId) => {
    setSavedState((prev) => ({ ...prev, selectedCaseId: caseId }));
    setTestRunSeed((s) => s + 1);
    resetTestState();
  };

  const handleNewTest = () => {
    setTestRunSeed((s) => s + 1);
    resetTestState();
  };

  const currentQuestion = topicTestQuestions[currentIndex] || topicTestQuestions[0];
  const selectedOption = answers[currentIndex];
  const answeredCount = Object.keys(answers).length;
  const progressPct = Math.round(((currentIndex + 1) / Math.max(1, topicTestQuestions.length)) * 100);

  const handleSelectOption = (idx) => {
    if (testCompleted) return;
    setAnswers((prev) => ({ ...prev, [currentIndex]: idx }));
  };

  const handleFinishTest = () => {
    let correctCount = 0;
    topicTestQuestions.forEach((q, idx) => {
      if (answers[idx] === q.correctIndex) correctCount += 1;
    });
    const total = topicTestQuestions.length || QUESTIONS_PER_TOPIC;
    const accuracyPct = Math.round((correctCount / total) * 100);

    const attempt = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      caseId: activeCase.id,
      grade: activeCase.grade,
      topic: activeCase.topic,
      correct: correctCount,
      totalQuestions: total,
      accuracyPct,
      createdAt: new Date().toISOString(),
    };

    setSavedState((prev) => ({
      ...prev,
      testAttempts: [...(prev.testAttempts || []), attempt],
    }));
    setTestCompleted(true);
  };

  const scopedAttempts = useMemo(() => {
    const list = savedState.testAttempts || [];
    if (gradeFilter === "Tümü") return list;
    return list.filter((a) => a.grade === gradeFilter);
  }, [savedState.testAttempts, gradeFilter]);

  const analytics = useMemo(() => {
    const totalTests = scopedAttempts.length;
    const totalQuestions = scopedAttempts.reduce((s, a) => s + (a.totalQuestions || 20), 0);
    const totalCorrect = scopedAttempts.reduce((s, a) => s + (a.correct || 0), 0);
    const overallAccuracy = totalQuestions > 0 ? Math.round((totalCorrect / totalQuestions) * 100) : 0;

    const byTopic = new Map();
    scopedAttempts.forEach((a) => {
      const key = a.topic;
      if (!byTopic.has(key)) {
        byTopic.set(key, { topic: key, tests: 0, correct: 0, totalQuestions: 0, points: [] });
      }
      const entry = byTopic.get(key);
      entry.tests += 1;
      entry.correct += a.correct || 0;
      entry.totalQuestions += a.totalQuestions || 20;
      entry.points.push({ accuracyPct: a.accuracyPct || 0 });
    });

    const topicRows = Array.from(byTopic.values()).map((t) => {
      const accuracyPct = t.totalQuestions > 0 ? Math.round((t.correct / t.totalQuestions) * 100) : 0;
      const wrong = Math.max(0, t.totalQuestions - t.correct);
      return { ...t, accuracyPct, wrong, weight: wrong + 1 };
    });

    const weakest = topicRows.length
      ? [...topicRows].sort((a, b) => a.accuracyPct - b.accuracyPct)[0]
      : null;

    const topics = topicRows.map((t) => t.topic);
    const colorMap = getTopicColorMap(topics, weakest?.topic);

    return {
      totalTests,
      totalQuestions,
      totalCorrect,
      overallAccuracy,
      topicRows,
      weakestTopic: weakest?.topic || null,
      colorMap,
    };
  }, [scopedAttempts]);

  const completedScore = useMemo(() => {
    let c = 0;
    topicTestQuestions.forEach((q, idx) => {
      if (answers[idx] === q.correctIndex) c += 1;
    });
    const total = topicTestQuestions.length || QUESTIONS_PER_TOPIC;
    return { correct: c, total, pct: Math.round((c / total) * 100) };
  }, [answers, topicTestQuestions]);

  return (
    <div style={styles.page}>
      <div style={styles.shell}>
        <header style={styles.topBar}>
          <div style={styles.brandBlock}>
            <div style={styles.brandMark}>M</div>
            <div>
              <div style={styles.eyebrow}>MEB 1–8. Sınıf Laboratuvarı</div>
              <h1 style={styles.title}>Matematik Konu Testi & Analiz</h1>
              <p style={styles.subtitle}>
                {getGradeGroupLabel(gradeFilter, activeCase?.grade)}
              </p>
            </div>
          </div>

          <div style={styles.segmented}>
            <button
              type="button"
              style={{ ...styles.segBtn, ...(activeTab === "test" ? styles.segActive : {}) }}
              onClick={() => setActiveTab("test")}
            >
              Konu Testi
              <span style={styles.segCount}>{topicTestQuestions.length}</span>
            </button>
            <button
              type="button"
              style={{ ...styles.segBtn, ...(activeTab === "analytics" ? styles.segActive : {}) }}
              onClick={() => setActiveTab("analytics")}
            >
              Analiz
              <span style={styles.segCount}>{scopedAttempts.length}</span>
            </button>
          </div>
        </header>

        <section style={styles.filterBar}>
          <div style={styles.filterGroup}>
            <label htmlFor="gradeSelect" style={styles.filterLabel}>Sınıf:</label>
            <select
              id="gradeSelect"
              value={gradeFilter}
              onChange={(e) => {
                setGradeFilter(e.target.value);
                setTestRunSeed((s) => s + 1);
                resetTestState();
              }}
              style={styles.select}
            >
              <option value="Tümü">Tümü (1–8. Sınıf)</option>
              {GRADES.map((g) => (
                <option key={g} value={g}>{g}</option>
              ))}
            </select>
          </div>

          <div style={styles.filterSummary}>
            <span>{filteredCases.length} konu</span>
            <span style={styles.dot}>•</span>
            <span>{getOptionCount(activeCase?.grade)} şıklı yapı</span>
            <span style={styles.dot}>•</span>
            <span>Yanıtlanan: {answeredCount}/{topicTestQuestions.length}</span>
          </div>
        </section>

        {activeTab === "test" ? (
          <div style={styles.gridMain}>
            <aside style={styles.sidebar}>
              <div style={styles.sidebarHeader}>
                <span style={styles.cardTitle}>Konular</span>
                <span style={styles.pillCount}>{filteredCases.length}</span>
              </div>
              <div style={styles.caseList}>
                {filteredCases.map((c) => {
                  const isActive = c.id === activeCase.id;
                  return (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => handleSelectCase(c.id)}
                      style={{ ...styles.caseItem, ...(isActive ? styles.caseItemActive : {}) }}
                    >
                      <div style={styles.caseMeta}>
                        <span>{c.grade}</span>
                        <span>{getOptionCount(c.grade)} şık</span>
                      </div>
                      <div style={styles.caseTopic}>{c.topic}</div>
                    </button>
                  );
                })}
              </div>
            </aside>

            <main style={styles.card}>
              <div style={styles.testHeaderRow}>
                <div style={styles.badgeRow}>
                  <span style={styles.badgePrimary}>{activeCase.grade}</span>
                  <span style={styles.badgeSecondary}>{activeCase.topic}</span>
                  {currentQuestion?.typeName && (
                    <span style={styles.badgeSecondary}>
                      {sanitizeQuestionText(currentQuestion.typeName)}
                    </span>
                  )}
                </div>
                <div style={styles.progressMeta}>
                  Soru {currentIndex + 1} / {topicTestQuestions.length}
                </div>
              </div>

              <div style={styles.progressTrack}>
                <div style={{ ...styles.progressFill, width: `${progressPct}%` }} />
              </div>

              <div style={styles.qNavGrid}>
                {topicTestQuestions.map((q, idx) => {
                  const isCurrent = idx === currentIndex;
                  const isAnswered = answers[idx] !== undefined;
                  return (
                    <button
                      key={q.index ?? idx}
                      type="button"
                      onClick={() => {
                        setCurrentIndex(idx);
                        setShowHint(false);
                        setShowMatiExplain(false);
                      }}
                      style={{
                        ...styles.qNumBtn,
                        ...(isAnswered ? styles.qNumAnswered : {}),
                        ...(isCurrent ? styles.qNumCurrent : {}),
                      }}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>

              {currentQuestion && (
                <>
                  <h2 style={styles.question}>{currentQuestion.question}</h2>
                  <QuestionVisual grade={activeCase.grade} spec={currentQuestion.visualSpec} />

                  <div style={styles.optionStack}>
                    {currentQuestion.options.map((opt, idx) => {
                      const isSelected = selectedOption === idx;
                      const isCorrect = idx === currentQuestion.correctIndex;
                      let stateStyle = {};
                      if (testCompleted) {
                        if (isCorrect) stateStyle = styles.optionCorrect;
                        else if (isSelected) stateStyle = styles.optionWrong;
                      } else if (isSelected) {
                        stateStyle = styles.optionSelected;
                      }

                      return (
                        <button
                          key={`${idx}-${opt}`}
                          type="button"
                          onClick={() => handleSelectOption(idx)}
                          style={{ ...styles.optionCard, ...stateStyle }}
                        >
                          <span
                            style={{
                              ...styles.indexPill,
                              ...(isSelected ? styles.indexPillSelected : {}),
                            }}
                          >
                            {String.fromCharCode(65 + idx)}
                          </span>
                          <span style={styles.optionText}>{opt}</span>
                        </button>
                      );
                    })}
                  </div>
                </>
              )}

              {showHint && (
                <div style={styles.alertOk}>
                  <strong>İpucu:</strong> {activeCase.hint}
                </div>
              )}

              {showMatiExplain && currentQuestion && (
                <div style={{ marginTop: 16 }}>
                  <MatiSpeechCard
                    title="Çözüm Yolu"
                    message={buildMatiExplanation(activeCase, currentQuestion, currentIndex + 1)}
                    scorePct={85}
                  />
                </div>
              )}

              <div style={styles.actionBar}>
                <div style={styles.actionGroup}>
                  <button
                    type="button"
                    style={styles.ghostBtn}
                    onClick={() => setShowHint((v) => !v)}
                  >
                    İpucu
                  </button>
                  <button
                    type="button"
                    style={styles.ghostBtn}
                    onClick={() => setShowMatiExplain((v) => !v)}
                  >
                    Mati Açıklasın
                  </button>
                  <button type="button" style={styles.secondaryBtn} onClick={handleNewTest}>
                    Yeni 20 Soru
                  </button>
                </div>

                <div style={styles.actionGroup}>
                  <button
                    type="button"
                    disabled={currentIndex === 0}
                    style={{ ...styles.ghostBtn, ...(currentIndex === 0 ? styles.btnDisabled : {}) }}
                    onClick={() => {
                      setCurrentIndex((i) => Math.max(0, i - 1));
                      setShowHint(false);
                      setShowMatiExplain(false);
                    }}
                  >
                    Önceki
                  </button>
                  <button
                    type="button"
                    disabled={currentIndex >= topicTestQuestions.length - 1}
                    style={{
                      ...styles.ghostBtn,
                      ...(currentIndex >= topicTestQuestions.length - 1 ? styles.btnDisabled : {}),
                    }}
                    onClick={() => {
                      setCurrentIndex((i) => Math.min(topicTestQuestions.length - 1, i + 1));
                      setShowHint(false);
                      setShowMatiExplain(false);
                    }}
                  >
                    Sonraki
                  </button>
                  <button type="button" style={styles.primaryBtn} onClick={handleFinishTest}>
                    Testi Bitir
                  </button>
                </div>
              </div>

              {testCompleted && (
                <div style={styles.answerKeyBox}>
                  <MatiSpeechCard
                    title={`Sonuç: ${completedScore.correct}/${completedScore.total} (%${completedScore.pct})`}
                    message={
                      completedScore.pct >= 80
                        ? "Harika gidiyorsun! Bu konuda kavramsal hakimiyetin yüksek."
                        : completedScore.pct >= 50
                        ? "Güzel temel var; aşağıdaki çözüm notlarını inceleyip bir set daha çözebilirsin."
                        : "Bu konuyu Mati Açıklasın ile adım adım tekrar edip yeni 20 soruluk setle pekiştirelim."
                    }
                    scorePct={completedScore.pct}
                  />

                  <div style={{ ...styles.answerKeyTitle, marginTop: 16 }}>Cevap Anahtarı</div>
                  <div style={styles.answerKeyList}>
                    {topicTestQuestions.map((q, idx) => {
                      const userIdx = answers[idx];
                      const ok = userIdx === q.correctIndex;
                      return (
                        <div
                          key={q.index ?? idx}
                          style={{
                            ...styles.answerKeyItem,
                            background: ok ? "#ecfdf5" : "#fff1f2",
                          }}
                        >
                          <div style={styles.answerKeyTop}>
                            <strong style={styles.answerKeyHeading}>
                              {idx + 1}. {q.question}
                            </strong>
                          </div>
                          <div style={styles.answerKeyBody}>
                            Senin cevabın: {userIdx !== undefined ? q.options[userIdx] : "Boş"} •
                            Doğru: {q.options[q.correctIndex]} • {q.solution}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </main>
          </div>
        ) : (
          <section style={styles.analyticsWrap}>
            <div style={styles.kpiGrid}>
              <div style={styles.kpiCard}>
                <div style={styles.kpiLabel}>Tamamlanan Test</div>
                <div style={styles.kpiValue}>{analytics.totalTests}</div>
              </div>
              <div style={styles.kpiCard}>
                <div style={styles.kpiLabel}>Genel Başarı</div>
                <div style={styles.kpiValue}>%{analytics.overallAccuracy}</div>
              </div>
              <div style={styles.kpiCard}>
                <div style={styles.kpiLabel}>Doğru / Toplam</div>
                <div style={styles.kpiValue}>
                  {analytics.totalCorrect}/{analytics.totalQuestions}
                </div>
              </div>
              <div style={styles.kpiCard}>
                <div style={styles.kpiLabel}>Öncelikli Konu</div>
                <div style={styles.kpiValueSmall}>{analytics.weakestTopic || "Henüz yok"}</div>
              </div>
            </div>

            <div style={styles.card}>
              <div style={styles.sectionTop}>
                <div>
                  <h2 style={styles.h2}>Konu Bazlı Eksiklik Dağılımı</h2>
                  <div style={styles.muted}>Yanlış ağırlığına göre öncelikli konular</div>
                </div>
                {analytics.weakestTopic && (
                  <span style={styles.tagChip}>Odak: {analytics.weakestTopic}</span>
                )}
              </div>
              <div style={{ marginTop: 18 }}>
                <TopicPieChart
                  slices={analytics.topicRows}
                  weakestTopic={analytics.weakestTopic}
                  colorMap={analytics.colorMap}
                />
              </div>
            </div>

            <div style={styles.card}>
              <div style={styles.sectionTop}>
                <div>
                  <h2 style={styles.h2}>Deneme Başarı Eğrisi</h2>
                  <div style={styles.muted}>Konulara göre yüzde değişimi</div>
                </div>
              </div>
              <div style={{ marginTop: 18 }}>
                <TopicLineChart
                  series={analytics.topicRows}
                  weakestTopic={analytics.weakestTopic}
                  colorMap={analytics.colorMap}
                />
              </div>
            </div>
          </section>
        )}

        <footer style={styles.footer}>
          <span>Azra Güleç • Matematik Laboratuvarı</span>
          <span>20 Tekrarsız Soru • {QUESTIONS_PER_TOPIC} Hedef</span>
        </footer>
      </div>
    </div>
  );
}