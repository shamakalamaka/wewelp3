// Initialize Telegram Web App compatibility
let tg = window.Telegram && window.Telegram.WebApp;
if (tg) {
  tg.expand();
}

// User data storage
let userData = {
  level: 4,
  coins: 35245,
  dailyProfit: 242,
  lastPlayed: new Date(),
  inventory: []
};

// Load user data from localStorage if it exists
function loadUserData() {
  const savedData = localStorage.getItem('walRiseUserData');
  if (savedData) {
    userData = JSON.parse(savedData);
  }
}

// Save user data to localStorage
function saveUserData() {
  localStorage.setItem('walRiseUserData', JSON.stringify(userData));
}

// Initialize the app
function initApp() {
  loadUserData();
  updateUserInterface();
  setupEventListeners();
}

// Update the UI with current user data
function updateUserInterface() {
  // Update currency display
  document.querySelector('.amount').textContent = userData.coins.toLocaleString();
  document.querySelector('.daily-profit').innerHTML = `+ ${userData.dailyProfit} W PROFIT<br>PER DAY`;
  
  // Update level display
  document.querySelector('.level-text').textContent = userData.level;
}

// Setup event listeners
function setupEventListeners() {
  // Bottom menu navigation
  document.querySelectorAll('.menu-item').forEach(item => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      const page = e.currentTarget.querySelector('span').textContent.toLowerCase();
      navigateTo(page);
    });
  });

  // Games section
  document.querySelector('.game.memory').addEventListener('click', () => {
    window.location.href = 'memory_intro.html';
  });

  document.querySelector('.game.math').addEventListener('click', () => {
    // Math game is scheduled for tomorrow, show notification
    alert('This game will be available tomorrow!');
  });

  // Feature buttons
  document.querySelectorAll('.feature').forEach(feature => {
    feature.addEventListener('click', (e) => {
      const featureText = e.currentTarget.querySelector('.feature-text').textContent;
      handleFeatureClick(featureText);
    });
  });
}

// Navigation handler
function navigateTo(page) {
  switch (page) {
    case 'game':
      // Already on game page
      break;
    case 'fight':
      window.location.href = 'battle.html';
      break;
    case 'hero':
      window.location.href = 'pet_customization.html';
      break;
    case 'room':
      window.location.href = 'room.html';
      break;
    case 'bag':
      window.location.href = 'inventory.html';
      break;
  }
}

// Feature click handler
function handleFeatureClick(feature) {
  switch (feature.toLowerCase()) {
    case 'ежедневная\nнаграда':
      alert('Collect your daily reward!');
      break;
    case 'ежедневная\nигра':
      window.location.href = 'memory_intro.html';
      break;
    case 'развивайся':
      window.location.href = 'stats.html';
      break;
  }
}

// Initialize the app when the document is ready
document.addEventListener('DOMContentLoaded', initApp);
    } else if (gameType === "math") {
      window.location.href = "math_intro.html";
    }
  });
});

// Theme switcher functionality
const themeButtons = document.querySelectorAll(".theme-switcher button");
themeButtons.forEach(button => {
  button.addEventListener("click", function() {
    const themeClass = this.id;
    document.body.className = themeClass;
    localStorage.setItem("preferred-theme", themeClass);
  });
});

// Load saved theme preference
function loadThemePreference() {
  const savedTheme = localStorage.getItem("preferred-theme");
  if (savedTheme) {
    document.body.className = savedTheme;
  } else {
    // Default to colorful theme if none is set
    document.body.className = "colorful-theme";
  }
}

// Initialize the app when the page loads
window.onload = function() {
  initApp();
};