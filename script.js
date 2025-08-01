const FPS = 60;
const TICKS_COUNT = 1000 / FPS;
const ALPHA = 50 / FPS;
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
    GAME_FIELD: document.querySelector("#game-field"),
    FLAPPY_BIRD: document.querySelector("#flappyBird"),
    GROUND: document.querySelector("#ground"),
}

const CONST = {
};
function resizeHandler() {
    updateCONST(window.innerHeight / 953);
    updateElementStyle();
}
function updateCONST(k) {
    CONST.GRAVITY = k * 0.8;
    CONST.MAX_VELOCITY = 12 * k;

    const bodyRect = document.body.getBoundingClientRect();
    const windowSize = {
        HEIGHT: bodyRect.height,
        WIDTH: bodyRect.width
    }
    CONST.WINDOW_SIZE = windowSize;
    CONST.FLAPPY_BIRD = {
        HEIGHT: k * 35,
        WIDTH: k * 50,
        X: 150 * k,
    };
    CONST.TUBE = {
        HEIGHT: 535.38 * k, //320
        WIDTH: 87 * k, //52
        GAP: bodyRect.width / 2,
        PASSAGE_DISTANCE: 200 * k,
        SPEED: 4 * k,
    };
    CONST.GROUND = {
        HEIGHT: 85 * k,
        ANIMATION_DURATION: 0.115 / k,
    }
}
updateCONST(window.innerHeight / 953);

function resetGame() {

}

function startGame() {

}

function loseGame() {

}


let tubes = [new Tube(), new Tube(), new Tube()];

function Tube(passageHeight = Math.random() * 0.3 + 0.3) {
    this.passageHeight = passageHeight;
    this.x = CONST.WINDOW_SIZE.WIDTH + CONST.TUBE.WIDTH;
    this.setPassageHeight = function (ph = Math.random() * 0.3 + 0.3) {
        if (this?.elements.length) {
            this.passageHeight = ph;
            const [bottomTube, topTube] = this.elements;
            bottomTube.style.bottom = ph * CONST.WINDOW_SIZE.HEIGHT - CONST.TUBE.HEIGHT + "px";
            topTube.style.bottom = ph * CONST.WINDOW_SIZE.HEIGHT + CONST.TUBE.PASSAGE_DISTANCE + "px";
        }
    }
}

const flappyBird = {
    y: CONST.WINDOW_SIZE.HEIGHT / 2,
    velocity: 0,
    jump: function () {
        this.velocity = CONST.MAX_VELOCITY;
        ELEMENTS.FLAPPY_BIRD.style.animation = 'none';
        setTimeout(() => {
            ELEMENTS.FLAPPY_BIRD.style.animation = 'flappy-bird-flap 0.3s linear 1';
        }, 0);
    },
}

ELEMENTS.FLAPPY_BIRD.addEventListener('animationend', (event) => {
    if (event.animationName === 'flappy-bird-flap') {
        ELEMENTS.FLAPPY_BIRD.style.animation = 'none';
        setTimeout(() => {
            ELEMENTS.FLAPPY_BIRD.style.animation = 'flappy-bird-falling 0.15s linear 1 forwards';
        }, 0);
    }
})

const div1 = document.createElement("div");
const div2 = document.createElement("div");
const div3 = document.createElement("div");
const div4 = document.createElement("div");
const divs = [div1, div2, div3, div4];
function setProrties(div) {
    div.style.backgroundColor = "red";
    div.style.position = "absolute";
}
divs.map(setProrties);

divs.forEach(div => {
    ELEMENTS.GAME_FIELD.append(div);
});

function isLose() {
    return tubes.some(tube => Math.abs(tube.x + CONST.TUBE.WIDTH / 2 - (CONST.FLAPPY_BIRD.X + CONST.FLAPPY_BIRD.WIDTH / 2)) < CONST.TUBE.WIDTH / 2 + CONST.FLAPPY_BIRD.WIDTH / 2 && !(flappyBird.y > tube.passageHeight * CONST.WINDOW_SIZE.HEIGHT && flappyBird.y + CONST.FLAPPY_BIRD.HEIGHT < tube.passageHeight * CONST.WINDOW_SIZE.HEIGHT + CONST.TUBE.PASSAGE_DISTANCE));
}

let counts = 0;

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

    tube.elements = [bottomTube, topTube];
    tube.setPassageHeight();
    document.querySelector("#game-field").append(topTube, bottomTube);
}

tubes.map((t, i) => t.x = CONST.WINDOW_SIZE.WIDTH + CONST.TUBE.GAP * (i + 1));
tubes.map(createTubeElement);

function render() {
    ELEMENTS.FLAPPY_BIRD.style.bottom = flappyBird.y + "px";
    // document.querySelectorAll(".tubes").forEach(t=> tubes.find(tube=>tube.id === +t.dataset.id) )
    tubes.map(t => t.elements.map(e => e.style.left = t.x + "px"));
}

function updateElementStyle() {
    ELEMENTS.FLAPPY_BIRD.style.width = CONST.FLAPPY_BIRD.WIDTH + "px";
    ELEMENTS.FLAPPY_BIRD.style.height = CONST.FLAPPY_BIRD.HEIGHT + "px";
    ELEMENTS.FLAPPY_BIRD.style.left = CONST.FLAPPY_BIRD.X + "px";
    tubes.forEach(tube => {
        tube.elements.map(tubeElement => {
            tubeElement.style.width = CONST.TUBE.WIDTH + "px";
            tubeElement.style.height = CONST.TUBE.HEIGHT + "px";
            tubeElement.style.left = tube.x + "px";
        });
    });
    ELEMENTS.GROUND.style.animationDuration = CONST.GROUND.ANIMATION_DURATION + "s";
    ELEMENTS.GROUND.style.height = CONST.GROUND.HEIGHT + "px";
}
updateElementStyle();

function game_tick() {
    const { GRAVITY, MAX_VELOCITY, WINDOW_SIZE } = CONST;

    flappyBird.velocity = flappyBird.velocity - GRAVITY * ALPHA < MAX_VELOCITY ? flappyBird.velocity - GRAVITY * ALPHA : -MAX_VELOCITY;

    flappyBird.y += flappyBird.velocity * ALPHA;

    flappyBirdHitbox = ELEMENTS.FLAPPY_BIRD.getBoundingClientRect();
    if (flappyBird.y < CONST.GROUND.HEIGHT) {
        flappyBird.y = CONST.GROUND.HEIGHT;
    }

    tubes.forEach(t => {
        t.x -= CONST.TUBE.SPEED * ALPHA;
        if (t.x < -CONST.TUBE.WIDTH) {
            t.x = -CONST.TUBE.WIDTH + CONST.TUBE.GAP * 3;
            t.setPassageHeight();
        }
    });

    if (isLose())
        console.log("lose");
    render();
}

setInterval(game_tick, TICKS_COUNT);

function clickHandler(e) {
    flappyBird.jump()
}

document.addEventListener('click', clickHandler);
window.addEventListener('resize', resizeHandler);