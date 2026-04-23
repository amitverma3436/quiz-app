const questions = [
  { question: "HTML ka full form kya hai?", options: ["Hyper Trainer Marking Language", "Hyper Text Markup Language", "Hyper Text Marketing Language", "Hyper Tool Multi Language"], answer: 1 },
  { question: "CSS kis liye use hota hai?", options: ["Structure", "Styling", "Database", "Logic"], answer: 1 },
  { question: "JavaScript kya hai?", options: ["Programming Language", "Styling Language", "Database", "None"], answer: 0 },
  { question: "React kya hai?", options: ["Library", "Framework", "Language", "Database"], answer: 0 },
  { question: "HTML me heading tag kaun sa hai?", options: ["<h1>", "<head>", "<p>", "<div>"], answer: 0 },
  { question: "CSS me color change ka property?", options: ["font", "background", "color", "style"], answer: 2 },
  { question: "JS me variable declare ka keyword?", options: ["var", "int", "string", "define"], answer: 0 },
  { question: "Array kis me store hota hai?", options: ["Single value", "Multiple values", "Boolean", "None"], answer: 1 },
  { question: "DOM ka full form?", options: ["Document Object Model", "Data Object Model", "Digital Object Model", "None"], answer: 0 },
  { question: "JS kaha run hota hai?", options: ["Browser", "Server", "Both", "None"], answer: 2 }
];

let currentQuestion = 0;
let score = 0;
let timeLeft = 10;
let timer;
let answered = false;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const timeEl = document.getElementById("time");
const nextBtn = document.getElementById("nextBtn");
const resultBox = document.getElementById("result");
const scoreEl = document.getElementById("score");

function loadQuestion() {
  clearInterval(timer);
  timeLeft = 10;
  answered = false;
  startTimer();

  const q = questions[currentQuestion];
  questionEl.innerText = q.question;
  optionsEl.innerHTML = "";

  q.options.forEach((opt, index) => {
    const btn = document.createElement("button");
    btn.innerText = opt;
    btn.onclick = () => checkAnswer(index, btn);
    optionsEl.appendChild(btn);
  });
}

function startTimer() {
  timeEl.innerText = timeLeft;

  timer = setInterval(() => {
    timeLeft--;
    timeEl.innerText = timeLeft;

    if (timeLeft === 0) {
      clearInterval(timer);
      showCorrectAnswer();
      setTimeout(nextQuestion, 1000);
    }
  }, 1000);
}

function checkAnswer(selected, btn) {
  if (answered) return;
  answered = true;

  clearInterval(timer);

  const correct = questions[currentQuestion].answer;

  if (selected === correct) {
    btn.classList.add("correct");
    score++;
  } else {
    btn.classList.add("wrong");
  }

  showCorrectAnswer();
}

function showCorrectAnswer() {
  const correct = questions[currentQuestion].answer;
  const buttons = optionsEl.children;

  for (let i = 0; i < buttons.length; i++) {
    if (i === correct) {
      buttons[i].classList.add("correct");
    }
    buttons[i].disabled = true;
  }
}

nextBtn.onclick = nextQuestion;

function nextQuestion() {
  currentQuestion++;

  if (currentQuestion < questions.length) {
    loadQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  document.querySelector(".quiz-container").classList.add("hide");
  resultBox.classList.remove("hide");
  scoreEl.innerText = score + " / " + questions.length;
}

loadQuestion();