const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const keys = {};
const screen = {
    width: 1280,
    height: 720,
};

const bat = {
    x: 300,
    y: 500,
    width: 50,
    height: 70,
    speed: 0,
    hide: false
};

const car = {
    x: 800,
    y: 520,
    width: 280,
    height: 80,
    speed: 0,
    heals: 5
};

const player = {
    x: 50,
    y: 500,
    width: 50,
    height: 100,
    speed: 5,
    hasBat: false
};

window.addEventListener("keydown", (event) => {
    if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", " "].includes(event.key)) {
        event.preventDefault();
    }
    keys[event.code] = true;
});

window.addEventListener("keyup", (event) => {
    keys[event.code] = false;
});

function update() {

    if (keys["KeyA"] || keys["ArrowLeft"]) {
        player.x -= player.speed;
    }

    if (keys["KeyD"] || keys["ArrowRight"]) {
        player.x += player.speed;
    }

    if (player.x + player.width > screen.width) {
        player.x = screen.width - player.width;
    }

    if (player.x < 0) {
        player.x = 0;
    }
}

function drawBat() {
    ctx.fillStyle = "red";
    ctx.fillRect(
        bat.x,
        bat.y,
        bat.width,
        bat.height
    );
}

function drawCar() {
    ctx.fillStyle = "blue";
    ctx.fillRect(
        car.x,
        car.y,
        car.width,
        car.height
    );
}

function drawPlayer() {
    
    ctx.fillStyle = "green";
    ctx.fillRect(
        player.x,
        player.y,
        player.width,
        player.height
    );
}

function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawBat();
    drawCar();
    drawPlayer();
    drawDebug();
}

function drawDebug() {

    ctx.fillStyle = "white";
    ctx.font = "20px Arial";

    ctx.fillText(
        `X: ${player.x} Y: ${player.y}`,
        20,
        30
    );
}

function gameLoop() {
    update();
    draw();
    requestAnimationFrame(gameLoop);
}

gameLoop();