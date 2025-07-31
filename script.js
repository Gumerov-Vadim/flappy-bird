const GAME_STATES = {
    GAME_START: "game-start",
    GAME_PLAYING: "game-playing",
    GAME_LOSE: "game-lose",
}
const STATES = {
    game: GAME_STATES.GAME_START,
    menu: false,
}
const ELEMENTS = {
    FLAPPY_BIRD: document.querySelector("#flappyBird"),
}

const CONST = {
};
function resizeHandler() {
    updateCONST(window.innerHeight / 953);
    updateElementStyle();
}
function updateCONST(k) {
    CONST.GRAVITY = k;
    CONST.MAX_VELOCITY = 20 * k;

    const bodyRect = document.body.getBoundingClientRect();
    const windowSize = {
        height: bodyRect.height,
        width: bodyRect.width
    }
    CONST.WINDOW_SIZE = windowSize;
    CONST.FLAPPY_BIRD = {
        HEIGHT: k * 35,
        WIDTH: k * 50,
    };
    CONST.TUBE = {
        DISTANCE: 0
    };
}
resizeHandler();

let tubes = [];

function resetGame() {

}

function startGame() {

}

function loseGame() {

}

const flappyBird = {
    y: CONST.WINDOW_SIZE.height / 2,
    velocity: 0,
    jump: function () { this.velocity = CONST.MAX_VELOCITY; },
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
    ELEMENTS.FLAPPY_BIRD.style.bottom = flappyBird.y + "px";
    // document.querySelectorAll(".tubes").forEach(t=> tubes.find(tube=>tube.id === +t.dataset.id) )
    tubes.map(t => {
        if (t.id == null) {
            // document.createElement("div");
        }
    })
}
function updateElementStyle() {
    ELEMENTS.FLAPPY_BIRD.style.width = CONST.FLAPPY_BIRD.WIDTH + "px";
    ELEMENTS.FLAPPY_BIRD.style.height = CONST.FLAPPY_BIRD.HEIGHT + "px";
}
function game_tick() {
    const { GRAVITY, MAX_VELOCITY, WINDOW_SIZE } = CONST;

    flappyBird.velocity = flappyBird.velocity - GRAVITY < MAX_VELOCITY ? flappyBird.velocity - GRAVITY : -MAX_VELOCITY;

    flappyBird.y += flappyBird.velocity;

    flappyBirdHitbox = ELEMENTS.FLAPPY_BIRD.getBoundingClientRect();
    // console.log(flappyBird.y, WINDOW_SIZE.height, flappyBirdHitbox)
    if (flappyBird.y < 0) {
        flappyBird.y = 0;
    }

    tubes.forEach(t => t.x += 1);

    render();
}

setInterval(game_tick, 20);

function clickHandler(e) {
    flappyBird.jump()
}


document.addEventListener('click', clickHandler);
window.addEventListener('resize', resizeHandler);