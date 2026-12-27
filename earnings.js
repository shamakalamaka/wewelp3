// Game state variables
let battleInProgress = false;
let playerCurrentHealth = 100;
let enemyCurrentHealth = 100;
let playerMaxHealth = 100;
let enemyMaxHealth = 100;
let enemyAttackInterval;
const ENEMY_ATTACK_SPEED = 1000; // 1 second
const PLAYER_DAMAGE = 15;
const ENEMY_DAMAGE = 10;

// DOM Elements
let playerCharacter, enemyCharacter, playerHealth, enemyHealth, startBattleButton, backToMenuButton;

document.addEventListener('DOMContentLoaded', function() {
    playerCharacter = document.getElementById('player-character');
    enemyCharacter = document.getElementById('enemy-character');
    playerHealth = document.getElementById('player-health');
    enemyHealth = document.getElementById('enemy-health');
    startBattleButton = document.getElementById('start-battle');
    backToMenuButton = document.getElementById('back-to-menu');

    // Set character images (if using background images)
    if (playerCharacter) {
        playerCharacter.style.backgroundImage = "url('м11.png')";
        playerCharacter.style.backgroundSize = 'contain';
        playerCharacter.style.backgroundRepeat = 'no-repeat';
        playerCharacter.style.backgroundPosition = 'center';
    }
    if (enemyCharacter) {
        enemyCharacter.style.backgroundImage = "url('cyberwolf.png')";
        enemyCharacter.style.backgroundSize = 'contain';
        enemyCharacter.style.backgroundRepeat = 'no-repeat';
        enemyCharacter.style.backgroundPosition = 'center';
        // Only bind click during battle
    }

    if (startBattleButton) {
        startBattleButton.addEventListener('click', startBattle);
    }
    if (backToMenuButton) {
        backToMenuButton.addEventListener('click', () => {
            cleanupBattle();
            window.location.href = 'index.html';
        });
    }
});

// Play damage animation video on enemy
function playDamageAnimation() {
    if (!enemyCharacter) return;
    const video = document.createElement('video');
    video.src = 'monster got damage.mp4';
    video.style.position = 'absolute';
    video.style.top = '0';
    video.style.left = '0';
    video.style.width = '100%';
    video.style.height = '100%';
    video.style.objectFit = 'cover';
    video.style.zIndex = '2';
    video.style.background = 'transparent'; // Ensure transparent background
    video.style.pointerEvents = 'none'; // Prevent interaction
    video.autoplay = true;
    video.muted = true;
    video.playsInline = true;
    enemyCharacter.appendChild(video);
    video.play();
    video.onended = () => {
        if (video.parentNode === enemyCharacter) {
            enemyCharacter.removeChild(video);
        }
    };
}

// Show damage number
function showDamageNumber(target, damage) {
    const damageElement = document.createElement('div');
    damageElement.className = 'damage-number';
    damageElement.textContent = '-' + damage;
    damageElement.style.position = 'absolute';
    damageElement.style.left = '50%';
    damageElement.style.top = '10%';
    damageElement.style.transform = 'translate(-50%, 0)';
    target.appendChild(damageElement);
    setTimeout(() => {
        if (damageElement.parentNode === target) {
            target.removeChild(damageElement);
        }
    }, 1000);
}

// Player attack function
function playerAttack() {
    if (!battleInProgress) return;
    enemyCurrentHealth = Math.max(0, enemyCurrentHealth - PLAYER_DAMAGE);
    const healthPercentage = (enemyCurrentHealth / enemyMaxHealth) * 100;
    enemyHealth.style.width = healthPercentage + '%';
    playDamageAnimation();
    showDamageNumber(enemyCharacter, PLAYER_DAMAGE);
    if (enemyCurrentHealth <= 0) {
        battleVictory();
    }
}

// Enemy attack function
function enemyAttack() {
    if (!battleInProgress) return;
    playerCurrentHealth = Math.max(0, playerCurrentHealth - ENEMY_DAMAGE);
    const healthPercentage = (playerCurrentHealth / playerMaxHealth) * 100;
    playerHealth.style.width = healthPercentage + '%';
    showDamageNumber(playerCharacter, ENEMY_DAMAGE);
    if (playerCurrentHealth <= 0) {
        battleDefeat();
    }
}

// Start battle
function startBattle() {
    battleInProgress = true;
    playerCurrentHealth = playerMaxHealth;
    enemyCurrentHealth = enemyMaxHealth;
    playerHealth.style.width = '100%';
    enemyHealth.style.width = '100%';
    // Bind click only during battle
    if (enemyCharacter) {
        enemyCharacter.style.cursor = 'pointer';
        enemyCharacter.addEventListener('click', playerAttack);
    }
    enemyAttackInterval = setInterval(enemyAttack, ENEMY_ATTACK_SPEED);
}

// Battle victory
function battleVictory() {
    battleInProgress = false;
    clearInterval(enemyAttackInterval);
    if (enemyCharacter) enemyCharacter.style.cursor = 'default';
    if (enemyCharacter) enemyCharacter.removeEventListener('click', playerAttack);
    alert('Победа! Враг повержен!');
}

// Battle defeat
function battleDefeat() {
    battleInProgress = false;
    clearInterval(enemyAttackInterval);
    if (enemyCharacter) enemyCharacter.style.cursor = 'default';
    if (enemyCharacter) enemyCharacter.removeEventListener('click', playerAttack);
    alert('Поражение! Вы проиграли!');
}

// Cleanup battle
function cleanupBattle() {
    battleInProgress = false;
    if (enemyAttackInterval) {
        clearInterval(enemyAttackInterval);
    }
    if (enemyCharacter) enemyCharacter.style.cursor = 'default';
    if (enemyCharacter) enemyCharacter.removeEventListener('click', playerAttack);
}
