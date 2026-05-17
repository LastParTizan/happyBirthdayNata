const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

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
    health: 5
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
    if (event.code === "KeyQ" && !event.repeat) {
        showGuide = !showGuide;
    }

    if (event.code === "KeyF" && !event.repeat) {
        attack();
    }

    keys[event.code] = true;
});

window.addEventListener("keyup", (event) => {
    keys[event.code] = false;
});

function movePlayer() {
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

    rad = 5;
    if (keys["KeyE"] && !player.hasBat) {
        if ((player.x + player.width + rad >= bat.x) && (player.x - rad <= bat.x + bat.width)) {
            bat.hide = true;
            player.hasBat = true;
            showHintBat = false;
        }
    }

}

function attack() {

    rad = 5;

    if (player.hasBat) {

        if (
            (player.x + player.width + rad >= car.x) &&
            (player.x - rad <= car.x + car.width)
        ) {

            if (car.health > 0) {
                car.health -= 1;
            }

            if (car.health == 0) {
                showHintAttac = false;
            }
        }
    }
}

function updateHint() {
    rad = 5;
    if (!player.hasBat) {
        if ((player.x + player.width + rad >= bat.x) && (player.x - rad <= bat.x + bat.width)) {
            showHintBat = true;
        } else {
            showHintBat = false;
        }
    }
    if (car.health > 0) {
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

}

function drawBat() {
    if (!bat.hide) {
        ctx.fillStyle = "red";
        ctx.fillRect(
            bat.x,
            bat.y,
            bat.width,
            bat.height
        );
    }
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

function drawHint() {
    if (showHintBat) {
        ctx.fillStyle = "white";
        ctx.font = "20px Arial";
        ctx.fillText(
            `Press "E" to take`,
            250,
            450
        );
    }

    if (showHintAttac) {
        ctx.fillStyle = "white";
        ctx.font = "20px Arial";
        ctx.fillText(
            `press "F" to Attac`,
            850,
            450
        );
    }

}

function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawBat();
    drawCar();
    drawHint();
    drawPlayer();
    drawDebug();
    drawGuede();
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

function drawGuede() {
    if (showGuide) {
        ctx.fillStyle = "white";
        ctx.font = "20px Arial";
        ctx.fillText(
            `Двигаться на A/D; или <- ->; скрыть/показать подсказку Q`,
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