// Initialize Telegram Web App compatibility
let tg = window.Telegram && window.Telegram.WebApp;
if (tg) {
  tg.expand();
}

// Quiz questions database
const quizQuestions = [
  {
    question: "What is the capital of France?",
    options: ["London", "Berlin", "Paris", "Madrid"],
    correctAnswer: 2 // Paris (index 2)
  },
  {
    question: "Which planet is known as the Red Planet?",
    options: ["Venus", "Mars", "Jupiter", "Saturn"],
    correctAnswer: 1 // Mars (index 1)
  },
  {
    question: "What is the largest ocean on Earth?",
    options: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean"],
    correctAnswer: 3 // Pacific Ocean (index 3)
  },
  {
    question: "Which element has the chemical symbol 'O'?",
    options: ["Gold", "Oxygen", "Osmium", "Oganesson"],
    correctAnswer: 1 // Oxygen (index 1)
  },
  {
    question: "Which animal is known as the 'King of the Jungle'?",
    options: ["Tiger", "Lion", "Elephant", "Giraffe"],
    correctAnswer: 1 // Lion (index 1)
  },
  {
    question: "What's the smallest prime number?",
    options: ["0", "1", "2", "3"],
    correctAnswer: 2 // 2 (index 2)
  },
  {
    question: "How many continents are there on Earth?",
    options: ["5", "6", "7", "8"],
    correctAnswer: 2 // 7 (index 2)
  },
  {
    question: "Which planet has the most moons?",
    options: ["Jupiter", "Saturn", "Uranus", "Neptune"],
    correctAnswer: 1 // Saturn (index 1)
  },
  {
    question: "What's the hardest natural substance on Earth?",
    options: ["Gold", "Iron", "Diamond", "Platinum"],
    correctAnswer: 2 // Diamond (index 2)
  },
  {
    question: "Which of these is not a primary color?",
    options: ["Red", "Blue", "Green", "Yellow"],
    correctAnswer: 3 // Yellow (index 3)
  }
];

// Battle buffs/debuffs
const earningsBuffs = {
  correct: {
    earnings: 1.5, // 50% earnings increase
    bonus: 1.3, // 30% bonus increase
    multiplier: 1.2  // 20% multiplier increase
  },
  incorrect: {
    earnings: 0.8, // 20% earnings decrease
    bonus: 0.7, // 30% bonus decrease
    multiplier: 0.8  // 20% multiplier decrease
  }
};

// Variables to store quiz state
let currentQuiz = null;
let userBuffs = {
  damage: 1,
  healing: 1,
  defense: 1
};

// DOM Elements
const quizContainer = document.getElementById('earnings-quiz-container');
const questionElement = document.getElementById('earnings-quiz-question');
const optionsContainer = document.getElementById('earnings-quiz-options');
const startEarningsButton = document.getElementById('start-earnings-button');
const earningsContainer = document.getElementById('earnings-container');
const quizResultElement = document.getElementById('quiz-result');

// Get a random quiz question
function getRandomQuiz() {
  const randomIndex = Math.floor(Math.random() * quizQuestions.length);
  return quizQuestions[randomIndex];
}

// Show quiz before earnings challenge
function showEarningsQuiz() {
  // Hide earnings area, show quiz
  earningsContainer.style.display = 'none';
  quizContainer.style.display = 'block';
  startEarningsButton.style.display = 'none';
  
  // Get a random quiz
  currentQuiz = getRandomQuiz();
  
  // Display question
  questionElement.textContent = currentQuiz.question;
  
  // Clear previous options
  optionsContainer.innerHTML = '';
  
  // Add options
  currentQuiz.options.forEach((option, index) => {
    const optionButton = document.createElement('div');
    optionButton.className = 'earnings-quiz-option';
    optionButton.textContent = option;
    optionButton.dataset.index = index;
    
    optionButton.addEventListener('click', function() {
      // Check if correct
      const selectedIndex = parseInt(this.dataset.index);
      const isCorrect = selectedIndex === currentQuiz.correctAnswer;
      
    // Apply visual feedback
      if (isCorrect) {
        this.classList.add('correct');
        quizResultElement.textContent = 'Correct! You gained earnings boost!';
        // Apply buffs
        userBuffs.earnings = earningsBuffs.correct.earnings;
        userBuffs.bonus = earningsBuffs.correct.bonus;
        userBuffs.multiplier = earningsBuffs.correct.multiplier;      } else {
        this.classList.add('incorrect');
        document.querySelectorAll('.earnings-quiz-option')[currentQuiz.correctAnswer].classList.add('correct');
        quizResultElement.textContent = 'Incorrect! Your earnings were reduced.';
        // Apply debuffs
        userBuffs.earnings = earningsBuffs.incorrect.earnings;
        userBuffs.bonus = earningsBuffs.incorrect.bonus;
        userBuffs.multiplier = earningsBuffs.incorrect.multiplier;
      }
      
      // Disable all options
      document.querySelectorAll('.earnings-quiz-option').forEach(opt => {
        opt.style.pointerEvents = 'none';
      });
        // Show start earnings button after a delay
      setTimeout(() => {
        startEarningsButton.style.display = 'block';
      }, 1500);
    });
    
    optionsContainer.appendChild(optionButton);
  });
}

// Start the earnings challenge
function startEarnings() {
  // Save buffs to localStorage for earnings.js to use
  localStorage.setItem('earningsBuffs', JSON.stringify(userBuffs));
  
  // Hide quiz, show earnings
  quizContainer.style.display = 'none';
  earningsContainer.style.display = 'block';
    // Call the original startEarnings function
  if (typeof window.originalStartEarnings === 'function') {
    window.originalStartEarnings();
  }
}

// Initialize the earnings quiz system
function initEarningsQuiz() {
  // Hide earnings container initially
  if (earningsContainer) {
    earningsContainer.style.display = 'none';
  }
  
  // Show quiz first
  showEarningsQuiz();
  
  // Set up start earnings button
  if (startEarningsButton) {
    startEarningsButton.addEventListener('click', startEarnings);
  }
}

// Initialize when the page loads
window.onload = function() {
  initEarningsQuiz();
  
  // Load theme preference
  const savedTheme = localStorage.getItem("preferred-theme");
  if (savedTheme) {
    document.body.className = savedTheme;
  } else {
    document.body.className = "colorful-theme";
  }
  
  // Navigation handling
  document.querySelectorAll(".icon").forEach(icon => {
    icon.addEventListener("click", function() {
      const action = this.getAttribute("data-action");
      if (action === "games") {
        window.location.href = "index.html";
      } else if (action === "stats") {
        window.location.href = "stats.html";
      } else if (action === "room") {
        window.location.href = "room.html";
      } else if (action === "inventory") {
        alert("Inventory is coming soon! 🎒");      } else if (action === "earnings") {
        window.location.href = "earnings.html";
      }
    });
  });
};