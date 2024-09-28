<template>
    <div class="w-grid">

        <div class="label">
            <p>shop - tshirts</p>
        </div>
        <div class="grid">
          <div ref="ruler" class="ruler"></div>
        </div>
    </div>
  </template>
  
  <script lang="ts">
  import { defineComponent, onMounted, ref } from 'vue';
  
  export default defineComponent({
    name: 'GridComponent',
    props: {
      slots: {
        type: Object,
        required: true
      },
      slotSize: {
        type: Number,
        required: true
      }
    },
    setup(props) {
      const ruler = ref<HTMLElement | null>(null);
  
      onMounted(() => {
        if (ruler.value) {
          for (let i = 0; i < 14 * 9; i++) {
            const box = document.createElement('div');
            box.style.width = '50px';
            box.style.height = '50px';
            ruler.value.appendChild(box);
          }
        }
      });
  
      return {
        ruler
      };
    }
  });
  </script>
  
  <style lang="scss">
  .label{
    padding: 7px;
    border: 1px solid white;
  }
  .grid {
    position:relative;
    width: 700px;
    height: 450px;
    user-select:none;
    .ruler {
        
        position:absolute;
        top:0; left:0;
        display:flex;
        flex-wrap:wrap;
        pointer-events:none;
        width:100%; height:100%;
       div {
          position:relative;
          &:before {
            content: '';
            position:absolute;
            top:2px; left:2px;
            width:calc(100% - 2px);
            height:calc(100% - 2px); // calc is hacking
            box-sizing:border-box;
            background: linear-gradient(180deg, #0F0F0F 0%, #202020 100%);
          }
 
          &:hover:before {
            border:3px dashed #888;
          }
       }
  }
  }
</style>