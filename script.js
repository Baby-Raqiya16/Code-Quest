const storyBox = document.getElementById("storyBox");
const puzzleBox = document.getElementById("puzzleBox");
const codeInput = document.getElementById("codeInput");
const feedback = document.getElementById("feedback");

let level = 0;

const levels = [
  {
    story: "You wake up in a digital forest. A glowing terminal asks: What is 2 + 2?",
    puzzle: "Write code that returns 4.",
    test: (code) => eval(code) === 4
  },
  {
    story: "A bridge appears. It needs a password: reverse the word 'Somalia'.",
    puzzle: "Write a function that returns 'ailamoS'.",
    test: (code) => {
      const fn = eval(code);
      return typeof fn === "function" && fn("Somalia") === "ailamoS";
    }
  },
  {
    story: "A gate blocks your path. It asks for the sum of all even numbers from 1 to 10.",
    puzzle: "Write code that returns 30.",
    test: (code) => eval(code) === 30
  }
];

function loadLevel() {
  const current = levels[level];
  storyBox.textContent = current.story;
  puzzleBox.textContent = current.puzzle;
  codeInput.value = "";
  feedback.textContent = "";
}

function checkAnswer() {
  const code = codeInput.value;
  try {
    if (levels[level].test(code)) {
      feedback.textContent = "✅ Correct! Moving to next level...";
      level++;
      if (level < levels.length) {
        setTimeout(loadLevel, 1500);
      } else {
        storyBox.textContent = "🎉 You've completed CodeQuest!";
        puzzleBox.textContent = "";
        codeInput.style.display = "none";
      }
    } else {
      feedback.textContent = "❌ Incorrect. Try again.";
    }
  } catch {
    feedback.textContent = "⚠️ Error in your code.";
  }
}

loadLevel();