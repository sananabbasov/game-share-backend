// Fire & Water Game JavaScript

const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const tileSize = 40;

let currentLevel = 1;
let moves = 0;
let startTime = Date.now();
let gameRunning = false;
let levelComplete = false;

// Game entities
let fire = { x: 0, y: 0 };
let water = { x: 0, y: 0 };
let fireGoal = { x: 0, y: 0 };
let waterGoal = { x: 0, y: 0 };

// Level definitions
const levels = [
    // Level 1 - Simple introduction
    {
        width: 20,
        height: 15,
        fireStart: { x: 1, y: 1 },
        waterStart: { x: 18, y: 13 },
        fireGoal: { x: 18, y: 1 },
        waterGoal: { x: 1, y: 13 },
        tiles: [
            // 0 = empty, 1 = red (fire), 2 = blue (water), 3 = both
            [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
            [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
            [1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1],
            [1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1],
            [1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1],
            [1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1],
            [1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1],
            [1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1],
            [1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1],
            [1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1],
            [1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1],
            [1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1],
            [1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,2],
            [1,1,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2],
            [1,1,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2],
        ]
    },
    // Level 2 - More complex with obstacles and paths
    {
        width: 20,
        height: 15,
        fireStart: { x: 1, y: 7 },
        waterStart: { x: 18, y: 7 },
        fireGoal: { x: 18, y: 1 },
        waterGoal: { x: 1, y: 13 },
        tiles: [
            [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
            [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
            [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
            [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
            [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
            [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
            [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
            [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2],
            [2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2],
            [2,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2],
            [2,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2],
            [2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2],
            [2,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2],
            [2,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2],
            [2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2],
        ]
    },
    // Level 3 - Most challenging with mixed paths
    {
        width: 20,
        height: 15,
        fireStart: { x: 1, y: 1 },
        waterStart: { x: 18, y: 13 },
        fireGoal: { x: 18, y: 13 },
        waterGoal: { x: 1, y: 1 },
        tiles: [
            [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
            [1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1],
            [1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1],
            [1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1],
            [1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1],
            [1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1],
            [1,1,0,0,0,0,0,0,3,3,3,3,0,0,0,0,0,0,1,1],
            [1,1,0,0,0,0,0,0,3,3,3,3,0,0,0,0,0,0,1,1],
            [1,1,0,0,0,0,0,0,3,3,3,3,0,0,0,0,0,0,2,2],
            [1,1,0,0,0,0,0,0,3,3,3,3,0,0,0,0,0,0,2,2],
            [1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,2],
            [1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,2],
            [1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,2],
            [1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,2],
            [1,1,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2],
        ]
    }
];

// Initialize level
function loadLevel(levelNum) {
    currentLevel = levelNum;
    const level = levels[levelNum - 1];
    
    // Reset game state
    fire = { ...level.fireStart };
    water = { ...level.waterStart };
    fireGoal = { ...level.fireGoal };
    waterGoal = { ...level.waterGoal };
    moves = 0;
    startTime = Date.now();
    gameRunning = true;
    levelComplete = false;
    
    // Update UI
    document.getElementById('currentLevel').textContent = currentLevel;
    document.getElementById('moves').textContent = moves;
    updateLevelButtons();
    
    // Draw game
    drawGame();
    
    // Start timer
    updateTimer();
}

function updateLevelButtons() {
    document.querySelectorAll('.level-btn').forEach((btn, index) => {
        btn.classList.remove('active');
        if (index === currentLevel - 1) {
            btn.classList.add('active');
        }
    });
}

function updateTimer() {
    if (!gameRunning || levelComplete) return;
    
    const elapsed = Math.floor((Date.now() - startTime) / 1000);
    document.getElementById('time').textContent = elapsed + 's';
    
    setTimeout(updateTimer, 1000);
}

// Drawing functions
function drawGame() {
    clearCanvas();
    drawTiles();
    drawGoals();
    drawPlayers();
}

function clearCanvas() {
    ctx.fillStyle = '#0e1419';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
}

function drawTiles() {
    const level = levels[currentLevel - 1];
    
    for (let y = 0; y < level.height; y++) {
        for (let x = 0; x < level.width; x++) {
            const tileType = level.tiles[y][x];
            const screenX = x * tileSize;
            const screenY = y * tileSize;
            
            if (tileType === 1) {
                // Red tile (fire)
                ctx.fillStyle = 'rgba(239, 68, 68, 0.3)';
                ctx.fillRect(screenX, screenY, tileSize, tileSize);
                ctx.strokeStyle = 'rgba(239, 68, 68, 0.5)';
                ctx.strokeRect(screenX, screenY, tileSize, tileSize);
            } else if (tileType === 2) {
                // Blue tile (water)
                ctx.fillStyle = 'rgba(59, 130, 246, 0.3)';
                ctx.fillRect(screenX, screenY, tileSize, tileSize);
                ctx.strokeStyle = 'rgba(59, 130, 246, 0.5)';
                ctx.strokeRect(screenX, screenY, tileSize, tileSize);
            } else if (tileType === 3) {
                // Both
                ctx.fillStyle = 'rgba(139, 92, 246, 0.3)';
                ctx.fillRect(screenX, screenY, tileSize, tileSize);
                ctx.strokeStyle = 'rgba(139, 92, 246, 0.5)';
                ctx.strokeRect(screenX, screenY, tileSize, tileSize);
            }
        }
    }
}

function drawGoals() {
    // Fire goal
    ctx.fillStyle = '#ef4444';
    ctx.beginPath();
    ctx.arc(
        fireGoal.x * tileSize + tileSize / 2,
        fireGoal.y * tileSize + tileSize / 2,
        tileSize / 3,
        0,
        2 * Math.PI
    );
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2;
    ctx.stroke();
    
    // Water goal
    ctx.fillStyle = '#3b82f6';
    ctx.beginPath();
    ctx.arc(
        waterGoal.x * tileSize + tileSize / 2,
        waterGoal.y * tileSize + tileSize / 2,
        tileSize / 3,
        0,
        2 * Math.PI
    );
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2;
    ctx.stroke();
}

function drawPlayers() {
    // Fire player
    ctx.fillStyle = '#ef4444';
    ctx.beginPath();
    ctx.arc(
        fire.x * tileSize + tileSize / 2,
        fire.y * tileSize + tileSize / 2,
        tileSize / 2 - 2,
        0,
        2 * Math.PI
    );
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2;
    ctx.stroke();
    
    // Add fire emoji
    ctx.font = '20px Arial';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('🔥', fire.x * tileSize + tileSize / 2, fire.y * tileSize + tileSize / 2);
    
    // Water player
    ctx.fillStyle = '#3b82f6';
    ctx.beginPath();
    ctx.arc(
        water.x * tileSize + tileSize / 2,
        water.y * tileSize + tileSize / 2,
        tileSize / 2 - 2,
        0,
        2 * Math.PI
    );
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2;
    ctx.stroke();
    
    // Add water emoji
    ctx.fillText('💧', water.x * tileSize + tileSize / 2, water.y * tileSize + tileSize / 2);
}

// Movement logic
function movePlayer(player, direction) {
    if (!gameRunning || levelComplete) return;
    
    const level = levels[currentLevel - 1];
    let target = player === 'fire' ? { ...fire } : { ...water };
    
    switch(direction) {
        case 'up':
            target.y = Math.max(0, target.y - 1);
            break;
        case 'down':
            target.y = Math.min(level.height - 1, target.y + 1);
            break;
        case 'left':
            target.x = Math.max(0, target.x - 1);
            break;
        case 'right':
            target.x = Math.min(level.width - 1, target.x + 1);
            break;
    }
    
    // Check if move is valid
    const tileType = level.tiles[target.y][target.x];
    const canMove = 
        (player === 'fire' && (tileType === 1 || tileType === 3)) ||
        (player === 'water' && (tileType === 2 || tileType === 3));
    
    if (canMove) {
        if (player === 'fire') {
            fire = target;
        } else {
            water = target;
        }
        
        moves++;
        document.getElementById('moves').textContent = moves;
        
        drawGame();
        checkWin();
    }
}

function checkWin() {
    if (fire.x === fireGoal.x && fire.y === fireGoal.y &&
        water.x === waterGoal.x && water.y === waterGoal.y) {
        levelComplete = true;
        gameRunning = false;
        document.getElementById('levelCompleteModal').classList.add('active');
    }
}

function nextLevel() {
    if (currentLevel < levels.length) {
        loadLevel(currentLevel + 1);
    } else {
        alert('Congratulations! You completed all levels!');
        goToMenu();
    }
    closeModal();
}

function closeModal() {
    document.getElementById('levelCompleteModal').classList.remove('active');
}

function resetLevel() {
    loadLevel(currentLevel);
}

function goToMenu() {
    window.location.href = 'minigames.html';
}

// Keyboard controls
document.addEventListener('keydown', (e) => {
    if (!gameRunning || levelComplete) return;
    
    // Fire controls (WASD)
    switch(e.key.toLowerCase()) {
        case 'w':
            e.preventDefault();
            movePlayer('fire', 'up');
            break;
        case 's':
            e.preventDefault();
            movePlayer('fire', 'down');
            break;
        case 'a':
            e.preventDefault();
            movePlayer('fire', 'left');
            break;
        case 'd':
            e.preventDefault();
            movePlayer('fire', 'right');
            break;
    }
    
    // Water controls (Arrow keys)
    switch(e.key) {
        case 'ArrowUp':
            e.preventDefault();
            movePlayer('water', 'up');
            break;
        case 'ArrowDown':
            e.preventDefault();
            movePlayer('water', 'down');
            break;
        case 'ArrowLeft':
            e.preventDefault();
            movePlayer('water', 'left');
            break;
        case 'ArrowRight':
            e.preventDefault();
            movePlayer('water', 'right');
            break;
    }
});

// Initialize
loadLevel(1);

