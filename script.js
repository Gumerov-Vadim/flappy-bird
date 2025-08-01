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
    SCOREBOARD: document.querySelector("#scoreboard"),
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
    CONST.SCOREBOARD = {
        HEIGHT: 40 * k,
        TOP: 40 * k,
    }
}
updateCONST(window.innerHeight / 953);

class Scoreboard {
    constructor() {
        this.score = 1;
    }
    inc() {
        this.score++;
        this.updateScoreboard()
    }
    getScoreIMGURL(number) {
        switch (number) {
            case 0:
                return 'url("assets/sprites/0.png")';
            case 1:
                return 'url("assets/sprites/1.png")';
            case 2:
                return 'url("assets/sprites/2.png")';
            case 3:
                return 'url("assets/sprites/3.png")';
            case 4:
                return 'url("assets/sprites/4.png")';
            case 5:
                return 'url("assets/sprites/5.png")';
            case 6:
                return 'url("assets/sprites/6.png")';
            case 7:
                return 'url("assets/sprites/7.png")';
            case 8:
                return 'url("assets/sprites/8.png")';
            case 9:
                return 'url("assets/sprites/9.png")';
        }
    }
    updateScoreboard() {
        ELEMENTS.SCOREBOARD.innerHTML = "";

        const urls = this.score.toString().split("")
            .map(n => this.getScoreIMGURL(+n));

        urls.forEach(url => {
            const number = document.createElement("div");
            number.style.backgroundImage = url;
            number.classList.add("score-number");
            ELEMENTS.SCOREBOARD.append(number);
        });
    }
}

const MODEL = {
    FLAPPY_BIRD: {
        y: CONST.WINDOW_SIZE.HEIGHT / 2,
        velocity: 0,
        jump: function () {
            this.velocity = CONST.MAX_VELOCITY;
            ELEMENTS.FLAPPY_BIRD.style.animation = 'none';
            setTimeout(() => {
                ELEMENTS.FLAPPY_BIRD.style.animation = 'flappy-bird-flap 0.3s linear 1';
            }, 0);
        },
    },
    TUBES: [new Tube(), new Tube(), new Tube()],
    SCOREBOARD: new Scoreboard(),
}
function resetGame() {

}

function startGame() {

}

function loseGame() {

}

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

ELEMENTS.FLAPPY_BIRD.addEventListener('animationend', (event) => {
    if (event.animationName === 'flappy-bird-flap') {
        ELEMENTS.FLAPPY_BIRD.style.animation = 'none';
        setTimeout(() => {
            ELEMENTS.FLAPPY_BIRD.style.animation = 'flappy-bird-falling 0.4s linear 1 forwards';
        }, 0);
    }
})

function isLose() {
    return MODEL.TUBES.some(tube => Math.abs(tube.x + CONST.TUBE.WIDTH / 2 - (CONST.FLAPPY_BIRD.X + CONST.FLAPPY_BIRD.WIDTH / 2)) < CONST.TUBE.WIDTH / 2 + CONST.FLAPPY_BIRD.WIDTH / 2 && !(MODEL.FLAPPY_BIRD.y > tube.passageHeight * CONST.WINDOW_SIZE.HEIGHT && MODEL.FLAPPY_BIRD.y + CONST.FLAPPY_BIRD.HEIGHT < tube.passageHeight * CONST.WINDOW_SIZE.HEIGHT + CONST.TUBE.PASSAGE_DISTANCE));
}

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

MODEL.TUBES.map((t, i) => t.x = CONST.WINDOW_SIZE.WIDTH + CONST.TUBE.GAP * (i + 1));
MODEL.TUBES.map(createTubeElement);

function render() {
    ELEMENTS.FLAPPY_BIRD.style.bottom = MODEL.FLAPPY_BIRD.y + "px";
    // document.querySelectorAll(".tubes").forEach(t=> MODEL.TUBES.find(tube=>tube.id === +t.dataset.id) )
    MODEL.TUBES.map(t => t.elements.map(e => e.style.left = t.x + "px"));
}

function updateElementStyle() {
    ELEMENTS.FLAPPY_BIRD.style.width = CONST.FLAPPY_BIRD.WIDTH + "px";
    ELEMENTS.FLAPPY_BIRD.style.height = CONST.FLAPPY_BIRD.HEIGHT + "px";
    ELEMENTS.FLAPPY_BIRD.style.left = CONST.FLAPPY_BIRD.X + "px";
    MODEL.TUBES.forEach(tube => {
        tube.elements.map(tubeElement => {
            tubeElement.style.width = CONST.TUBE.WIDTH + "px";
            tubeElement.style.height = CONST.TUBE.HEIGHT + "px";
            tubeElement.style.left = tube.x + "px";
        });
    });
    ELEMENTS.GROUND.style.animationDuration = CONST.GROUND.ANIMATION_DURATION + "s";
    ELEMENTS.GROUND.style.height = CONST.GROUND.HEIGHT + "px";

    ELEMENTS.SCOREBOARD.style.top = CONST.SCOREBOARD.TOP + "px";
    ELEMENTS.SCOREBOARD.style.height = CONST.SCOREBOARD.HEIGHT + "px";
}
updateElementStyle();

function game_tick() {
    const { GRAVITY, MAX_VELOCITY, WINDOW_SIZE } = CONST;

    MODEL.FLAPPY_BIRD.velocity = MODEL.FLAPPY_BIRD.velocity - GRAVITY * ALPHA < MAX_VELOCITY ? MODEL.FLAPPY_BIRD.velocity - GRAVITY * ALPHA : -MAX_VELOCITY;

    MODEL.FLAPPY_BIRD.y += MODEL.FLAPPY_BIRD.velocity * ALPHA;

    flappyBirdHitbox = ELEMENTS.FLAPPY_BIRD.getBoundingClientRect();
    if (MODEL.FLAPPY_BIRD.y < CONST.GROUND.HEIGHT) {
        MODEL.FLAPPY_BIRD.y = CONST.GROUND.HEIGHT;
    }

    MODEL.TUBES.forEach(t => {
        t.x -= CONST.TUBE.SPEED * ALPHA;
        if (t.x < -CONST.TUBE.WIDTH) {
            t.x = -CONST.TUBE.WIDTH + CONST.TUBE.GAP * 3;
            t.setPassageHeight();
            MODEL.SCOREBOARD.inc();
        }
    });

    if (isLose())
        console.log("lose");
    render();
}

setInterval(game_tick, TICKS_COUNT);

function clickHandler(e) {
    MODEL.FLAPPY_BIRD.jump()
}

document.addEventListener('click', clickHandler);
window.addEventListener('resize', resizeHandler);