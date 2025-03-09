<template>
    <canvas ref="GL"></canvas>
</template>
<script lang="ts" setup>
import { ref, onMounted, onUnmounted } from "vue";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { DRACOLoader } from "three/examples/jsm/loaders/DRACOLoader.js";
import type { GLTF } from "three/examples/jsm/loaders/GLTFLoader";


const GL = ref<HTMLCanvasElement | null>(null);

let scene: THREE.Scene,
    camera: THREE.PerspectiveCamera,
    renderer: THREE.WebGLRenderer,
    model: THREE.Object3D | null = null;

onMounted(() => {
    if (!GL.value) {
        console.error("Canvas non trouvé !");
        return;
    }

    // Initialisation de la scène
    scene = new THREE.Scene();

    // Loaders
    const textureLoader = new THREE.TextureLoader();

    const dracoLoader = new DRACOLoader();
    dracoLoader.setDecoderPath("/draco/"); // Chargement depuis public/draco/
    dracoLoader.setDecoderConfig({ type: "wasm" }); // Optimisé pour le WebAssembly
    const gltfLoader = new GLTFLoader();
    gltfLoader.setDRACOLoader(dracoLoader);

    // Textures
    const bakedTexture = textureLoader.load("/glb/spk_baked_tex.jpg");
    bakedTexture.flipY = false;
    bakedTexture.colorSpace = THREE.SRGBColorSpace;

    // Matériau
    const bakedMaterial = new THREE.MeshStandardMaterial({ map: bakedTexture });

    // Lumière
    const ambientLight = new THREE.HemisphereLight(0xffffff, 0x444444, 10);
    scene.add(ambientLight);

    // Charger le modèle GLTF
    gltfLoader.load("/glb/low-spk-model.glb", (gltf: GLTF) => {
        gltf.scene.traverse((child: THREE.Object3D) => {
            if (child instanceof THREE.Mesh) {
                child.material = bakedMaterial;
            }
        });
        model = gltf.scene;
        scene.add(gltf.scene);
    });

    // Taille de l'écran
    const sizes = {
        width: GL.value.offsetWidth,
        height: GL.value.offsetHeight,
    };

    // Caméra
    camera = new THREE.PerspectiveCamera(45, sizes.width / sizes.height, 0.1, 100);
    camera.position.z = 40;
    scene.add(camera);

    // Renderer
    renderer = new THREE.WebGLRenderer({
        canvas: GL.value,
        antialias: true,
        powerPreference: "high-performance",
    });
    renderer.setSize(sizes.width, sizes.height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    renderer.render(scene, camera);
    // Animation
    const clock = new THREE.Clock();
    const animate = () => {
        // controls.update();
        if (model) {
            model.rotation.y = clock.getElapsedTime() * 0.5; // Rotation du modèle
        }
        renderer.render(scene, camera);
        requestAnimationFrame(animate);
    };
    animate();

    // Resize
    window.addEventListener("resize", () => {
        sizes.width = window.innerWidth;
        sizes.height = window.innerHeight;

        camera.aspect = sizes.width / sizes.height;
        camera.updateProjectionMatrix();

        renderer.setSize(sizes.width, sizes.height);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    });
});

onUnmounted(() => {
    window.removeEventListener("resize", () => { });
    renderer.dispose();
    scene.clear();
});
</script>