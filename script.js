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
    CONST.MAX_VELOCITY = 15 * k;

    const bodyRect = document.body.getBoundingClientRect();
    const windowSize = {
        HEIGHT: bodyRect.height,
        WIDTH: bodyRect.width
    }
    CONST.WINDOW_SIZE = windowSize;
    CONST.FLAPPY_BIRD = {
        HEIGHT: k * 35,
        WIDTH: k * 50,
    };
    CONST.TUBE = {
        HEIGHT: 535.38 * k, //320
        WIDTH: 87 * k, //52
        //DISTANCE: 156 * k,
        GAP: 200 * k,
        PASSAGE_DISTANCE: 200 * k,
    };
}
resizeHandler();

function resetGame() {

}

function startGame() {

}

function loseGame() {

}

const flappyBird = {
    y: CONST.WINDOW_SIZE.HEIGHT / 2,
    velocity: 0,
    jump: function () { this.velocity = CONST.MAX_VELOCITY; },
}

function Tube(passageHeight = Math.random() * 0.7 + 0.15, gap = CONST.TUBE.GAP) {
    this.passageHeight = passageHeight;
    this.gap = gap;
    this.x = CONST.WINDOW_SIZE.WIDTH + CONST.TUBE.WIDTH;
}
let tubes = [new Tube()]//, new Tube(), new Tube()];

function createTubeElement(tube) {
    function setTubeProperties(tubeElement) {
        tubeElement.classList.add("tube");
        tubeElement.style.width = CONST.TUBE.WIDTH + "px";
        tubeElement.style.height = CONST.TUBE.HEIGHT + "px";
        tubeElement.style.left = tube.x + "px";
    }

    const topTube = document.createElement("div");
    const bottomTube = document.createElement("div");

    [topTube, bottomTube].map(setTubeProperties);
    topTube.style.transform = "rotate(180deg)";

    bottomTube.style.bottom = tube.passageHeight * CONST.WINDOW_SIZE.HEIGHT - CONST.TUBE.HEIGHT + "px";
    topTube.style.bottom = tube.passageHeight * CONST.WINDOW_SIZE.HEIGHT + CONST.TUBE.PASSAGE_DISTANCE + "px";
    document.querySelector("#game-field").append(topTube, bottomTube);
}

tubes.map(createTubeElement);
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
    // console.log(flappyBird.y, WINDOW_SIZE.HEIGHT, flappyBirdHitbox)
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