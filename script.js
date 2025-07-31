const GAME_STATES = {
    GAME_START: "game-start",
    GAME_PLAYING: "game-playing",
    GAME_LOSE: "game-lose",
}
const STATES = {
    game: GAME_STATES.GAME_START,
    menu: false,
}
const GRAVITY = 1;
const MAX_VELOCITY = 20;
let windowsSizeK = 1;
let tubes = [];

function resetGame() {

}

function startGame() {

}

function loseGame() {

}

const flappyBird = {
    y: 0,
    velocity: 0,
    jump: function () { this.velocity = -MAX_VELOCITY * windowsSizeK },
    hitbox: {
        width: 50,
        height: 35,
    }
}

function Tube(h = Math.random() * 0.7 + 0.15, d = 200) {
    this.h = h;
    this.d = d;
    this.x = 0;
}

function createTubeElement(tube) {
    function setTubeBGC(tubeElement) {
        tubeElement.style.backgroundImage = 'url("assets/sprites/pipe-green.png")';
        tubeElement.style.width = "80px";
        tubeElement.style.height = "300px";
        // tubeElement.style.
    }

    const topTube = document.createElement(div);

    const bottomTube = document.createElement(div);

}

function render() {
    document.querySelector("#flappyBird").style.top = flappyBird.y + "px";
    // document.querySelectorAll(".tubes").forEach(t=> tubes.find(tube=>tube.id === +t.dataset.id) )
    tubes.map(t => {
        if (t.id == null) {
            // document.createElement("div");
        }
    })
}

function game_tick() {
    const bodyRect = document.body.getBoundingClientRect();
    const windowSize = {
        height: bodyRect.height,
        width: bodyRect.width
    }
    windowsSizeK = windowSize.height / 953;
    console.log(windowsSizeK);
    flappyBird.velocity = flappyBird.velocity + GRAVITY * windowsSizeK < MAX_VELOCITY * windowsSizeK ? flappyBird.velocity + GRAVITY * windowsSizeK : MAX_VELOCITY * windowsSizeK;

    flappyBird.y += flappyBird.velocity;

    if (flappyBird.y > windowSize.height - flappyBird.hitbox.height) {
        flappyBird.y = windowSize.height - flappyBird.hitbox.height;
    }

    tubes.forEach(t => t.x += 1);

    render();
}

setInterval(game_tick, 20);

function clickHandler(e) {
    flappyBird.jump()
}

document.addEventListener('click', clickHandler);