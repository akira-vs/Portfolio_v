"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

export default function HeroScene() {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;

    if (!mount) {
      return undefined;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, mount.clientWidth / mount.clientHeight, 0.1, 100);
    camera.position.set(0, 0.12, 4.35);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    mount.appendChild(renderer.domElement);

    const group = new THREE.Group();
    scene.add(group);

    const baseShard = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.42, 0),
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color("#9ae7ff"),
        emissive: new THREE.Color("#4b7cff"),
        emissiveIntensity: 0.35,
        metalness: 0.8,
        roughness: 0.2,
        transmission: 0.18,
        transparent: true,
        opacity: 0.85
      })
    );
    baseShard.visible = false;
    group.add(baseShard);

    const ambient = new THREE.AmbientLight("#9fd9ff", 1.8);
    const point = new THREE.PointLight("#ffffff", 28, 24);
    point.position.set(2.8, 2.8, 4.5);
    const rim = new THREE.PointLight("#ff8fe2", 16, 20);
    rim.position.set(-3, -1.5, 3.5);
    scene.add(ambient, point, rim);

    const loader = new GLTFLoader();
    let modelRoot = null;
    let disposed = false;
    let modelBaseScale = 1;

    loader.load(
      "/models/Apple.glb",
      (gltf) => {
        if (disposed) {
          return;
        }

        modelRoot = gltf.scene;
        const bounds = new THREE.Box3().setFromObject(modelRoot);
        const size = new THREE.Vector3();
        const center = new THREE.Vector3();
        bounds.getSize(size);
        bounds.getCenter(center);

        modelRoot.position.sub(center);
        const maxAxis = Math.max(size.x, size.y, size.z) || 1;
        const ringCandidates = [];

        modelRoot.traverse((child) => {
          if (!child.isMesh) {
            return;
          }

          const childBounds = new THREE.Box3().setFromObject(child);
          const childSize = new THREE.Vector3();
          childBounds.getSize(childSize);

          const isFlatLargeRingLike =
            childSize.x > maxAxis * 0.65 &&
            childSize.z > maxAxis * 0.65 &&
            childSize.y < maxAxis * 0.12;

          if (isFlatLargeRingLike) {
            ringCandidates.push(child);
          }
        });

        ringCandidates.forEach((child) => {
          child.parent?.remove(child);
        });

        const cleanedBounds = new THREE.Box3().setFromObject(modelRoot);
        const cleanedSize = new THREE.Vector3();
        const cleanedCenter = new THREE.Vector3();
        cleanedBounds.getSize(cleanedSize);
        cleanedBounds.getCenter(cleanedCenter);
        modelRoot.position.sub(cleanedCenter);

        const cleanedMaxAxis = Math.max(cleanedSize.x, cleanedSize.y, cleanedSize.z) || 1;
        modelBaseScale = 5.2 / cleanedMaxAxis;
        modelRoot.scale.setScalar(modelBaseScale);
        modelRoot.rotation.y = -0.35;

        modelRoot.traverse((child) => {
          if (!child.isMesh) {
            return;
          }

          child.castShadow = false;
          child.receiveShadow = false;

          if (Array.isArray(child.material)) {
            child.material = child.material.map((material) => material.clone());
            child.material.forEach((material) => {
              if ("emissive" in material) {
                material.emissive = new THREE.Color("#243d70");
                material.emissiveIntensity = 0.08;
              }
            });
            return;
          }

          child.material = child.material.clone();
          if ("emissive" in child.material) {
            child.material.emissive = new THREE.Color("#243d70");
            child.material.emissiveIntensity = 0.08;
          }
        });

        baseShard.visible = false;
        group.add(modelRoot);
      },
      undefined,
      () => {
        baseShard.visible = true;
      }
    );

    const cursor = { x: 0, y: 0 };
    const target = { x: 0, y: 0, glow: 0 };

    const handlePointer = (event) => {
      const rect = mount.getBoundingClientRect();
      target.x = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      target.y = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
    };

    const handleEnter = () => {
      target.glow = 1;
    };

    const handleLeave = () => {
      target.x = 0;
      target.y = 0;
      target.glow = 0;
    };

    const handleResize = () => {
      camera.aspect = mount.clientWidth / mount.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(mount.clientWidth, mount.clientHeight);
    };

    mount.addEventListener("pointermove", handlePointer);
    mount.addEventListener("pointerenter", handleEnter);
    mount.addEventListener("pointerleave", handleLeave);
    window.addEventListener("resize", handleResize);

    let frameId;

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const time = performance.now();
      cursor.x += (target.x - cursor.x) * 0.12;
      cursor.y += (target.y - cursor.y) * 0.12;
      cursor.glow = (cursor.glow || 0) + (target.glow - (cursor.glow || 0)) * 0.12;

      const activeModel = modelRoot || baseShard;

      if (activeModel) {
        activeModel.rotation.x += (-cursor.y * 0.22 - activeModel.rotation.x) * 0.08;
        activeModel.rotation.y += ((cursor.x * 0.7 - 0.35) - activeModel.rotation.y) * 0.08;
        activeModel.position.y = Math.sin(time * 0.0016) * 0.08 + cursor.glow * 0.04;
        const baseScale = activeModel === modelRoot ? modelBaseScale : 1;
        const scaleBoost = baseScale * (1 + cursor.glow * 0.08);
        activeModel.scale.lerp(new THREE.Vector3(scaleBoost, scaleBoost, scaleBoost), 0.08);
      }

      group.rotation.y += (cursor.x * 0.8 - group.rotation.y) * 0.12;
      group.rotation.x += (-cursor.y * 0.45 - group.rotation.x) * 0.12;
      point.intensity = 28 + cursor.glow * 18;
      rim.intensity = 16 + cursor.glow * 12;

      if (modelRoot) {
        modelRoot.traverse((child) => {
          if (!child.isMesh) {
            return;
          }

          const materials = Array.isArray(child.material) ? child.material : [child.material];
          materials.forEach((material) => {
            if ("emissiveIntensity" in material) {
              material.emissiveIntensity = 0.08 + cursor.glow * 0.3;
            }
          });
        });
      } else if (baseShard.material) {
        baseShard.material.emissiveIntensity = 0.35 + cursor.glow * 0.45;
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      mount.removeEventListener("pointermove", handlePointer);
      mount.removeEventListener("pointerenter", handleEnter);
      mount.removeEventListener("pointerleave", handleLeave);
      window.removeEventListener("resize", handleResize);
      mount.removeChild(renderer.domElement);
      baseShard.geometry.dispose();
      baseShard.material.dispose();
      if (modelRoot) {
        modelRoot.traverse((child) => {
          if (!child.isMesh) {
            return;
          }

          child.geometry?.dispose?.();
          if (Array.isArray(child.material)) {
            child.material.forEach((material) => material.dispose?.());
          } else {
            child.material?.dispose?.();
          }
        });
      }
      renderer.dispose();
    };
  }, []);

  return <div className="hero-canvas" ref={mountRef} />;
}
