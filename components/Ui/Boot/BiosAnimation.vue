<template>
    <div class="animLoading" ref="anim1">
        <img class="lg_bonnome" src="/img/loading/logo_bonnome.png" alt="" />
        <img class="lg_spk" src="/img/loading/logo_scarpackage.png" alt="" />
        <img class="l_1" src="/img/loading/line_12.png" alt="" />
        <img class="l_2" ref="l_2" src="/img/loading/line_2.png" alt="" />
        <img class="l_3" ref="l_3" src="/img/loading/line_3.png" alt="" />
        <div class="lo" ref="lo">
            <img class="l_4" src="/img/loading/line_4.png" alt="" />
            <div>
                <img class="loa lo_4" src="/img/loading/lo_4.png" alt="" />
                <img class="loa lo_3" src="/img/loading/lo_3.png" alt="" />
                <img class="loa lo_2" src="/img/loading/lo_2.png" alt="" />
                <img class="loa lo_1" src="/img/loading/lo_1.png" alt="" />
            </div>
        </div>
        <img class="l_5" ref="l_5" src="/img/loading/line_5.png" alt="" />
        <img class="l_6" src="/img/loading/line_6.png" alt="" />
        <img class="l_7" src="/img/loading/line_7.png" alt="" />
        <img class="l_8" src="/img/loading/line_8.png" alt="" />
        <img class="l_9" src="/img/loading/line_9.png" alt="" />
        <img class="l_10" ref="l_10" src="/img/loading/line_10.png" alt="" />
        <div class="b">
            <img class="l_13" src="/img/loading/line_13.png" alt="" />
            <img class="l_11" ref="l_11" src="/img/loading/line_11.png" alt="" />
        </div>
    </div>
    <div class="loader" ref="loader">
        <video src="/img/loading/sc-loader-ascii-compress.mp4" muted playsinline autoplay loop></video>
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
import { IziBaiz, R } from "izibaiz";
const anim1 = ref<HTMLDivElement | null>(null);
const loader = ref<HTMLDivElement | null>(null);

const l_2 = ref<HTMLImageElement | null>(null);
const l_3 = ref<HTMLImageElement | null>(null);
const lo = ref<HTMLDivElement | null>(null);
const l_5 = ref<HTMLImageElement | null>(null);
const l_10 = ref<HTMLImageElement | null>(null);
const l_11 = ref<HTMLImageElement | null>(null);

const imagesData = [
    { ref: ref<HTMLImageElement | null>(null), className: "l_6" },
    { ref: ref<HTMLImageElement | null>(null), className: "l_7" },
    { ref: ref<HTMLImageElement | null>(null), className: "l_8" },
    { ref: ref<HTMLImageElement | null>(null), className: "l_9" },
];
const imagesOctet = [
    { ref: ref<HTMLImageElement | null>(null), className: "lo_4" },
    { ref: ref<HTMLImageElement | null>(null), className: "lo_3" },
    { ref: ref<HTMLImageElement | null>(null), className: "lo_2" },
    { ref: ref<HTMLImageElement | null>(null), className: "lo_1" },
];

const imagesStart = [
    { ref: ref<HTMLImageElement | null>(null), className: "lg_bonnome" },
    { ref: ref<HTMLImageElement | null>(null), className: "lg_spk" },
    { ref: ref<HTMLImageElement | null>(null), className: "l_1" },
    { ref: ref<HTMLImageElement | null>(null), className: "l_13" },
];

onMounted(() => {
    imagesStart.forEach((img, index) => {
        const el = document.querySelector(`.${img.className}`);
        if (el instanceof HTMLImageElement) {
            new IziBaiz().fromTo(
                el,
                { opacity: 0 },
                { opacity: 1, duration: 1.5 }
            );
        }
    });
    if(l_2.value){
        new IziBaiz().fromTo(
            l_2.value,
            { opacity: 0 },
            { opacity: 1, duration: 0.1, delay: 0.5 }
        );
    }
    if(l_3.value){
        new IziBaiz().fromTo(
            l_3.value,
            { opacity: 0 },
            { opacity: 1, duration: 0.1, delay: 1 }
        );
    }
    if(lo.value){
        new IziBaiz().fromTo(
            lo.value,
            { opacity: 0 },
            { opacity: 1, duration: 0.1, delay: 1.2 }
        );
    }
    imagesOctet.forEach((img, index) => {
        const el = document.querySelector(`.${img.className}`);
        if (el instanceof HTMLImageElement) {
            setTimeout(() => {
                    new IziBaiz().fromTo(
                    el,
                    { opacity: 0 },
                    { opacity: 1, duration: 0.1, delay: 1.5}
                );
            }, index * 500);
        }
    });
    imagesOctet.forEach((img, index) => {
        const el = document.querySelector(`.${img.className}`);
        if (el instanceof HTMLImageElement) {
            if(index === imagesOctet.length -1) return
            setTimeout(() => {
                    new IziBaiz().fromTo(
                    el,
                    { opacity: 1 },
                    { opacity: 0, duration: 0.1, delay: 2}
                );
            }, index * 500);
        }
    });
    if(l_11.value){
        new IziBaiz().fromTo(
            l_11.value,
            { opacity: 0 },
            { opacity: 1, duration: 0.1, delay: 3.2 }
        );
    }
    if(l_5.value){
        new IziBaiz().fromTo(
            l_5.value,
            { opacity: 0 },
            { opacity: 1, duration: 0.1, delay: 3.3 }
        );
    }
    imagesData.forEach((img, index) => {
        const el = document.querySelector(`.${img.className}`);
        if (el instanceof HTMLImageElement) {
            new IziBaiz().fromTo(
                el,
                { opacity: 0 },
                { opacity: 1, duration: 0.1, delay: 3.4 }
            );
        }
    });
    
    if(l_10.value){
        new IziBaiz().fromTo(
            l_10.value,
            { opacity: 0 },
            { opacity: 1, duration: 0.1, delay: 3.8 }
        );
    }
    if(anim1.value){
        new IziBaiz().fromTo(
            anim1.value,
            { opacity: 1 },
            { opacity: 0, duration: 0.1, delay: 4.2 }
        );
    }
    if(loader.value){
        new IziBaiz().fromTo(
            loader.value,
            { opacity: 0 },
            { opacity: 1, duration: 0.1, delay: 4.2 }
        );
    }
});
</script>