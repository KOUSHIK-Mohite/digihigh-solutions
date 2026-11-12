'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface PhoneScreen3DProps {
  activeConcept: 'seo' | 'ads' | 'social' | 'ai' | 'web';
}

export default function PhoneScreen3D({ activeConcept }: PhoneScreen3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const conceptRef = useRef(activeConcept);
  conceptRef.current = activeConcept;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Scene setup
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xfff9f4);

    const camera = new THREE.PerspectiveCamera(
      45,
      container.clientWidth / container.clientHeight,
      0.1,
      1000
    );
    camera.position.set(0, 0, 5.5);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.3;
    container.appendChild(renderer.domElement);

    // Studio Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.4);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffedd5, 2.8);
    keyLight.position.set(4, 6, 4);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xfda4af, 1.5);
    fillLight.position.set(-4, -2, 2);
    scene.add(fillLight);

    const rimLight = new THREE.PointLight(0xe85d3f, 3, 10);
    rimLight.position.set(0, 3, -2);
    scene.add(rimLight);

    // Master Sculptures Group
    const sculpturesGroup = new THREE.Group();
    scene.add(sculpturesGroup);

    // Professional Materials
    const matCoral = new THREE.MeshPhysicalMaterial({
      color: 0xe85d3f,
      roughness: 0.2,
      metalness: 0.1,
      clearcoat: 0.8,
      clearcoatRoughness: 0.1,
    });

    const matAmber = new THREE.MeshPhysicalMaterial({
      color: 0xf59e0b,
      roughness: 0.18,
      metalness: 0.1,
      clearcoat: 0.9,
    });

    const matTeal = new THREE.MeshPhysicalMaterial({
      color: 0x0d9488,
      roughness: 0.2,
      metalness: 0.15,
      clearcoat: 0.8,
    });

    const matGlass = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      roughness: 0.1,
      transmission: 0.75,
      thickness: 1.2,
      ior: 1.5,
      clearcoat: 1.0,
    });

    const matDark = new THREE.MeshPhysicalMaterial({
      color: 0x111111,
      roughness: 0.3,
      metalness: 0.8,
    });

    // ==========================================
    // 1. SOCIAL SCENE: Vertical Reels & Engagement
    // ==========================================
    const socialGroup = new THREE.Group();
    const phoneFrameGeo = new THREE.BoxGeometry(1.4, 2.2, 0.06);
    const phoneFrame = new THREE.Mesh(phoneFrameGeo, matDark);
    socialGroup.add(phoneFrame);

    const playConeGeo = new THREE.ConeGeometry(0.3, 0.5, 3);
    const playTriangle = new THREE.Mesh(playConeGeo, matCoral);
    playTriangle.rotation.z = -Math.PI / 2;
    playTriangle.position.set(0, 0, 0.1);
    socialGroup.add(playTriangle);

    const heartGeo = new THREE.OctahedronGeometry(0.25);
    const heartMesh = new THREE.Mesh(heartGeo, matCoral);
    heartMesh.position.set(-0.9, 0.6, 0.2);
    socialGroup.add(heartMesh);

    const bubbleGeo = new THREE.BoxGeometry(0.4, 0.3, 0.1);
    const bubbleMesh = new THREE.Mesh(bubbleGeo, matAmber);
    bubbleMesh.position.set(0.9, -0.4, 0.2);
    socialGroup.add(bubbleMesh);
    sculpturesGroup.add(socialGroup);

    // ==========================================
    // 2. ADS SCENE: Megaphone & Bullseye Target
    // ==========================================
    const adsGroup = new THREE.Group();
    const megaphoneGeo = new THREE.ConeGeometry(0.35, 0.9, 16);
    const megaphone = new THREE.Mesh(megaphoneGeo, matAmber);
    megaphone.rotation.z = Math.PI / 4;
    megaphone.position.set(-0.6, -0.3, 0);
    adsGroup.add(megaphone);

    const targetRing1 = new THREE.Mesh(new THREE.TorusGeometry(0.8, 0.05, 16, 64), matCoral);
    targetRing1.position.set(0.5, 0.2, 0);
    adsGroup.add(targetRing1);

    const targetRing2 = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.04, 16, 64), matTeal);
    targetRing2.position.set(0.5, 0.2, 0.05);
    adsGroup.add(targetRing2);

    const dartGeo = new THREE.ConeGeometry(0.1, 0.5, 8);
    const dart = new THREE.Mesh(dartGeo, matDark);
    dart.rotation.x = Math.PI / 2;
    dart.position.set(0.5, 0.2, 0.4);
    adsGroup.add(dart);
    sculpturesGroup.add(adsGroup);

    // ==========================================
    // 3. SEO SCENE: Search Bar & Ranking Staircase
    // ==========================================
    const seoGroup = new THREE.Group();
    const searchBarGeo = new THREE.BoxGeometry(1.6, 0.35, 0.08);
    const searchBar = new THREE.Mesh(searchBarGeo, matGlass);
    searchBar.position.set(0, 0.8, 0);
    seoGroup.add(searchBar);

    // Staircase
    const stairGeo = new THREE.BoxGeometry(0.4, 0.15, 0.4);
    for (let i = 0; i < 4; i++) {
      const step = new THREE.Mesh(stairGeo, i % 2 === 0 ? matTeal : matAmber);
      step.position.set(-0.75 + i * 0.5, -0.6 + i * 0.25, 0);
      seoGroup.add(step);
    }
    const flagGeo = new THREE.ConeGeometry(0.2, 0.4, 4);
    const flag = new THREE.Mesh(flagGeo, matCoral);
    flag.position.set(0.75, 0.35, 0);
    seoGroup.add(flag);
    sculpturesGroup.add(seoGroup);

    // ==========================================
    // 4. AI SCENE: Lightbulb & Orbiting Cards
    // ==========================================
    const aiGroup = new THREE.Group();
    const bulbGeo = new THREE.SphereGeometry(0.5, 32, 32);
    const bulb = new THREE.Mesh(bulbGeo, matGlass);
    aiGroup.add(bulb);

    const coreGeo = new THREE.SphereGeometry(0.22, 16, 16);
    const core = new THREE.Mesh(coreGeo, matAmber);
    aiGroup.add(core);

    const cardGeo = new THREE.BoxGeometry(0.35, 0.5, 0.04);
    for (let i = 0; i < 3; i++) {
      const angle = (i * Math.PI * 2) / 3;
      const aiCard = new THREE.Mesh(cardGeo, matCoral);
      aiCard.position.set(Math.cos(angle) * 1.1, Math.sin(angle) * 1.1, 0);
      aiCard.rotation.z = angle;
      aiGroup.add(aiCard);
    }
    sculpturesGroup.add(aiGroup);

    // ==========================================
    // 5. WEB SCENE: Desktop Browser & Mobile UI
    // ==========================================
    const webGroup = new THREE.Group();
    const desktopGeo = new THREE.BoxGeometry(1.6, 1.1, 0.06);
    const desktop = new THREE.Mesh(desktopGeo, matTeal);
    desktop.position.set(-0.3, 0.1, 0);
    webGroup.add(desktop);

    const mobileGeo = new THREE.BoxGeometry(0.6, 1.2, 0.08);
    const mobile = new THREE.Mesh(mobileGeo, matAmber);
    mobile.position.set(0.9, -0.2, 0.2);
    webGroup.add(mobile);

    const boltGeo = new THREE.BoxGeometry(0.15, 0.6, 0.04);
    const bolt = new THREE.Mesh(boltGeo, matCoral);
    bolt.position.set(0.3, 0.4, 0.3);
    bolt.rotation.z = -0.3;
    webGroup.add(bolt);
    sculpturesGroup.add(webGroup);

    // Visibility Controller
    const updateVisibility = (concept: string) => {
      socialGroup.visible = concept === 'social';
      adsGroup.visible = concept === 'ads';
      seoGroup.visible = concept === 'seo';
      aiGroup.visible = concept === 'ai';
      webGroup.visible = concept === 'web';
    };

    updateVisibility(activeConcept);

    // Resize Observer
    const resizeObserver = new ResizeObserver((entries) => {
      for (let entry of entries) {
        const width = entry.contentRect.width;
        const height = entry.contentRect.height;
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        renderer.setSize(width, height);
      }
    });
    resizeObserver.observe(container);

    // Animation Loop
    let animationFrameId: number;
    const animate = () => {
      updateVisibility(conceptRef.current);

      sculpturesGroup.rotation.y += 0.007;
      sculpturesGroup.rotation.x = Math.sin(Date.now() * 0.001) * 0.08;

      renderer.render(scene, camera);
      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      resizeObserver.disconnect();
      cancelAnimationFrame(animationFrameId);
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div ref={containerRef} className="w-full h-full block rounded-2xl overflow-hidden bg-[#FFF9F4]" />
  );
}
