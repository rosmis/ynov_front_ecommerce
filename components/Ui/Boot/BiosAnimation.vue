<template>
    <div class="animLoading" ref="anim1">
        <img class="lg_bonnome" src="/img/loading/logo_bonnome.png" alt="" />
        <img class="lg_spk" src="/img/loading/logo_scarpackage.png" alt="" />
        <p class="l_1" ref="l_1"><span>Bravo-Six BIOS v4.51PG, A Scarpackage Ally <br>Copyright (C) 2024, Team Bravo-Six Inc.</span><br><br>(55XWUQOE) Intel i430VX PCIset (TM)</p>
        <p class="l_2" ref="l_2">Web operated system (ver 2.24)</p>
        <p class="l_3" ref="l_3">Main Processor : AMD Athlon(tm) Vista Z400+</p>
        <div class="lo" ref="lo">
            <p class="l_4" ref="l_4">Memory Test :</p>
            <div>
                <p class="loa lo_4">131072K OK</p>
                <p class="loa lo_3">262144K OK</p>
                <p class="loa lo_2">68425K OK</p>
                <p class="loa lo_1">1088106K OK</p>
            </div>
        </div>
        <p class="l_5" ref="l_5">Memory Frequency is at <span>200</span> MHz, Dual Channel mode</p>
        <p class="l_6">Detecting Primary Master &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;... 512GB Internal Storage</p>
        <p class="l_7">Detecting Primary Slave &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;... 128GB Internal Storage</p>
        <p class="l_8">Detecting Secondary Master &nbsp;&nbsp;&nbsp;... None</p>
        <p class="l_9">Detecting Secondary Slave &nbsp;&nbsp;&nbsp;&nbsp;... None</p>
        <p class="l_10" ref="l_10">Main Processor : Nvidia RTX 3070 <br> Memory Test : 1088106KK OK</p>
        <div class="b">
            <p class="l_13" ref="l_13">Press <span>DEL</span> to enter SETUP</p>
            <p class="l_11" ref="l_11">, Press <span>ESC</span> to skip memory test</p>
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

const l_2 = ref<HTMLDivElement | null>(null);
const l_3 = ref<HTMLDivElement | null>(null);
const lo = ref<HTMLDivElement | null>(null);
const l_1 = ref<HTMLDivElement | null>(null);
const l_5 = ref<HTMLDivElement | null>(null);
const l_10 = ref<HTMLDivElement | null>(null);
const l_11 = ref<HTMLDivElement | null>(null);
const l_13 = ref<HTMLDivElement | null>(null);

const imagesData = [
    { ref: ref<HTMLParagraphElement | null>(null), className: "l_6" },
    { ref: ref<HTMLParagraphElement | null>(null), className: "l_7" },
    { ref: ref<HTMLParagraphElement | null>(null), className: "l_8" },
    { ref: ref<HTMLParagraphElement | null>(null), className: "l_9" },
];
const imagesOctet = [
    { ref: ref<HTMLParagraphElement | null>(null), className: "lo_4" },
    { ref: ref<HTMLParagraphElement | null>(null), className: "lo_3" },
    { ref: ref<HTMLParagraphElement | null>(null), className: "lo_2" },
    { ref: ref<HTMLParagraphElement | null>(null), className: "lo_1" },
];

const imagesStart = [
    { ref: ref<HTMLImageElement | null>(null), className: "lg_bonnome" },
    { ref: ref<HTMLImageElement | null>(null), className: "lg_spk" }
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
    if(l_1.value){
        new IziBaiz().fromTo(
            l_1.value,
            { opacity: 0 },
            { opacity: 1, duration: 0.1 }
        );
    }
    if(l_13.value){
        new IziBaiz().fromTo(
            l_13.value,
            { opacity: 0 },
            { opacity: 1, duration: 0.1 }
        );
    }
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
    imagesOctet.forEach((p, index) => {
        const el = document.querySelector(`.${p.className}`);
        if (el instanceof HTMLParagraphElement) {
            setTimeout(() => {
                    new IziBaiz().fromTo(
                    el,
                    { opacity: 0 },
                    { opacity: 1, duration: 0.1, delay: 1.5}
                );
            }, index * 500);
        }
    });
    imagesOctet.forEach((p, index) => {
        const el = document.querySelector(`.${p.className}`);
        if (el instanceof HTMLParagraphElement) {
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
    imagesData.forEach((p, index) => {
        const el = document.querySelector(`.${p.className}`);
        if (el instanceof HTMLParagraphElement) {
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