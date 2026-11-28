const questions = [
  { q: "عربی میں کلمے کی کتنی اقسام ہیں؟", options: ["دو", "تین", "چار", "پانچ"], answer: 1, why: "کلمے کی تین اقسام ہیں: اسم، فعل اور حرف۔" },
  { q: "بِ کا گرامر میں کیا نام ہے؟", options: ["اسم", "فعل", "حرفِ جر", "صفت"], answer: 2, why: "بِ حرفِ جر ہے۔" },
  { q: "حرفِ جر اپنے بعد آنے والے اسم کو کیا کرتا ہے؟", options: ["مرفوع", "مجرور", "منصوب", "مجزوم"], answer: 1, why: "حرفِ جر کے بعد آنے والا اسم مجرور ہوتا ہے۔" },
  { q: "بِسْمِ اللّٰهِ میں اسْمِ کیا ہے؟", options: ["مضاف", "مضاف الیہ", "فعل", "حرف"], answer: 0, why: "اسْمِ مضاف ہے۔" },
  { q: "بِسْمِ اللّٰهِ میں اللّٰهِ کیا ہے؟", options: ["مضاف", "مضاف الیہ", "صفت", "فعل"], answer: 1, why: "اللّٰهِ مضاف الیہ ہے۔" },
  { q: "مضاف الیہ ہمیشہ کس حالت میں ہوتا ہے؟", options: ["مرفوع", "منصوب", "مجرور", "مجزوم"], answer: 2, why: "مضاف الیہ ہمیشہ مجرور ہوتا ہے۔" },
  { q: "الرَّحْمٰنِ اور الرَّحِيْمِ کس کی صفات ہیں؟", options: ["کتاب کی", "اللہ تعالیٰ کی", "انسان کی", "فرشتوں کی"], answer: 1, why: "یہ دونوں اللہ تعالیٰ کی صفات ہیں۔" },
  { q: "کسی اسم کی خوبی یا خاصیت بیان کرنے والے لفظ کو کیا کہتے ہیں؟", options: ["موصوف", "فعل", "صفت", "حرف"], answer: 2, why: "خوبی یا خاصیت بیان کرنے والا لفظ صفت کہلاتا ہے۔" },
  { q: "اس آیت میں شروع کرنے کا فعل کس حالت میں ہے؟", options: ["ظاہر", "محذوف", "ماضی", "مستقبل"], answer: 1, why: "أَبْدَأُ فعل محذوف کی تقدیر ہے۔" },
  { q: "أَبْدَأُ بِسْمِ اللّٰهِ کا مطلب کیا ہے؟", options: ["اللہ کے نام سے شروع کرتا ہوں", "اللہ سب سے بڑا ہے", "تمام تعریفیں اللہ کے لیے ہیں", "اللہ رحم فرمانے والا ہے"], answer: 0, why: "اس کا مطلب ہے: میں اللہ کے نام سے شروع کرتا ہوں۔" }
];

let current = 0;
let selected = null;
let score = 0;
const chosen = [];

const count = document.getElementById("question-count");
const scoreLive = document.getElementById("score-live");
const fill = document.getElementById("progress-fill");
const track = document.querySelector(".progress-track");
const caption = document.getElementById("progress-caption");
const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const feedback = document.getElementById("feedback");
const nextBtn = document.getElementById("next-btn");
const quiz = document.querySelector(".quiz");
const result = document.getElementById("result");

function renderQuestion() {
  const item = questions[current];
  selected = null;
  count.textContent = `سوال ${current + 1} / ${questions.length}`;
  scoreLive.textContent = `درست جواب: ${score}`;
  questionEl.textContent = item.q;
  optionsEl.innerHTML = "";
  feedback.textContent = "";
  feedback.className = "feedback";
  nextBtn.disabled = true;
  nextBtn.textContent = current === questions.length - 1 ? "نتیجہ دیکھیں" : "اگلا سوال ←";

  item.options.forEach((option, index) => {
    const button = document.createElement("button");
    button.className = "option";
    button.type = "button";
    button.innerHTML = `<span class="letter">${String.fromCharCode(65 + index)}</span><span></span>`;
    button.querySelector("span:last-child").textContent = option;
    button.addEventListener("click", () => choose(index));
    optionsEl.appendChild(button);
  });
  updateProgress();
}

function choose(index) {
  if (selected !== null) return;
  selected = index;
  const item = questions[current];
  chosen[current] = index;
  const buttons = [...optionsEl.querySelectorAll(".option")];
  buttons.forEach((button, i) => {
    button.disabled = true;
    if (i === item.answer) button.classList.add("correct");
    if (i === index && index !== item.answer) button.classList.add("wrong");
    if (i === index) button.classList.add("selected");
  });

  if (index === item.answer) {
    score++;
    feedback.textContent = "✓ شاباش! آپ کا جواب درست ہے۔ " + item.why;
    feedback.classList.add("good");
  } else {
    feedback.textContent = "✗ درست جواب: " + item.options[item.answer] + "۔ " + item.why;
    feedback.classList.add("bad");
  }
  scoreLive.textContent = `درست جواب: ${score}`;
  nextBtn.disabled = false;
  updateProgress();
}

function updateProgress() {
  const percent = Math.round((score / questions.length) * 100);
  fill.style.width = percent + "%";
  caption.textContent = `${percent}٪ درست جوابات`;
  track.setAttribute("aria-valuenow", String(score));
}

function showResult() {
  quiz.classList.add("hidden");
  result.classList.remove("hidden");
  document.getElementById("final-score").textContent = `${score} / ${questions.length}`;
  document.getElementById("result-message").textContent =
    score === 10 ? "ماشاءاللہ! تمام جوابات درست ہیں۔" :
    score >= 7 ? "بہت خوب! سبق اچھی طرح سمجھا ہے۔" :
    "اچھی کوشش! سبق دوبارہ پڑھ کر پھر ٹیسٹ دیں۔";

  const review = document.getElementById("answer-review");
  review.innerHTML = "";
  questions.forEach((item, i) => {
    const row = document.createElement("div");
    row.className = "review-item";
    const heading = document.createElement("strong");
    heading.textContent = `${i + 1}. ${item.q}`;
    const detail = document.createElement("small");
    const isRight = chosen[i] === item.answer;
    detail.textContent = `${isRight ? "✓ درست" : "✗ آپ کا جواب: " + item.options[chosen[i]]} | صحیح جواب: ${item.options[item.answer]} — ${item.why}`;
    row.append(heading, detail);
    review.appendChild(row);
  });
  fill.style.width = "100%";
  caption.textContent = "ٹیسٹ مکمل";
}

nextBtn.addEventListener("click", () => {
  if (current < questions.length - 1) {
    current++;
    renderQuestion();
  } else {
    showResult();
  }
});

document.getElementById("restart-btn").addEventListener("click", () => {
  current = 0; selected = null; score = 0; chosen.length = 0;
  result.classList.add("hidden");
  quiz.classList.remove("hidden");
  renderQuestion();
});

renderQuestion();
