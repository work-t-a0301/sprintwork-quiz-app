const questions = [
  {
    question: "日本で面積が最も大きい都道府県はどこですか？",
    choices: ["岩手県", "長野県", "北海道", "福島県"],
    answer: 2,
    explanation: "北海道の面積は約83,424km²で、日本の総面積の約22%を占めます。2位の岩手県（約15,275km²）と比べても5倍以上の広さです。"
  },
  {
    question: "太陽系の惑星の中で最も大きいのはどれですか？",
    choices: ["土星", "天王星", "海王星", "木星"],
    answer: 3,
    explanation: "木星は太陽系最大の惑星で、直径は地球の約11倍。質量は他の7つの惑星を合わせた2倍以上あります。"
  },
  {
    question: "水の化学式として正しいのはどれですか？",
    choices: ["CO₂", "H₂O", "NaCl", "O₂"],
    answer: 1,
    explanation: "水（H₂O）は水素原子2個と酸素原子1個からなる化合物です。CO₂は二酸化炭素、NaClは食塩、O₂は酸素分子です。"
  },
  {
    question: "2020年の東京オリンピックで日本が獲得した金メダルの数はいくつですか？",
    choices: ["16個", "27個", "22個", "13個"],
    answer: 1,
    explanation: "2021年に開催された東京2020オリンピックで日本は金メダル27個を獲得し、史上最多を記録しました。夏季五輪の金メダル数で世界3位でした。"
  },
  {
    question: "「三権分立」において、日本の立法権を担う機関はどれですか？",
    choices: ["内閣", "裁判所", "天皇", "国会"],
    answer: 3,
    explanation: "三権分立とは、国家権力を立法・行政・司法に分ける仕組みです。立法権は国会、行政権は内閣、司法権は裁判所がそれぞれ担います。"
  },
  {
    question: "日本の国鳥として正しいのはどれですか？",
    choices: ["ツル", "フクロウ", "キジ", "ハクチョウ"],
    answer: 2,
    explanation: "キジは1947年に日本の国鳥に指定されました。雄は美しい羽色を持ち、一万円札（旧券）の裏にも描かれていました。"
  },
  {
    question: "「吾輩は猫である」の作者はだれですか？",
    choices: ["芥川龍之介", "太宰治", "森鴎外", "夏目漱石"],
    answer: 3,
    explanation: "「吾輩は猫である」は夏目漱石が1905年に発表した長編小説です。猫の視点から人間社会を風刺したユーモラスな作品で、漱石の出世作となりました。"
  },
  {
    question: "青森県が日本一の生産量を誇る農産物はどれですか？",
    choices: ["みかん", "ぶどう", "もも", "りんご"],
    answer: 3,
    explanation: "青森県のりんご生産量は全国の約60%を占めます。冷涼な気候と昼夜の寒暖差がりんごの栽培に適しており、江戸時代末期から栽培が始まりました。"
  },
  {
    question: "オリンピックの五輪旗に使われていない色はどれですか？",
    choices: ["青", "緑", "紫", "赤"],
    answer: 2,
    explanation: "五輪旗の5色は「青・黄・黒・緑・赤」です。これらは白地と合わせると当時のすべての国旗の色を含むとされています。紫は使われていません。"
  },
  {
    question: "富士山の標高として正しいのはどれですか？",
    choices: ["3,567m", "3,990m", "3,412m", "3,776m"],
    answer: 3,
    explanation: "富士山の標高は3,776mで、日本最高峰の山です。静岡県と山梨県にまたがる活火山で、2013年にユネスコの世界文化遺産に登録されました。"
  }
];

let currentIndex = 0;
let score = 0;
let answered = false;

const quizScreen    = document.getElementById("quiz-screen");
const resultScreen  = document.getElementById("result-screen");
const questionText  = document.getElementById("question-text");
const choicesEl     = document.getElementById("choices");
const feedbackEl    = document.getElementById("feedback");
const feedbackText  = document.getElementById("feedback-text");
const explanationEl = document.getElementById("explanation");
const btnNext       = document.getElementById("btn-next");
const progressText  = document.getElementById("progress-text");
const progressFill  = document.getElementById("progress-fill");
const scoreText     = document.getElementById("score-text");
const resultMessage = document.getElementById("result-message");
const btnRetry      = document.getElementById("btn-retry");

function loadQuestion() {
  answered = false;
  const q = questions[currentIndex];

  progressText.textContent = `問題 ${currentIndex + 1} / ${questions.length}`;
  progressFill.style.width = `${(currentIndex / questions.length) * 100}%`;

  questionText.textContent = q.question;

  choicesEl.innerHTML = "";
  q.choices.forEach((choice, i) => {
    const btn = document.createElement("button");
    btn.className = "choice-btn";
    btn.textContent = `${["A", "B", "C", "D"][i]}．${choice}`;
    btn.addEventListener("click", () => handleAnswer(i));
    choicesEl.appendChild(btn);
  });

  feedbackEl.hidden = true;
  feedbackEl.className = "feedback";
  btnNext.hidden = true;
}

function handleAnswer(selectedIndex) {
  if (answered) return;
  answered = true;

  const q = questions[currentIndex];
  const isCorrect = selectedIndex === q.answer;
  if (isCorrect) score++;

  const buttons = choicesEl.querySelectorAll(".choice-btn");
  buttons.forEach((btn, i) => {
    btn.disabled = true;
    if (i === q.answer) btn.classList.add("correct");
    if (i === selectedIndex && !isCorrect) btn.classList.add("incorrect");
  });

  feedbackEl.hidden = false;
  if (isCorrect) {
    feedbackEl.classList.add("correct");
    feedbackText.textContent = "正解！";
  } else {
    feedbackEl.classList.add("incorrect");
    feedbackText.textContent = `不正解　正解は「${["A", "B", "C", "D"][q.answer]}．${q.choices[q.answer]}」`;
  }
  explanationEl.textContent = q.explanation;

  const isLast = currentIndex === questions.length - 1;
  btnNext.textContent = isLast ? "結果を見る" : "次の問題へ";
  btnNext.hidden = false;
}

function showResult() {
  progressFill.style.width = "100%";

  quizScreen.hidden = true;
  resultScreen.hidden = false;

  scoreText.textContent = `${questions.length}問中 ${score}問正解`;

  const ratio = score / questions.length;
  if (ratio === 1) {
    resultMessage.textContent = "満点です！素晴らしい！全問正解おめでとうございます。";
  } else if (ratio >= 0.8) {
    resultMessage.textContent = "優秀です！あと少しで満点でした。";
  } else if (ratio >= 0.6) {
    resultMessage.textContent = "なかなかの実力です！復習してもう一度挑戦してみましょう。";
  } else {
    resultMessage.textContent = "もう少し勉強が必要かも。再挑戦してスコアアップを目指しましょう！";
  }
}

function restart() {
  currentIndex = 0;
  score = 0;
  answered = false;
  resultScreen.hidden = true;
  quizScreen.hidden = false;
  loadQuestion();
}

btnNext.addEventListener("click", () => {
  currentIndex++;
  if (currentIndex < questions.length) {
    loadQuestion();
  } else {
    showResult();
  }
});

btnRetry.addEventListener("click", restart);

loadQuestion();
