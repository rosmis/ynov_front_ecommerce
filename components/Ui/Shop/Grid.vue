<template>
    <div class="w-grid">
        <div class="label">
            <p>shop - tshirts</p>
        </div>
        <div class="grid">
            <div class="ruler">
                <div v-for="i in 126"></div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts"></script>

<style lang="scss">
.label {
    padding: 7px;
    border: 1px solid white;
}
.grid {
    position: relative;
    width: 700px;
    height: 450px;
    user-select: none;
    .ruler {
        position: absolute;
        top: 0;
        left: 0;
        display: flex;
        flex-wrap: wrap;
        pointer-events: none;
        width: 100%;
        height: 100%;
        div {
            position: relative;
            height: 50px;
            width: 50px;
            &:before {
                content: "";
                position: absolute;
                top: 2px;
                left: 2px;
                width: calc(100% - 2px);
                height: calc(100% - 2px); // calc is hacking
                box-sizing: border-box;
                background: linear-gradient(180deg, #0f0f0f 0%, #202020 100%);
            }

            &:hover:before {
                border: 3px dashed #888;
            }
        }
    }
}
</style>
