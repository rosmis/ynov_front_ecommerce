<template>
    <div class="product">
        <div class="icon">
            <span>{{ product.id }}</span>
        </div>
    </div>
</template>

<script setup lang="ts">
defineProps<{
    product: {
        id: number;
        name: string;
    }
}>()
</script>
<style lang="scss">
 .product {
            position:relative;
            width: 150px;
            height: 150px;
            background:none;
            box-sizing:border-box;
            top: 0; left: 0;
            cursor:grab;
            z-index: 1;
            .icon {
                position:absolute;
                top:2px; left:2px;
                width:calc(100% - 2px);
                height:calc(100% - 2px);
                border: 2px solid transparent;            
                background: #000000;
                background-clip: padding-box;
                pointer-events:none;
                display:flex;
                box-sizing: border-box;
                &:before {
                    content: '';
                    position: absolute;
                    top: 0; right: 0; bottom: 0; left: 0;
                    z-index: -1;
                    margin: -2px;
                    background: linear-gradient(90deg, rgba(26,0,0,1) 0%, rgba(102,0,0,1) 50%, rgba(26,0,0,1) 100%);
                }
            }
        }
</style>
