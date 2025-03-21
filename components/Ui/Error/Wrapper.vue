<template>
    <div class="aim-trainer" ref="wrapper" @mousedown="countClick">
        <div class="game-info" v-if="isPlaying">
            <p>{{ score }} / 20 - {{ nmbrClick }}</p>
            <p class="time">{{ timeElapsed.toFixed(4) }}s</p>
            <p class="hint">press "ESC" to leave</p>
        </div>

        <div class="board" v-if="!isPlaying && !gameOver">
            <h1>404 ERROR</h1>
            <p>
                Press the button to start and try to hit 10 targets as fast as
                possible. Stay sharp and push your reaction speed to the limit!
            </p>
            <button @click="startGame" class="button-primary">
                START GAME
            </button>
        </div>

        <div
            v-if="isPlaying"
            class="target"
            :style="{
                width: '50px',
                height: '50px',
                top: target.y + 'px',
                left: target.x + 'px',
            }"
            @mousedown="hitTarget"
        ></div>

        <div v-if="gameOver" class="scoreboard">
            <h2>Challenge Complete!</h2>
            <p>
                Congratulations! You finished in
                <strong>{{ timeElapsed.toFixed(4) }} seconds</strong>!
            </p>
            <p>
                Wrapper size:
                <strong
                    >{{ wrapperSize.width }}px ×
                    {{ wrapperSize.height }}px</strong
                >
            </p>
            <p>Accuracy : {{ Math.round((20 / nmbrClick) * 100) }}%</p>
            <p class="hint">
                Restart the challenge to beat your record and push your limits!
            </p>
            <button @click="startGame" class="button-primary">RESTART</button>
            <button @click="shareOnTwitter" class="button-secondary">
                Share on Twitter
            </button>
        </div>
        <div
            v-if="hitMarker.visible"
            class="hit-marker"
            :style="{
                top: hitMarker.y + 'px',
                left: hitMarker.x + 'px',
            }"
        >
            <div></div>
            <div></div>
            <div></div>
            <div></div>
        </div>
    </div>
</template>

<script setup>
import { ref, onMounted, nextTick } from "vue";

const wrapper = ref(null);
const wrapperSize = ref({ width: 0, height: 0 });
const score = ref(0);
const timeElapsed = ref(0);
const isPlaying = ref(false);
const gameOver = ref(false);
const target = ref({ x: 0, y: 0 });
let timer = null;
let moveInterval = null;
const startTime = ref(0);
const nmbrClick = ref(0);
const hitMarker = ref({ x: 0, y: 0, visible: false });

const updateWrapperSize = () => {
    if (wrapper.value) {
        wrapperSize.value = {
            width: wrapper.value.clientWidth,
            height: wrapper.value.clientHeight,
        };
    }
};

const shareOnTwitter = () => {
    const accuracy =
        nmbrClick.value > 0 ? Math.round((20 / nmbrClick.value) * 100) : 0;

    const tweetText = `I finished the aim challenge in ${timeElapsed.value.toFixed(
        2
    )}s with ${accuracy}% accuracy on screen ${wrapper.value.clientWidth}px x ${
        wrapper.value.clientHeight
    }px. The real conquest ⚔️ at https://scarpackage.com`;
    const tweetUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
        tweetText
    )}`;

    window.open(tweetUrl, "_blank");
};

const generateTarget = async () => {
    await nextTick();

    if (wrapper.value) {
        const width = wrapper.value.clientWidth || window.innerWidth;
        const height = wrapper.value.clientHeight || window.innerHeight;

        target.value = {
            x: Math.random() * (width - 50),
            y: Math.random() * (height - 50),
        };
    }
};

const startMovingTarget = () => {
    moveInterval = setInterval(() => {
        generateTarget();
    }, 600);
};

const countClick = (event) => {
    if (!isPlaying.value) return;
    nmbrClick.value++;
};

const hitTarget = (event) => {
    // Positionne le hitmarker au niveau du clic
    hitMarker.value = {
        x: target.value.x,
        y: target.value.y,
        visible: true,
    };

    setTimeout(() => {
        hitMarker.value.visible = false;
    }, 500);

    score.value++;

    clearInterval(moveInterval);
    generateTarget();

    if (score.value >= 20) {
        clearInterval(timer);
        clearInterval(moveInterval);
        nmbrClick.value++;
        isPlaying.value = false;
        gameOver.value = true;
    } else {
        startMovingTarget();
    }
};
const updateTimer = () => {
    if (!isPlaying.value) return;

    const now = performance.now();
    timeElapsed.value = (now - startTime.value) / 1000; // Convertir en secondes

    requestAnimationFrame(updateTimer); // Boucle continue
};

const startGame = async () => {
    updateWrapperSize();
    score.value = 0;
    nmbrClick.value = 0;
    timeElapsed.value = 0;
    isPlaying.value = true;
    gameOver.value = false;
    startTime.value = performance.now(); // Capture le temps de départ

    await generateTarget();
    startMovingTarget();

    requestAnimationFrame(updateTimer); // Démarre le compteur avec RAF
};

onMounted(() => {
    updateWrapperSize();
    window.addEventListener("resize", updateWrapperSize);
    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            isPlaying.value = false;
            clearInterval(timer);
            clearInterval(moveInterval);
        }
    });
});
</script>
