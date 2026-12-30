import { getOptionCount } from "./curriculumData";

const BOOK_TEMPLATES = {
  "1. Sınıf": [
    {
      topicMatch: "Toplama",
      question: "Bir sepetteki 7 elmaya 4 elma eklendi. Sepette kaç elma oldu?",
      correct: "11",
      distractors: ["9", "13"],
      solution: "7 + 4 = 11.",
    },
    {
      topicMatch: "Çıkarma",
      question:
        "18 sayfalık defterin 6 sayfasını okudun; yarın da 5 sayfa okuyacaksın. Okunmamış kaç sayfa kalır?",
      correct: "7",
      distractors: ["12", "13"],
      solution: "Toplam okunan 6 + 5 = 11 sayfa; kalan 18 − 11 = 7 sayfa.",
    },
  ],
  "2. Sınıf": [
    {
      topicMatch: "Toplama",
      question: "24 bilyenin 18 fazlası kaçtır?",
      correct: "42",
      distractors: ["32", "46"],
      solution: "24 + 18 = 42.",
    },
    {
      topicMatch: "Çıkarma",
      question: "65 sayfalık kitabın 29 sayfası okundu. Kaç sayfa kaldı?",
      correct: "36",
      distractors: ["44", "34"],
      solution: "65 − 29 = 36.",
    },
  ],
  "3. Sınıf": [
    {
      topicMatch: "Çarpma",
      question: "6 kutunun her birinde 8 kalem vardır. Toplam kaç kalem olur?",
      correct: "48",
      distractors: ["42", "54"],
      solution: "6 × 8 = 48.",
    },
    {
      topicMatch: "Bölme",
      question: "56 ceviz 7 çocuğa eşit paylaştırılırsa her birine kaç ceviz düşer?",
      correct: "8",
      distractors: ["7", "9"],
      solution: "56 ÷ 7 = 8.",
    },
  ],
  "4. Sınıf": [
    {
      topicMatch: "Kesir",
      question: "36 sayfalık kitabın 1/4'ü kaç sayfadır?",
      correct: "9",
      distractors: ["12", "6"],
      solution: "36 ÷ 4 = 9.",
    },
    {
      topicMatch: "Zaman",
      question: "145 dakika kaç saat kaç dakikadır?",
      correct: "2 saat 25 dk",
      distractors: ["2 saat 15 dk", "3 saat 25 dk"],
      solution: "120 dk = 2 saat; kalan 25 dakika.",
    },
  ],
  "5. Sınıf": [
    {
      topicMatch: "Kesir",
      question:
        "Bir yolun önce 2/5'i, sonra kalan yolun 1/3'ü asfaltlandı. Yolun hangi kesri asfaltlanmış oldu?",
      correct: "3/5",
      distractors: ["1/3", "4/5", "2/15"],
      solution: "Kalan yol 3/5; bunun 1/3'ü 1/5 eder. Toplam 2/5 + 1/5 = 3/5.",
    },
  ],
  "6. Sınıf": [
    {
      topicMatch: "Oran",
      question:
        "Bir karışımda limon suyu ve su oranı 2/3'tür. 10 bardak limon suyu kullanılırsa toplam kaç bardak karışım olur?",
      correct: "25",
      distractors: ["15", "20", "30"],
      solution: "2 kat = 10 ise 1 kat = 5; su 15, toplam 10 + 15 = 25.",
    },
    {
      topicMatch: "Tam Sayı",
      question: "Sayı doğrusunda −4'ün 7 birim sağındaki tam sayı kaçtır?",
      correct: "3",
      distractors: ["−11", "11", "−3"],
      solution: "−4 + 7 = 3.",
    },
    {
      topicMatch: "Kesir",
      question: "3/4 ÷ 1/2 işleminin sonucu kaçtır?",
      correct: "3/2",
      distractors: ["3/8", "1/2", "2/3"],
      solution: "3/4 × 2/1 = 6/4 = 3/2.",
    },
    {
      topicMatch: "Ondalık",
      question: "1,25 × 0,4 işleminin sonucu kaçtır?",
      correct: "0,5",
      distractors: ["5", "0,05", "0,45"],
      solution: "1,25 × 0,4 = 0,50 = 0,5.",
    },
    {
      topicMatch: "Cebirsel",
      question: "3x + 5 ifadesinde x = 4 için değer kaçtır?",
      correct: "17",
      distractors: ["12", "15", "27"],
      solution: "3(4) + 5 = 17.",
    },
    {
      topicMatch: "Veri",
      question: "12, 18, 15, 19 veri grubunun aritmetik ortalaması kaçtır?",
      correct: "16",
      distractors: ["15", "17", "18"],
      solution: "(12 + 18 + 15 + 19) ÷ 4 = 64 ÷ 4 = 16.",
    },
    {
      topicMatch: "Alan",
      question: "Tabanı 10 cm ve yüksekliği 6 cm olan üçgenin alanı kaç cm²'dir?",
      correct: "30",
      distractors: ["60", "16", "20"],
      solution: "(10 × 6) ÷ 2 = 30 cm².",
    },
    {
      topicMatch: "Hacim",
      question: "Ayrıtları 3 cm, 4 cm ve 5 cm olan dikdörtgenler prizmasının hacmi kaç cm³'tür?",
      correct: "60",
      distractors: ["12", "47", "120"],
      solution: "3 × 4 × 5 = 60 cm³.",
    },
  ],
  "7. Sınıf": [
    {
      topicMatch: "Denklem",
      question:
        "Bir sayının 3 katının 4 eksiği, aynı sayının 5 katının 12 eksiğine eşittir. Bu sayı kaçtır?",
      correct: "4",
      distractors: ["8", "2", "6"],
      solution: "3x − 4 = 5x − 12 ⇒ 2x = 8 ⇒ x = 4.",
    },
  ],
  "8. Sınıf": [
    {
      topicMatch: "Olasılık",
      question:
        "Bir torbada 4 kırmızı, 5 mavi ve 3 sarı bilye vardır. Rastgele çekilen bir bilyenin kırmızı olmama olasılığı kaçtır?",
      correct: "2/3",
      distractors: ["1/3", "4/12", "5/12"],
      solution: "Toplam 12 bilye; kırmızı olmayan 5 + 3 = 8 bilye. 8/12 = 2/3.",
    },
  ],
};

function buildOptions(correct, distractors, optionCount, seed) {
  const unique = [String(correct)];
  for (const d of distractors) {
    const s = String(d);
    if (!unique.includes(s)) unique.push(s);
    if (unique.length >= optionCount) break;
  }
  let step = 1;
  while (unique.length < optionCount) {
    const num = Number(correct);
    const candidate = Number.isFinite(num) ? String(num + step * 2) : `${correct} (${step})`;
    if (!unique.includes(candidate)) unique.push(candidate);
    step += 1;
  }
  const slice = unique.slice(0, optionCount);
  const shift = Math.abs(seed) % slice.length;
  const rotated = slice.map((_, idx) => slice[(idx + shift) % slice.length]);
  return {
    options: rotated,
    correctIndex: rotated.indexOf(String(correct)),
  };
}

export function getBookStyleQuestions(activeCase, maxCount = 6, seed = 1) {
  if (!activeCase) return [];
  const gradePool = BOOK_TEMPLATES[activeCase.grade] || [];
  const topicLower = String(activeCase.topic || "").toLocaleLowerCase("tr-TR");

  const matched = gradePool.filter((item) =>
    topicLower.includes(item.topicMatch.toLocaleLowerCase("tr-TR"))
  );
  if (!matched.length) return [];

  const optCount = getOptionCount(activeCase.grade);
  const offset = Math.abs(Number(seed) || 0) % matched.length;
  const ordered = matched.map((_, idx) => matched[(idx + offset) % matched.length]);

  return ordered.slice(0, maxCount).map((tpl, idx) => {
    const { options, correctIndex } = buildOptions(
      tpl.correct,
      tpl.distractors,
      optCount,
      seed + idx
    );
    return {
      caseId: activeCase.id,
      grade: activeCase.grade,
      topic: activeCase.topic,
      question: tpl.question,
      options,
      correctIndex,
      typeName: "Soru Bankası Kalıbı",
      solution: tpl.solution,
      isNewGen: true,
      scenarioNote: "Test kitaplarındaki çok adımlı kalıp; önce ara değeri bul.",
    };
  });
}