<template>
    <div class="loader" ref="loader">
        <video
            src="/img/loading/sc-loader-ascii-compress.mp4"
            muted
            playsinline
            autoplay
            loop
        ></video>

        <div class="loader_wrapper">
            <div>
                <span></span>
                <span></span>
                <span></span>
                <span></span>
                <span></span>
            </div>
        </div>
        <p>©Scarpackage 2024</p>
    </div>
</template>

<script lang="ts" setup>
import { IziBaiz } from "izibaiz";
import { useWebGLStore } from "~/store/webglStore";

const emit = defineEmits(["pageLoaded"]);

const webglStore = useWebGLStore();
const loaderWrapper = useTemplateRef<HTMLDivElement | null>("loader");

onMounted(() => {
    console.log("loader mounted");
    if (!loaderWrapper.value) return;

    new IziBaiz().fromTo(
        loaderWrapper.value,
        { opacity: 0 },
        { opacity: 1, duration: 0.1 }
    );
});

watch(
    () => webglStore.isCoinRendered,
    (isCoinRendered) => {
        if (isCoinRendered && loaderWrapper.value) {
            new IziBaiz().fromTo(
                loaderWrapper.value,
                { opacity: 1 },
                {
                    opacity: 0,
                    duration: 0.5,
                    onComplete: () => emit("pageLoaded"),
                }
            );
        }
    }
);
</script>
