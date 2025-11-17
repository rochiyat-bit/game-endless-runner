// Game Configuration
const CONFIG = {
    GRAVITY: 0.8,
    JUMP_POWER: -15,
    GROUND_HEIGHT: 80,
    PLAYER_SIZE: 40,
    OBSTACLE_WIDTH: 30,
    OBSTACLE_MIN_HEIGHT: 30,
    OBSTACLE_MAX_HEIGHT: 80,
    INITIAL_SPEED: 5,
    POINTS_PER_OBSTACLE: 10,
    DISTANCE_FOR_LEVEL_UP: 500,
    MAX_LEVEL: 10
};

// Level System - Each level increases difficulty
const LEVELS = [
    { level: 1, speed: 5, obstacleFrequency: 120, name: "Pemula" },
    { level: 2, speed: 6, obstacleFrequency: 110, name: "Pemula +" },
    { level: 3, speed: 7, obstacleFrequency: 100, name: "Mudah" },
    { level: 4, speed: 8, obstacleFrequency: 90, name: "Mudah +" },
    { level: 5, speed: 9, obstacleFrequency: 80, name: "Sedang" },
    { level: 6, speed: 10, obstacleFrequency: 75, name: "Sedang +" },
    { level: 7, speed: 11, obstacleFrequency: 70, name: "Sulit" },
    { level: 8, speed: 12, obstacleFrequency: 65, name: "Sulit +" },
    { level: 9, speed: 13, obstacleFrequency: 60, name: "Sangat Sulit" },
    { level: 10, speed: 14, obstacleFrequency: 55, name: "Master" }
];

// Game State
class Game {
    constructor() {
        this.canvas = document.getElementById('gameCanvas');
        this.ctx = this.canvas.getContext('2d');
        this.setupCanvas();

        this.player = new Player(this);
        this.obstacles = [];
        this.particles = [];

        this.score = 0;
        this.distance = 0;
        this.level = 1;
        this.gameSpeed = LEVELS[0].speed;
        this.obstacleFrequency = LEVELS[0].obstacleFrequency;

        this.isRunning = false;
        this.isPaused = false;
        this.frameCount = 0;
        this.lastLevelUpDistance = 0;

        this.loadHighScore();
        this.setupEventListeners();
        this.updateUI();
    }

    setupCanvas() {
        const rect = this.canvas.getBoundingClientRect();
        this.canvas.width = rect.width;
        this.canvas.height = rect.height;

        // Update on resize
        window.addEventListener('resize', () => {
            const rect = this.canvas.getBoundingClientRect();
            this.canvas.width = rect.width;
            this.canvas.height = rect.height;
        });
    }

    setupEventListeners() {
        // Keyboard controls
        document.addEventListener('keydown', (e) => {
            if (e.code === 'Space' || e.code === 'ArrowUp') {
                e.preventDefault();
                if (this.isRunning && !this.isPaused) {
                    this.player.jump();
                }
            }
        });

        // Touch controls
        const jumpBtn = document.getElementById('jumpBtn');
        jumpBtn.addEventListener('touchstart', (e) => {
            e.preventDefault();
            if (this.isRunning && !this.isPaused) {
                this.player.jump();
            }
        });

        jumpBtn.addEventListener('click', (e) => {
            e.preventDefault();
            if (this.isRunning && !this.isPaused) {
                this.player.jump();
            }
        });

        // Canvas tap for jump
        this.canvas.addEventListener('touchstart', (e) => {
            e.preventDefault();
            if (this.isRunning && !this.isPaused) {
                this.player.jump();
            }
        });

        this.canvas.addEventListener('click', (e) => {
            if (this.isRunning && !this.isPaused) {
                this.player.jump();
            }
        });

        // UI Buttons
        document.getElementById('startBtn').addEventListener('click', () => this.start());
        document.getElementById('restartBtn').addEventListener('click', () => this.restart());
        document.getElementById('playAgainBtn').addEventListener('click', () => this.restart());
        document.getElementById('continueBtn').addEventListener('click', () => this.resume());
    }

    start() {
        this.hideOverlay('startScreen');
        this.isRunning = true;
        this.gameLoop();
    }

    restart() {
        this.hideOverlay('gameOverScreen');
        this.hideOverlay('victoryScreen');
        this.reset();
        this.start();
    }

    resume() {
        this.hideOverlay('levelUpScreen');
        this.isPaused = false;
    }

    reset() {
        this.player.reset();
        this.obstacles = [];
        this.particles = [];
        this.score = 0;
        this.distance = 0;
        this.level = 1;
        this.gameSpeed = LEVELS[0].speed;
        this.obstacleFrequency = LEVELS[0].obstacleFrequency;
        this.frameCount = 0;
        this.lastLevelUpDistance = 0;
        this.updateUI();
    }

    gameLoop() {
        if (!this.isRunning) return;

        this.update();
        this.draw();

        requestAnimationFrame(() => this.gameLoop());
    }

    update() {
        if (this.isPaused) return;

        this.frameCount++;
        this.distance += this.gameSpeed / 10;

        // Update player
        this.player.update();

        // Spawn obstacles
        if (this.frameCount % this.obstacleFrequency === 0) {
            this.spawnObstacle();
        }

        // Update obstacles
        this.obstacles.forEach((obstacle, index) => {
            obstacle.update();

            // Remove off-screen obstacles
            if (obstacle.x + obstacle.width < 0) {
                this.obstacles.splice(index, 1);
                this.score += CONFIG.POINTS_PER_OBSTACLE;
                this.updateUI();
            }

            // Collision detection
            if (this.checkCollision(this.player, obstacle)) {
                this.gameOver();
            }
        });

        // Update particles
        this.particles.forEach((particle, index) => {
            particle.update();
            if (particle.life <= 0) {
                this.particles.splice(index, 1);
            }
        });

        // Level up system
        if (this.distance - this.lastLevelUpDistance >= CONFIG.DISTANCE_FOR_LEVEL_UP && this.level < CONFIG.MAX_LEVEL) {
            this.levelUp();
        }

        this.updateUI();
    }

    draw() {
        // Clear canvas
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        // Draw background
        this.drawBackground();

        // Draw ground
        this.drawGround();

        // Draw particles
        this.particles.forEach(particle => particle.draw(this.ctx));

        // Draw obstacles
        this.obstacles.forEach(obstacle => obstacle.draw(this.ctx));

        // Draw player
        this.player.draw(this.ctx);

        // Draw level progress bar
        this.drawProgressBar();
    }

    drawBackground() {
        // Sky gradient
        const gradient = this.ctx.createLinearGradient(0, 0, 0, this.canvas.height);
        gradient.addColorStop(0, '#87CEEB');
        gradient.addColorStop(1, '#E0F6FF');
        this.ctx.fillStyle = gradient;
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

        // Clouds
        this.ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
        const cloudOffset = (this.frameCount * this.gameSpeed * 0.3) % (this.canvas.width + 200);
        this.drawCloud(this.canvas.width - cloudOffset, 50, 60);
        this.drawCloud(this.canvas.width - cloudOffset + 300, 100, 80);
        this.drawCloud(this.canvas.width - cloudOffset + 600, 70, 70);
    }

    drawCloud(x, y, size) {
        this.ctx.beginPath();
        this.ctx.arc(x, y, size * 0.5, 0, Math.PI * 2);
        this.ctx.arc(x + size * 0.4, y - size * 0.1, size * 0.4, 0, Math.PI * 2);
        this.ctx.arc(x - size * 0.4, y - size * 0.1, size * 0.4, 0, Math.PI * 2);
        this.ctx.fill();
    }

    drawGround() {
        const groundY = this.canvas.height - CONFIG.GROUND_HEIGHT;

        // Ground
        this.ctx.fillStyle = '#8B4513';
        this.ctx.fillRect(0, groundY, this.canvas.width, CONFIG.GROUND_HEIGHT);

        // Grass
        this.ctx.fillStyle = '#228B22';
        this.ctx.fillRect(0, groundY, this.canvas.width, 10);

        // Ground pattern (moving)
        this.ctx.fillStyle = '#654321';
        const patternOffset = (this.frameCount * this.gameSpeed) % 40;
        for (let i = -1; i < this.canvas.width / 40 + 1; i++) {
            this.ctx.fillRect(i * 40 - patternOffset, groundY + 20, 20, 5);
        }
    }

    drawProgressBar() {
        const barWidth = 200;
        const barHeight = 20;
        const x = this.canvas.width - barWidth - 20;
        const y = 20;

        const progress = (this.distance - this.lastLevelUpDistance) / CONFIG.DISTANCE_FOR_LEVEL_UP;
        const fillWidth = Math.min(progress, 1) * barWidth;

        // Background
        this.ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
        this.ctx.fillRect(x, y, barWidth, barHeight);

        // Progress
        const gradient = this.ctx.createLinearGradient(x, 0, x + barWidth, 0);
        gradient.addColorStop(0, '#667eea');
        gradient.addColorStop(1, '#764ba2');
        this.ctx.fillStyle = gradient;
        this.ctx.fillRect(x, y, fillWidth, barHeight);

        // Border
        this.ctx.strokeStyle = '#fff';
        this.ctx.lineWidth = 2;
        this.ctx.strokeRect(x, y, barWidth, barHeight);

        // Text
        this.ctx.fillStyle = '#fff';
        this.ctx.font = 'bold 12px Arial';
        this.ctx.textAlign = 'center';
        this.ctx.fillText('Next Level', x + barWidth / 2, y + 15);
    }

    spawnObstacle() {
        const height = CONFIG.OBSTACLE_MIN_HEIGHT +
                      Math.random() * (CONFIG.OBSTACLE_MAX_HEIGHT - CONFIG.OBSTACLE_MIN_HEIGHT);
        this.obstacles.push(new Obstacle(this, this.canvas.width, height));
    }

    checkCollision(player, obstacle) {
        return player.x < obstacle.x + obstacle.width &&
               player.x + player.size > obstacle.x &&
               player.y < obstacle.y + obstacle.height &&
               player.y + player.size > obstacle.y;
    }

    levelUp() {
        this.level++;
        this.lastLevelUpDistance = this.distance;

        // Check if game is won (reached max level)
        if (this.level > CONFIG.MAX_LEVEL) {
            this.victory();
            return;
        }

        // Update game speed and obstacle frequency based on level
        const levelData = LEVELS[this.level - 1];
        this.gameSpeed = levelData.speed;
        this.obstacleFrequency = levelData.obstacleFrequency;

        // Show level up screen
        this.isPaused = true;
        document.getElementById('levelUpText').textContent = `Level ${this.level}`;
        document.getElementById('levelUpMessage').textContent =
            `${levelData.name} - Kecepatan: ${levelData.speed} | Frekuensi: ${100 - levelData.obstacleFrequency}%`;
        this.showOverlay('levelUpScreen');

        // Create celebration particles
        this.createCelebrationParticles();

        this.updateUI();
    }

    createCelebrationParticles() {
        for (let i = 0; i < 30; i++) {
            this.particles.push(new Particle(
                this.canvas.width / 2,
                this.canvas.height / 2,
                Math.random() * 360,
                ['#FFD700', '#FFA500', '#FF69B4', '#00FF00', '#00BFFF'][Math.floor(Math.random() * 5)]
            ));
        }
    }

    gameOver() {
        this.isRunning = false;

        // Check for new high score
        const isNewHighScore = this.score > this.highScore;
        if (isNewHighScore) {
            this.highScore = this.score;
            this.saveHighScore();
            document.getElementById('newHighScore').classList.remove('hidden');
        } else {
            document.getElementById('newHighScore').classList.add('hidden');
        }

        // Update UI
        document.getElementById('finalLevel').textContent = this.level;
        document.getElementById('finalScore').textContent = this.score;
        document.getElementById('finalDistance').textContent = Math.floor(this.distance) + 'm';

        this.showOverlay('gameOverScreen');
    }

    victory() {
        this.isRunning = false;

        // Check for new high score
        if (this.score > this.highScore) {
            this.highScore = this.score;
            this.saveHighScore();
        }

        // Update UI
        document.getElementById('victoryScore').textContent = this.score;
        document.getElementById('victoryDistance').textContent = Math.floor(this.distance) + 'm';

        this.showOverlay('victoryScreen');
    }

    loadHighScore() {
        this.highScore = parseInt(localStorage.getItem('endlessRunnerHighScore') || '0');
    }

    saveHighScore() {
        localStorage.setItem('endlessRunnerHighScore', this.highScore.toString());
    }

    updateUI() {
        document.getElementById('level').textContent = this.level;
        document.getElementById('score').textContent = this.score;
        document.getElementById('highScore').textContent = this.highScore;
        document.getElementById('distance').textContent = Math.floor(this.distance) + 'm';
    }

    showOverlay(id) {
        document.getElementById(id).classList.remove('hidden');
    }

    hideOverlay(id) {
        document.getElementById(id).classList.add('hidden');
    }
}

// Player Class
class Player {
    constructor(game) {
        this.game = game;
        this.size = CONFIG.PLAYER_SIZE;
        this.x = 100;
        this.y = 0;
        this.velocityY = 0;
        this.isJumping = false;
        this.color = '#FF6B6B';
        this.reset();
    }

    reset() {
        this.y = this.game.canvas.height - CONFIG.GROUND_HEIGHT - this.size;
        this.velocityY = 0;
        this.isJumping = false;
    }

    jump() {
        if (!this.isJumping) {
            this.velocityY = CONFIG.JUMP_POWER;
            this.isJumping = true;

            // Create jump particles
            for (let i = 0; i < 5; i++) {
                this.game.particles.push(new Particle(
                    this.x + this.size / 2,
                    this.y + this.size,
                    Math.random() * 180 + 180,
                    this.color
                ));
            }
        }
    }

    update() {
        // Apply gravity
        this.velocityY += CONFIG.GRAVITY;
        this.y += this.velocityY;

        // Ground collision
        const groundY = this.game.canvas.height - CONFIG.GROUND_HEIGHT - this.size;
        if (this.y >= groundY) {
            this.y = groundY;
            this.velocityY = 0;
            this.isJumping = false;
        }
    }

    draw(ctx) {
        // Shadow
        ctx.fillStyle = 'rgba(0, 0, 0, 0.2)';
        ctx.beginPath();
        ctx.ellipse(
            this.x + this.size / 2,
            this.game.canvas.height - CONFIG.GROUND_HEIGHT + 5,
            this.size / 2,
            5,
            0, 0, Math.PI * 2
        );
        ctx.fill();

        // Player body
        ctx.fillStyle = this.color;
        ctx.fillRect(this.x, this.y, this.size, this.size);

        // Player eyes
        ctx.fillStyle = '#fff';
        ctx.fillRect(this.x + 8, this.y + 10, 8, 8);
        ctx.fillRect(this.x + 24, this.y + 10, 8, 8);

        // Player pupils
        ctx.fillStyle = '#000';
        ctx.fillRect(this.x + 11, this.y + 13, 4, 4);
        ctx.fillRect(this.x + 27, this.y + 13, 4, 4);

        // Player mouth
        ctx.strokeStyle = '#000';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(this.x + this.size / 2, this.y + 25, 10, 0, Math.PI);
        ctx.stroke();
    }
}

// Obstacle Class
class Obstacle {
    constructor(game, x, height) {
        this.game = game;
        this.x = x;
        this.width = CONFIG.OBSTACLE_WIDTH;
        this.height = height;
        this.y = game.canvas.height - CONFIG.GROUND_HEIGHT - height;
        this.colors = ['#FF0000', '#FF4500', '#DC143C', '#8B0000'];
        this.color = this.colors[Math.floor(Math.random() * this.colors.length)];
    }

    update() {
        this.x -= this.game.gameSpeed;
    }

    draw(ctx) {
        // Obstacle shadow
        ctx.fillStyle = 'rgba(0, 0, 0, 0.2)';
        ctx.fillRect(this.x + 3, this.y + 3, this.width, this.height);

        // Obstacle body
        ctx.fillStyle = this.color;
        ctx.fillRect(this.x, this.y, this.width, this.height);

        // Obstacle highlight
        ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
        ctx.fillRect(this.x, this.y, 5, this.height);

        // Obstacle border
        ctx.strokeStyle = '#000';
        ctx.lineWidth = 2;
        ctx.strokeRect(this.x, this.y, this.width, this.height);
    }
}

// Particle Class for effects
class Particle {
    constructor(x, y, angle, color) {
        this.x = x;
        this.y = y;
        this.vx = Math.cos(angle * Math.PI / 180) * (2 + Math.random() * 3);
        this.vy = Math.sin(angle * Math.PI / 180) * (2 + Math.random() * 3);
        this.life = 1;
        this.decay = 0.02 + Math.random() * 0.02;
        this.size = 3 + Math.random() * 3;
        this.color = color;
    }

    update() {
        this.x += this.vx;
        this.y += this.vy;
        this.vy += 0.2; // Gravity
        this.life -= this.decay;
    }

    draw(ctx) {
        ctx.save();
        ctx.globalAlpha = this.life;
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    }
}

// Initialize game when DOM is loaded
let game;
window.addEventListener('DOMContentLoaded', () => {
    game = new Game();
});
