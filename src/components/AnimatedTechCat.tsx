import { useEffect, useRef } from 'react';
import type {
  AnimationMixer,
  Material,
  Mesh,
  Object3D,
  PerspectiveCamera,
  Scene,
  Texture,
  WebGLRenderer,
} from 'three';

type CatAnimation = 'idle' | 'walk' | 'lie_down';

const modelUrl = `${import.meta.env.BASE_URL}models/robot-cat.glb`;

function isMesh(object: Object3D): object is Mesh {
  return (object as Mesh).isMesh === true;
}

function disposeModelResources(root: Object3D) {
  root.traverse((object) => {
    if (!isMesh(object)) return;
    object.geometry.dispose();
    const materials: Material[] = Array.isArray(object.material) ? object.material : [object.material];
    materials.forEach((material) => {
      Object.values(material).forEach((value) => {
        if (value && typeof value === 'object' && 'isTexture' in value && value.isTexture) {
          (value as Texture).dispose();
        }
      });
      material.dispose();
    });
  });
}

type AnimatedTechCatProps = {
  animation: CatAnimation;
  className?: string;
  cameraHorizontalOffset?: number;
  cameraDistance?: number;
  modelSize?: number;
  cameraFitSize?: number;
  verticalOffset?: number;
};

export function AnimatedTechCat({
  animation,
  className = '',
  cameraHorizontalOffset = 0,
  cameraDistance = 3.75,
  modelSize = 2.1,
  cameraFitSize = 2.1,
  verticalOffset = 0,
}: AnimatedTechCatProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let disposed = false;
    let inView = false;
    let loading = false;
    let frameId = 0;
    let lastFrameTime = 0;
    let renderer: WebGLRenderer | undefined;
    let scene: Scene | undefined;
    let camera: PerspectiveCamera | undefined;
    let mixer: AnimationMixer | undefined;
    let model: Object3D | undefined;
    let animatedBounds: import('three').Box3 | undefined;
    let resizeObserver: ResizeObserver | undefined;

    const fitCamera = () => {
      if (!camera) return;
      const target = animatedBounds?.getCenter(camera.position.clone()) ??
        camera.position.clone().set(0, 1.05, 0);
      const size = animatedBounds?.getSize(camera.position.clone()).multiplyScalar(
        modelSize > 0 ? cameraFitSize / modelSize : 1,
      );
      const verticalHalfFov = (camera.fov * Math.PI) / 360;
      const horizontalHalfFov = Math.atan(Math.tan(verticalHalfFov) * camera.aspect);
      const verticalFit = size ? size.y / (2 * Math.tan(verticalHalfFov)) : 0;
      const horizontalFit = size ? size.x / (2 * Math.tan(horizontalHalfFov)) : 0;
      const depthFit = size ? size.z * 1.3 : 0;
      const distance = Math.max(cameraDistance, verticalFit, horizontalFit, depthFit) * 1.12;
      camera.position.set(
        target.x + distance * cameraHorizontalOffset,
        target.y + distance * 0.015,
        target.z + distance,
      );
      camera.lookAt(target);
    };

    const renderFrame = () => {
      if (!inView || disposed || !renderer || !scene || !camera) {
        frameId = 0;
        return;
      }
      try {
        const now = performance.now();
        mixer?.update(Math.min((now - lastFrameTime) / 1000, 0.05));
        lastFrameTime = now;
        renderer.render(scene, camera);
        frameId = requestAnimationFrame(renderFrame);
      } catch (error) {
        frameId = 0;
        inView = false;
        console.error('Robot cat rendering stopped after a WebGL error.', error);
      }
    };

    const startRendering = () => {
      if (frameId || !inView || !renderer) return;
      lastFrameTime = performance.now();
      frameId = requestAnimationFrame(renderFrame);
    };

    const resize = () => {
      if (!renderer || !camera || !container) return;
      const width = container.clientWidth;
      const height = container.clientHeight;
      if (!width || !height) return;
      const pixelRatio = renderer.getPixelRatio();
      if (
        renderer.domElement.width !== Math.round(width * pixelRatio) ||
        renderer.domElement.height !== Math.round(height * pixelRatio)
      ) {
        renderer.setSize(width, height, false);
      }
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      fitCamera();
      if (inView && scene) renderer.render(scene, camera);
    };

    const disposeModel = () => {
      if (model) disposeModelResources(model);
      model = undefined;
    };

    const initialize = async () => {
      if (loading || disposed) return;
      loading = true;

      try {
        const [THREE, { GLTFLoader }] = await Promise.all([
          import('three'),
          import('three/addons/loaders/GLTFLoader.js'),
        ]);
        if (disposed) return;

        scene = new THREE.Scene();
        camera = new THREE.PerspectiveCamera(30, 1, 0.1, 50);
        camera.position.set(cameraDistance * cameraHorizontalOffset, 1.11, cameraDistance);
        camera.lookAt(0, 1.05, 0);

        renderer = new THREE.WebGLRenderer({
          alpha: true,
          antialias: true,
          powerPreference: 'low-power',
        });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
        renderer.outputColorSpace = THREE.SRGBColorSpace;
        renderer.setClearColor(0x000000, 0);
        container.appendChild(renderer.domElement);

        scene.add(new THREE.AmbientLight(0xffffff, 1.9));
        const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
        keyLight.position.set(3, 5, 5);
        scene.add(keyLight);

        resizeObserver = new ResizeObserver(resize);
        resizeObserver.observe(container);
        resize();

        const loader = new GLTFLoader();
        loader.load(
          modelUrl,
          (gltf) => {
            try {
              if (disposed) {
                disposeModelResources(gltf.scene);
                return;
              }

              const loadedModel = gltf.scene;
              model = loadedModel;
              const bounds = new THREE.Box3().setFromObject(loadedModel);
              const size = bounds.getSize(new THREE.Vector3());
              const scale = modelSize / Math.max(size.x, size.y, size.z, 0.001);
              loadedModel.scale.setScalar(scale);
              bounds.setFromObject(loadedModel);
              const center = bounds.getCenter(new THREE.Vector3());
              loadedModel.position.set(-center.x, -bounds.min.y, -center.z);
              scene?.add(loadedModel);

              const clip = gltf.animations.find((entry) => entry.name.toLowerCase() === animation);
              if (!clip) {
                console.error(`Robot cat animation "${animation}" was not found in the model.`);
                return;
              }

              // Measure the real animated silhouette, not only the model's bind pose.
              const boundsMixer = new THREE.AnimationMixer(loadedModel);
              const boundsAction = boundsMixer.clipAction(clip);
              boundsAction.play();
              animatedBounds = new THREE.Box3();
              const sampleCount = Math.max(12, Math.ceil(clip.duration * 4));
              for (let sample = 0; sample <= sampleCount; sample += 1) {
                boundsMixer.setTime((clip.duration * sample) / sampleCount);
                loadedModel.updateMatrixWorld(true);
                animatedBounds.union(new THREE.Box3().setFromObject(loadedModel));
              }
              boundsMixer.stopAllAction();
              boundsMixer.uncacheRoot(loadedModel);
              loadedModel.position.y += verticalOffset;

              mixer = new THREE.AnimationMixer(loadedModel);
              const action = mixer.clipAction(clip);
              action.setLoop(THREE.LoopRepeat, Infinity);

              action.reset().play();
              fitCamera();
              if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
                action.paused = true;
                if (animation === 'lie_down') {
                  action.setLoop(THREE.LoopOnce, 1);
                  action.clampWhenFinished = true;
                  action.time = clip.duration;
                }
                mixer.update(0);
              }
              startRendering();
            } catch (error) {
              console.error(`Robot cat "${animation}" animation failed to start.`, error);
            }
          },
          undefined,
          (error) => {
            if (!disposed) console.error('Unable to load the Selfonom robot cat model.', error);
          },
        );
      } catch (error) {
        if (!disposed) console.error('Unable to initialize the Selfonom robot cat.', error);
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = Boolean(entry?.isIntersecting);
        if (inView) {
          if (renderer) startRendering();
          else void initialize();
        } else if (frameId) {
          cancelAnimationFrame(frameId);
          frameId = 0;
        }
      },
      { rootMargin: '180px' },
    );
    observer.observe(container);

    return () => {
      disposed = true;
      observer.disconnect();
      resizeObserver?.disconnect();
      if (frameId) cancelAnimationFrame(frameId);
      mixer?.stopAllAction();
      disposeModel();
      renderer?.dispose();
      renderer?.domElement.remove();
    };
  }, [animation, cameraDistance, cameraFitSize, cameraHorizontalOffset, modelSize, verticalOffset]);

  return (
    <div
      ref={containerRef}
      className={`animated-tech-cat ${className}`.trim()}
      data-animation={animation}
      aria-hidden="true"
    />
  );
}
