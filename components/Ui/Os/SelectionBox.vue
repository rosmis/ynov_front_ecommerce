<template>
    <div
      class="selection-container"
      @mousedown="startSelection"
      @mousemove="onMouseMove"
      @mouseup="endSelection"
    >
      <!-- Zone de sélection visible seulement si on est en train de sélectionner -->
      <div
        v-if="isSelecting"
        class="selection-box"
        :style="selectionBoxStyle"
      ></div>
      
      <!-- Contenu ou éléments à l'intérieur du conteneur de sélection -->
      <slot />
    </div>
  </template>
  
  <script lang="ts" setup>
  import { ref, computed, onUnmounted } from "vue";
  
  // Variables pour stocker la position de départ et la taille de la sélection
  const startX = ref(0);
  const startY = ref(0);
  const currentX = ref(0);
  const currentY = ref(0);
  const isSelecting = ref(false);
  
  const startSelection = (event: MouseEvent) => {
    isSelecting.value = true;
    startX.value = event.clientX;
    startY.value = event.clientY;
    currentX.value = startX.value;
    currentY.value = startY.value;
  
    // Ajouter des écouteurs pour terminer la sélection en dehors du conteneur
    document.addEventListener("mouseup", endSelection);
  };
  
  const onMouseMove = (event: MouseEvent) => {
    if (!isSelecting.value) return;
    currentX.value = event.clientX;
    currentY.value = event.clientY;
  };
  
  const endSelection = () => {
    isSelecting.value = false;
    document.removeEventListener("mouseup", endSelection);
  };
  
  // Calculer la position et la taille du carré de sélection
  const selectionBoxStyle = computed(() => {
    const width = Math.abs(currentX.value - startX.value);
    const height = Math.abs(currentY.value - startY.value);
    const left = Math.min(currentX.value, startX.value);
    const top = Math.min(currentY.value, startY.value);
  
    return {
      width: `${width}px`,
      height: `${height}px`,
      left: `${left}px`,
      top: `${top}px`,
    };
  });
  
  onUnmounted(() => {
    document.removeEventListener("mouseup", endSelection);
  });
  </script>
  
  <style scoped>
  .selection-container {
    position: absolute;
    width: 100vw;
    height: 100vh;
  }
  
  .selection-box {
    position: absolute;
    border: 1px solid #d6f5f0;
    background-color: #d6f5f062;
    pointer-events: none;
    z-index: 5;
  }
  </style>