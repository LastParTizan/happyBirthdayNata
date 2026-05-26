const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");
const bgMusic = new Audio("assets/music.mp3");
const hitCarSound = new Audio("assets/hitCar.mp3");
const hitSound = new Audio("assets/hit.mp3");
const stepSound = new Audio("assets/step.mp3");
ctx.imageSmoothingEnabled = false;
bgMusic.loop = true;
bgMusic.volume = 0.3;
let soundStop = false;
let musicStarted = false;
stepSound.loop = true;
stepSound.volume = 0.2;
let rad = 5;
stepSound.loop = true;
stepSound.volume = 0.2;

const backgroundImage = new Image();
backgroundImage.src = "assets/background.png";
const batImage = new Image();
batImage.src = "assets/bat.png";
const carImage = new Image();
carImage.src = "assets/car.png";
const gr = new Image();
gr.src = "assets/gr.png";
const grb = new Image();
grb.src = "assets/grb.png";
const grba1 = new Image();
grba1.src = "assets/grba1.png";
const grba2 = new Image();
grba2.src = "assets/grba2.png";


const carImage1 = new Image();
carImage1.src = "assets/car1.png";
const carImage2 = new Image();
carImage2.src = "assets/car2.png";
const carImage3 = new Image();
carImage3.src = "assets/car3.png";
const carImage4 = new Image();
carImage4.src = "assets/car4.png";
const carImage5 = new Image();
carImage5.src = "assets/car5.png";
const carImage6 = new Image();
carImage6.src = "assets/car6.png";
const carImage7 = new Image();
carImage7.src = "assets/car7.png";
const carImage8 = new Image();
carImage8.src = "assets/car8.png";
const carImage9 = new Image();
carImage9.src = "assets/car9.png";
const carImage10 = new Image();
carImage10.src = "assets/car10.png";


const ballBlue = new Image();
ballBlue.src = "assets/ballBlue.png";
const ballGreen = new Image();
ballGreen.src = "assets/ballGreen.png";
const ballPurple = new Image();
ballPurple.src = "assets/ballPurple.png";
const ballRed = new Image();
ballRed.src = "assets/ballRed.png";
const ballYellow = new Image();
ballYellow.src = "assets/ballYellow.png";


const stats = {
    health: 100,
    maxHealth: 100,

    happiness: 0,
    maxHappiness: 100,

    money: "∞"
};

const carSprites = [
    carImage,
    carImage1,
    carImage2,
    carImage3,
    carImage4,
    carImage5,
    carImage6,
    carImage7,
    carImage8,
    carImage9,
    carImage10
];

let currentAttackSprite = grba1;

const keys = {};
const screen = {
    width: 1280,
    height: 720,
};

showGuide = true;
showHintBat = true;
showHintAttac = false;


const bat = {
    x: 300,
    y: 450,
    width: 50,
    height: 70,
    speed: 0,
    hide: false
};

const car = {
    x: 800,
    y: 420,
    width: 280,
    height: 80,
    speed: 0,
    health: 10,
    currImg: carImage
};

const player = {
    x: 50,
    y: 420,
    width: 50,
    height: 100,
    speed: 5,
    hasBat: false,
    facingLeft: false,
    isAttacking: false
};

const balloons = [];

const balloonSprites = [
    ballBlue,
    ballGreen,
    ballPurple,
    ballRed,
    ballYellow
];

function spawnBalloons() {

    for (let i = 0; i < 20; i++) {

        const randomSprite =
            balloonSprites[
            Math.floor(Math.random() * balloonSprites.length)
            ];

        balloons.push({
            x: car.x, // капот X
            y: car.y,  // капот Y

            baseX: car.x,

            speedY: Math.random() * 2 + 1,
            amplitude: Math.random() * 30 + 10,
            frequency: Math.random() * 0.05 + 0.02,

            time: Math.random() * 100,

            size: Math.random() * 30 + 100,

            sprite: randomSprite
        });
    }
}

function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

async function playAttackAnimation() {
    player.isAttacking = true;
    currentAttackSprite = grba1;
    await delay(80);
    currentAttackSprite = grba2;
    await delay(80);
    player.isAttacking = false;
}

window.addEventListener("keydown", (event) => {
    if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", " "].includes(event.key)) {
        event.preventDefault();
    }
    if (event.code === "KeyQ" && !event.repeat) {
        showGuide = !showGuide;
    }

    if (event.code === "KeyF" &&
        !event.repeat &&
        player.hasBat &&
        !player.isAttacking) {
        attack();
    }

    if (!musicStarted) {
        bgMusic.play();
        musicStarted = true;
    }

    if (event.code === "KeyT" && !event.repeat) {

        soundStop = !soundStop;

        if (soundStop) {
            bgMusic.pause();
        } else {
            bgMusic.play();
        }
    }

    keys[event.code] = true;
});

window.addEventListener("keyup", (event) => {
    keys[event.code] = false;
});

function movePlayer() {
    if (keys["KeyA"] || keys["ArrowLeft"]) {
        player.x -= player.speed;
        player.facingLeft = true;
    }

    if (keys["KeyD"] || keys["ArrowRight"]) {
        player.x += player.speed;
        player.facingLeft = false;
    }

    if (player.x + player.width > screen.width) {
        player.x = screen.width - player.width;
    }

    if (player.x < 0) {
        player.x = 0;
    }

    const isMoving =
        keys["KeyA"] ||
        keys["ArrowLeft"] ||
        keys["KeyD"] ||
        keys["ArrowRight"];

    if (isMoving) {

        if (stepSound.paused) {
            stepSound.play();
        }

    } else {
        stepSound.pause();
        stepSound.currentTime = 0;
    }

    if (keys["KeyE"] && !player.hasBat) {
        if ((player.x + player.width + rad >= bat.x) && (player.x - rad <= bat.x + bat.width)) {
            bat.hide = true;
            player.hasBat = true;
            showHintBat = false;
        }
    }

}

function updateBalloons() {

    for (const balloon of balloons) {

        balloon.time += 1;

        balloon.y -= balloon.speedY;

        balloon.x =
            balloon.baseX +
            Math.sin(balloon.time * balloon.frequency)
            * balloon.amplitude;
    }
}

function drawBalloons() {

    for (const balloon of balloons) {

        ctx.drawImage(
            balloon.sprite,
            balloon.x,
            balloon.y,
            balloon.size,
            balloon.size
        );
    }
}

function drawHUD() {

    const hudY = screen.height - 90;

    // BACKGROUND
    ctx.fillStyle = "rgba(0, 0, 0, 0.65)";
    ctx.fillRect(
        20,
        hudY,
        screen.width - 40,
        60
    );
    ctx.font = "18px monospace";

    // ===== HEALTH =====

    ctx.fillStyle = "white";
    ctx.fillText(
        "HEALTH",
        40,
        hudY + 22
    );
    ctx.fillStyle = "#444";
    ctx.fillRect(
        40,
        hudY + 30,
        250,
        18
    );
    ctx.fillStyle = "#4cff4c";
    ctx.fillRect(
        40,
        hudY + 30,
        250 * (stats.health / stats.maxHealth),
        18
    );

    // ===== HAPPINESS =====

    ctx.fillStyle = "white";
    ctx.fillText(
        "HAPPINESS",
        360,
        hudY + 22
    );


    ctx.fillStyle = "#444";
    ctx.fillRect(
        360,
        hudY + 30,
        250,
        18
    );

    ctx.fillStyle = "#ff84f7";
    ctx.fillRect(
        360,
        hudY + 30,
        250 * (stats.happiness / stats.maxHappiness),
        18
    );
    // ===== MONEY =====
    ctx.fillStyle = "#ffe066";
    ctx.font = "24px monospace";
    ctx.fillText(
        "MONEY ∞",
        700,
        hudY + 43
    );

    // ===== Happy Birthday =====
    ctx.fillStyle = "#66fff7";
    ctx.font = "24px monospace";
    ctx.fillText(
        "Happy Birthday!",
        950,
        hudY + 43
    );
}

function attack() {
    if (player.hasBat) {
        playAttackAnimation()

        if (
            (player.x + player.width + rad >= car.x) &&
            (player.x - rad <= car.x + car.width)
        ) {

            hitCarSound.currentTime = 0;
            hitCarSound.play();

            if (car.health > 0) {
                car.health -= 1;
                const damageLevel = 10 - car.health;
                car.currImg = carSprites[damageLevel];
            }

            stats.happiness += 10;

            if (stats.happiness > stats.maxHappiness) {
                stats.happiness = stats.maxHappiness;
            }

            if (car.health === 0) {
                showHintAttac = false;
                spawnBalloons();
            }
        } else {
            hitSound.currentTime = 0;
            hitSound.play();
        }
    }
}

function updateHint() {
    if (!player.hasBat) {
        if ((player.x + player.width + rad >= bat.x) && (player.x - rad <= bat.x + bat.width)) {
            showHintBat = true;
        } else {
            showHintBat = false;
        }
    }
    if (car.health > 0 && player.hasBat) {
        if ((player.x + player.width + rad >= car.x) && (player.x - rad <= car.x + car.width)) {
            showHintAttac = true;
        } else {
            showHintAttac = false;
        }
    }
}

function update() {
    movePlayer();
    updateHint();
    updateBalloons();
}

function drawBat() {
    if (!bat.hide) {
        ctx.drawImage(
            batImage,
            bat.x,
            bat.y,
            32 * 3,
            32 * 3
        );
    }
}

function drawCar() {
    ctx.drawImage(
        car.currImg,
        car.x,
        car.y,
        132 * 2.5,
        62 * 2.5
    )
}

function drawPlayer() {
    let currentSprite;
    if (player.isAttacking) {
        currentSprite = currentAttackSprite;
    } else if (player.hasBat) {
        currentSprite = grb;
    } else {
        currentSprite = gr;
    }
    ctx.save();

    if (player.facingLeft) {
        ctx.scale(-1, 1);
        ctx.drawImage(
            currentSprite,
            -player.x - (49 * 2),
            player.y,
            49 * 2,
            88 * 2
        );
    } else {
        ctx.drawImage(
            currentSprite,
            player.x,
            player.y,
            49 * 2,
            88 * 2
        );
    }
    ctx.restore();
}


function drawHint() {
    if (showHintBat) {
        const text =
            'Press "E" to take';
        ctx.font = "20px Arial";
        ctx.lineWidth = 4;
        ctx.strokeStyle = "black";
        ctx.strokeText(
            text,
            270,
            370
        );
        ctx.fillStyle = "white";
        ctx.fillText(
            text,
            270,
            370
        );
    }

    if (showHintAttac) {
        const text =
            'press "F" to Attac';
        ctx.font = "20px Arial";
        ctx.lineWidth = 4;
        ctx.strokeStyle = "black";
        ctx.strokeText(
            text,
            880,
            370
        );
        ctx.fillStyle = "white";
        ctx.fillText(
            text,
            880,
            370
        );
    }

}

function drawBackground() {
    ctx.drawImage(
        backgroundImage,
        0,
        0,
        320 * 4,
        180 * 4
    );
}

function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawBackground();
    drawBat();
    drawCar();
    drawHint();
    drawPlayer();
    drawBalloons();
    drawHUD();
    //drawDebug();
    drawGuide();
}

function drawDebug() {
    ctx.fillStyle = "white";
    ctx.font = "20px Arial";
    ctx.fillText(
        `X: ${player.x} Y: ${player.y} 
        right: ${player.x + player.width + rad}
        left: ${player.x - rad}
        car.health: ${car.health}`,
        20,
        30
    );
}

function drawGuide() {

    if (showGuide) {
        const text =
            'Выкл/Вкл музыку "T"; Двигаться A/D или <- ->; скрыть эту подсказку Q';
        ctx.font = "20px Arial";
        ctx.lineWidth = 4;
        ctx.strokeStyle = "black";
        ctx.strokeText(
            text,
            20,
            130
        );
        ctx.fillStyle = "white";
        ctx.fillText(
            text,
            20,
            130
        );
    }
}

function gameLoop() {
    update();
    draw();
    requestAnimationFrame(gameLoop);
}

gameLoop();