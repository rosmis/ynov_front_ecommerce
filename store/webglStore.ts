import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { DRACOLoader } from "three/examples/jsm/loaders/DRACOLoader.js";
import type { GLTF } from "three/examples/jsm/loaders/GLTFLoader";
import { EffectComposer } from "postprocessing";
import { RenderPass } from "postprocessing";
import {
    SelectiveBloomEffect,
    EffectPass,
    BlendFunction,
} from "postprocessing";

export const useWebGLStore = defineStore("webgl", () => {
    const GL = useTemplateRef<HTMLCanvasElement>("GL");
    const BLOOM_SCENE = 1;

    let scene: THREE.Scene,
        camera: THREE.PerspectiveCamera,
        renderer: THREE.WebGLRenderer,
        model: THREE.Object3D | null = null,
        gltfLoader: GLTFLoader,
        bakedMaterial: THREE.MeshStandardMaterial,
        composer: EffectComposer;

    let mouse = {
        x: 0,
        tX: 0,
        xP: 0,
        y: 0,
        tY: 0,
        yP: 0,
    };

    let isDragging = false;
    let isMobile = false; // Oui c'est houleux comme technique Mddddrr
    let previousMousePosition = { x: 0, y: 0 };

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
        const bakedTexture = textureLoader.load(
            "/glb/spk_baked_tex_revisited.jpg"
        );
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
            // antialias: true,
            // powerPreference: "high-performance",
        });
        renderer.setSize(sizes.width, sizes.height);
        // renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

        renderer.render(scene, camera);

        // Postprocessing
        composer = new EffectComposer(renderer);
        const effects = new SelectiveBloomEffect(scene, camera, {
            blendFunction: BlendFunction.ADD,
            mipmapBlur: true,
            luminanceThreshold: 0,
            luminanceSmoothing: 0,
            intensity: 1.1,
        });
        effects.inverted = true;
        const effectPass = new EffectPass(camera, effects);
        composer.addPass(new RenderPass(scene, camera));
        composer.addPass(effectPass);

        window.addEventListener("touchstart", (e) => {
            isDragging = true;
            isMobile = true;
            previousMousePosition = {
                x: e.touches[0].clientX,
                y: e.touches[0].clientY,
            };
        });
        window.addEventListener("touchend", () => {
            isDragging = false;
        });
        window.addEventListener("touchmove", (e) => {
            if (isDragging && e.touches.length > 0) {
                mouse.x = e.touches[0].clientX - previousMousePosition.x;
                mouse.y = e.touches[0].clientY - previousMousePosition.y;
                mouse.tY += mouse.x * 0.005;
                mouse.tX += mouse.y * 0.005;
                previousMousePosition = {
                    x: e.touches[0].clientX,
                    y: e.touches[0].clientY,
                };
            }
        });
        window.addEventListener("mousemove", (e) => {
            mouse.x = e.clientX;
            mouse.y = e.clientY;
        });

        window.addEventListener("resize", () => {
            sizes.width = window.innerWidth;
            sizes.height =
                !isMobile && window.innerWidth > 500
                    ? window.innerHeight
                    : window.innerHeight / 2;

            camera.aspect = sizes.width / sizes.height;
            camera.updateProjectionMatrix();

            renderer.setSize(sizes.width, sizes.height);
            renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        });
    };

    const loadCoin = (): void => {
        if (isCoinRendered.value || !GL.value) return;

        initScene();

        gltfLoader.load("/glb/low-spk-model.glb", (gltf: GLTF) => {
            gltf.scene.traverse((child: THREE.Object3D) => {
                if (child instanceof THREE.Mesh) {
                    child.material = bakedMaterial;
                    child.layers.enable(BLOOM_SCENE); // Active le bloom sur cet objet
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

        if (!isMobile && window.innerWidth > 500) {
            mouse.tX += (mouse.x - mouse.tX) * 0.05;
            mouse.tY += (mouse.y - mouse.tY) * 0.05;
            mouse.xP = (mouse.tX * 100) / window.innerWidth;
            mouse.yP = (mouse.tY * 100) / window.innerHeight;

            model.rotation.x +=
                (-1 + mouse.yP * 0.01 * 2 - model.rotation.x) * 0.1;
            model.rotation.y +=
                (-1 + mouse.xP * 0.01 * 2 - model.rotation.y) * 0.1;
        } else {
            mouse.xP += (mouse.tX - mouse.xP) * 0.05;
            mouse.yP += (mouse.tY - mouse.yP) * 0.05;

            model.rotation.x = mouse.xP;
            model.rotation.y = mouse.yP;
        }

        composer.render();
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
