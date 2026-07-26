import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface DiamondRingCanvasProps {
  interactive?: boolean;
  size?: number;
  glow?: boolean;
}

export const DiamondRingCanvas: React.FC<DiamondRingCanvasProps> = ({
  interactive = true,
  glow = true,
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 320;
    const height = container.clientHeight || 320;

    // Scene setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.set(0, 0, 7.5);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    container.appendChild(renderer.domElement);

    // Group for the entire ring
    const ringGroup = new THREE.Group();
    scene.add(ringGroup);

    // 1. Ring Band (Rose Gold / Champagne Gold Metallic)
    const ringBandGeo = new THREE.TorusGeometry(1.8, 0.22, 32, 100);
    const ringBandMat = new THREE.MeshStandardMaterial({
      color: 0xe8a598,
      metalness: 0.9,
      roughness: 0.15,
      wireframe: false,
    });
    const ringBand = new THREE.Mesh(ringBandGeo, ringBandMat);
    ringBand.rotation.x = Math.PI / 3;
    ringGroup.add(ringBand);

    // Inner inlay glow band
    const inlayGeo = new THREE.TorusGeometry(1.8, 0.08, 16, 100);
    const inlayMat = new THREE.MeshStandardMaterial({
      color: 0xffd700,
      metalness: 0.95,
      roughness: 0.1,
    });
    const inlayBand = new THREE.Mesh(inlayGeo, inlayMat);
    inlayBand.rotation.x = Math.PI / 3;
    ringGroup.add(inlayBand);

    // 2. Diamond Setting Crown (Prongs)
    const crownGroup = new THREE.Group();
    crownGroup.position.set(0, 1.82, 0);

    const prongMat = new THREE.MeshStandardMaterial({
      color: 0xf5f5f5,
      metalness: 0.95,
      roughness: 0.1,
    });

    for (let i = 0; i < 6; i++) {
      const angle = (i * Math.PI) / 3;
      const prongGeo = new THREE.CylinderGeometry(0.04, 0.05, 0.5, 12);
      const prong = new THREE.Mesh(prongGeo, prongMat);
      prong.position.set(Math.cos(angle) * 0.35, 0.1, Math.sin(angle) * 0.35);
      prong.rotation.z = Math.cos(angle) * -0.2;
      prong.rotation.x = Math.sin(angle) * 0.2;
      crownGroup.add(prong);
    }

    // 3. Main Solitaire Diamond Gem
    const diamondGeo = new THREE.OctahedronGeometry(0.7, 2);
    // Scale gem to look like a brilliant cut diamond
    diamondGeo.scale(1, 1.2, 1);

    const diamondMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      transmission: 0.9,
      opacity: 0.98,
      transparent: true,
      roughness: 0.02,
      ior: 2.42, // Diamond Refractive Index
      reflectivity: 0.9,
      thickness: 1.2,
      clearcoat: 1.0,
      clearcoatRoughness: 0.01,
      metalness: 0.1,
    });

    const diamondMesh = new THREE.Mesh(diamondGeo, diamondMat);
    diamondMesh.position.set(0, 0.32, 0);
    crownGroup.add(diamondMesh);

    // Facet Wireframe Sparkle Highlight Overlay
    const facetWireGeo = new THREE.OctahedronGeometry(0.71, 2);
    facetWireGeo.scale(1, 1.2, 1);
    const facetWireMat = new THREE.MeshBasicMaterial({
      color: 0xffe6f0,
      wireframe: true,
      transparent: true,
      opacity: 0.3,
    });
    const facetWire = new THREE.Mesh(facetWireGeo, facetWireMat);
    facetWire.position.set(0, 0.32, 0);
    crownGroup.add(facetWire);

    ringGroup.add(crownGroup);

    // 4. Lights
    const ambientLight = new THREE.AmbientLight(0xfff0f5, 1.8);
    scene.add(ambientLight);

    const pointLight1 = new THREE.PointLight(0xffb6c1, 3, 20);
    pointLight1.position.set(4, 5, 5);
    scene.add(pointLight1);

    const pointLight2 = new THREE.PointLight(0xffd700, 2.5, 20);
    pointLight2.position.set(-4, -3, 4);
    scene.add(pointLight2);

    const spotLight = new THREE.SpotLight(0xffffff, 4);
    spotLight.position.set(0, 8, 5);
    spotLight.angle = Math.PI / 4;
    spotLight.penumbra = 0.8;
    scene.add(spotLight);

    // Mouse interactive controls
    let isDragging = false;
    let previousMousePosition = { x: 0, y: 0 };
    let targetRotationX = 0;
    let targetRotationY = 0;

    const onMouseDown = (e: MouseEvent) => {
      if (!interactive) return;
      isDragging = true;
      previousMousePosition = { x: e.clientX, y: e.clientY };
    };

    const onMouseMove = (e: MouseEvent) => {
      if (!interactive || !isDragging) return;
      const deltaX = e.clientX - previousMousePosition.x;
      const deltaY = e.clientY - previousMousePosition.y;

      targetRotationY += deltaX * 0.01;
      targetRotationX += deltaY * 0.01;

      previousMousePosition = { x: e.clientX, y: e.clientY };
    };

    const onMouseUp = () => {
      isDragging = false;
    };

    if (interactive) {
      container.addEventListener('mousedown', onMouseDown);
      window.addEventListener('mousemove', onMouseMove);
      window.addEventListener('mouseup', onMouseUp);
    }

    const handleResize = () => {
      if (!container) return;
      const newW = container.clientWidth;
      const newH = container.clientHeight;
      camera.aspect = newW / newH;
      camera.updateProjectionMatrix();
      renderer.setSize(newW, newH);
    };

    window.addEventListener('resize', handleResize);

    // Animation loop
    let clock = new THREE.Clock();

    const animate = () => {
      const elapsedTime = clock.getElapsedTime();

      // Slow elegant rotation
      if (!isDragging) {
        ringGroup.rotation.y += 0.008;
        ringGroup.rotation.x = Math.sin(elapsedTime * 0.8) * 0.15;
        ringGroup.rotation.z = Math.cos(elapsedTime * 0.6) * 0.1;
      } else {
        ringGroup.rotation.y += (targetRotationY - ringGroup.rotation.y) * 0.1;
        ringGroup.rotation.x += (targetRotationX - ringGroup.rotation.x) * 0.1;
      }

      // Gentle floating levitation animation
      ringGroup.position.y = Math.sin(elapsedTime * 1.5) * 0.15;

      // Sparkle light pulse
      pointLight1.intensity = 2.5 + Math.sin(elapsedTime * 3) * 1.0;
      pointLight2.intensity = 2.0 + Math.cos(elapsedTime * 2.5) * 0.8;

      renderer.render(scene, camera);
      requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', handleResize);
      if (interactive) {
        container.removeEventListener('mousedown', onMouseDown);
        window.removeEventListener('mousemove', onMouseMove);
        window.removeEventListener('mouseup', onMouseUp);
      }
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      scene.clear();
    };
  }, [interactive]);

  return (
    <div className="relative w-full h-full flex items-center justify-center">
      <div
        ref={mountRef}
        className={`w-full h-[280px] sm:h-[340px] md:h-[400px] cursor-grab active:cursor-grabbing ${
          glow ? 'drop-shadow-[0_0_35px_rgba(232,165,152,0.6)]' : ''
        }`}
      />
      <div className="absolute bottom-2 text-center text-xs tracking-widest uppercase opacity-60 pointer-events-none text-[#e8a598]">
        ✨ Drag to rotate the ring ✨
      </div>
    </div>
  );
};
