import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { DRACOLoader } from "three/examples/jsm/loaders/DRACOLoader.js";
import type { GLTF } from "three/examples/jsm/loaders/GLTFLoader";

export const useWebGLStore = defineStore("webgl", () => {
    const GL = useTemplateRef<HTMLCanvasElement>("GL");

    let scene: THREE.Scene,
        camera: THREE.PerspectiveCamera,
        renderer: THREE.WebGLRenderer,
        model: THREE.Object3D | null = null,
        gltfLoader: GLTFLoader,
        bakedMaterial: THREE.MeshStandardMaterial;

    const clock = ref<THREE.Clock>();

    const isCoinRendered = ref<boolean>(false);

    const initScene = (): void => {
        if (!GL.value) return;

        // Initialisation de la scène
        scene = new THREE.Scene();

        // Loaders
        const textureLoader = new THREE.TextureLoader();

        const dracoLoader = new DRACOLoader();
        gltfLoader = new GLTFLoader();
        clock.value = new THREE.Clock();

        dracoLoader.setDecoderPath("/draco/"); // Chargement depuis public/draco/
        dracoLoader.setDecoderConfig({ type: "wasm" }); // Optimisé pour le WebAssembly
        gltfLoader.setDRACOLoader(dracoLoader);

        // Textures
        const bakedTexture = textureLoader.load("/glb/spk_baked_tex.jpg");
        bakedTexture.flipY = false;
        bakedTexture.colorSpace = THREE.SRGBColorSpace;

        // Taille de l'écran
        const sizes = {
            width: GL.value.offsetWidth,
            height: GL.value.offsetHeight,
        };

        // Caméra
        camera = new THREE.PerspectiveCamera(
            45,
            sizes.width / sizes.height,
            0.1,
            100
        );
        camera.position.z = 40;
        scene.add(camera);

        // Matériau
        bakedMaterial = new THREE.MeshStandardMaterial({
            map: bakedTexture,
        });

        // Lumière
        const ambientLight = new THREE.HemisphereLight(0xffffff, 0x444444, 10);
        scene.add(ambientLight);

        // Renderer
        renderer = new THREE.WebGLRenderer({
            canvas: GL.value,
            antialias: true,
            powerPreference: "high-performance",
        });
        renderer.setSize(sizes.width, sizes.height);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

        renderer.render(scene, camera);
    };

    const loadCoin = (): void => {
        if (isCoinRendered.value || !GL.value) return;

        initScene();

        gltfLoader.load("/glb/low-spk-model.glb", (gltf: GLTF) => {
            gltf.scene.traverse((child: THREE.Object3D) => {
                if (child instanceof THREE.Mesh) {
                    child.material = bakedMaterial;
                }
            });

            model = gltf.scene;
            scene.add(gltf.scene);

            animate();
            isCoinRendered.value = true;
        });
    };

    const animate = (): void => {
        if (!model || !clock.value) return;

        model.rotation.y = clock.value.getElapsedTime() * 0.5;

        renderer.render(scene, camera);
        requestAnimationFrame(animate);
    };

    const $reset = () => {
        if (model) scene.remove(model);

        isCoinRendered.value = false;
        scene.clear();
        renderer.dispose();
    };

    return {
        GL,
        isCoinRendered,
        loadCoin,
        $reset,
    };
});
