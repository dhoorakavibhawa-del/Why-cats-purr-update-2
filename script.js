
const questions = [
  {
    question: "1. What is one reason cats purr?",
    answers: [
      "To show comfort and affection",
      "To fly",
      "To change their colour",
      "To bark"
    ],
    correct: 0
  },
  {
    question: "2. Can cats purr when they feel stressed?",
    answers: [
      "Never",
      "Yes, sometimes",
      "Only when sleeping",
      "No, impossible"
    ],
    correct: 1
  },
  {
    question: "3. Which body part helps produce a purr?",
    answers: [
      "Tail",
      "Paws",
      "Voice box",
      "Ears"
    ],
    correct: 2
  },
  {
    question: "4. How can cats show affection?",
    answers: [
      "Slow blinking",
      "Biting everything",
      "Running away every time",
      "Making themselves invisible"
    ],
    correct: 0
  },
  {
    question: "5. Does purring always mean a cat is happy?",
    answers: [
      "Yes, always",
      "No, cats may also purr when stressed or in pain",
      "Only at night",
      "Only when hungry"
    ],
    correct: 1
  }
];

let currentQuestion = 0;
let totalScore = 0;
let answered = false;

const questionNumber = document.getElementById("question-number");
const scoreDisplay = document.getElementById("score");
const questionText = document.getElementById("question");
const answersContainer = document.getElementById("answers");
const feedback = document.getElementById("feedback");
const progress = document.getElementById("progress");
const nextButton = document.getElementById("next-button");
const result = document.getElementById("result");
const resultText = document.getElementById("result-text");
const restartButton = document.getElementById("restart-button");

function loadQuestion() {
  answered = false;

  const q = questions[currentQuestion];

  questionNumber.textContent =
    "Question " + (currentQuestion + 1) + " / " + questions.length;

  scoreDisplay.textContent = "Score: " + totalScore;

  questionText.textContent = q.question;

  progress.style.width =
    (currentQuestion / questions.length * 100) + "%";

  answersContainer.innerHTML = "";
  feedback.textContent = "";
  nextButton.hidden = true;
  result.hidden = true;
  questionText.hidden = false;
  answersContainer.hidden = false;

  q.answers.forEach(function(answer, index) {
    const button = document.createElement("button");

    button.className = "answer-btn";
    button.textContent = answer;

    button.addEventListener("click", function() {
      checkAnswer(index, button);
    });

    answersContainer.appendChild(button);
  });
}

function checkAnswer(selected, selectedButton) {
  if (answered) return;

  answered = true;

  const q = questions[currentQuestion];
  const allButtons = answersContainer.querySelectorAll("button");

  allButtons.forEach(function(button) {
    button.disabled = true;
  });

  if (selected === q.correct) {
    totalScore++;
    selectedButton.classList.add("correct");
    feedback.textContent = "🎉 Correct! Great job!";
    feedback.style.color = "#238a46";
  } else {
    selectedButton.classList.add("wrong");
    allButtons[q.correct].classList.add("correct");

    feedback.textContent =
      "Not quite! The correct answer is: " +
      q.answers[q.correct];

    feedback.style.color = "#d34d4d";
  }

  scoreDisplay.textContent = "Score: " + totalScore;
  nextButton.hidden = false;

  if (currentQuestion === questions.length - 1) {
    nextButton.textContent = "See My Result 🏆";
  } else {
    nextButton.textContent = "Next Question →";
  }
}

function showResult() {
  questionText.hidden = true;
  answersContainer.hidden = true;
  feedback.textContent = "";
  nextButton.hidden = true;

  progress.style.width = "100%";

  result.hidden = false;

  resultText.textContent =
    "You got " + totalScore + " out of " +
    questions.length + " correct answers!";

  if (totalScore === 5) {
    resultText.textContent += " Perfect score! You are a Cat Expert! 🐱";
  } else if (totalScore >= 3) {
    resultText.textContent += " Well done! You know a lot about cats!";
  } else {
    resultText.textContent += " Keep learning about our furry friends!";
  }

  questionNumber.textContent = "Quiz Completed!";
}

nextButton.addEventListener("click", function() {
  if (!answered) return;

  if (currentQuestion < questions.length - 1) {
    currentQuestion++;
    loadQuestion();
  } else {
    showResult();
  }
});

restartButton.addEventListener("click", function() {
  currentQuestion = 0;
  totalScore = 0;
  loadQuestion();
});

loadQuestion();
