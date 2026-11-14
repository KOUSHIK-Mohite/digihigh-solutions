'use client';

import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useInView } from 'framer-motion';

gsap.registerPlugin(ScrollTrigger);

export default function HeroMarketingBackdrop() {
  const containerRef = useRef<HTMLDivElement>(null);
  const watermarkRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { amount: 0.1 });
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      const mobile = window.innerWidth < 768 || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      setIsMobile(mobile);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    if (isMobile) return;
    const container = containerRef.current;
    if (!container) return;

    // Scene setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      45,
      container.clientWidth / container.clientHeight,
      0.1,
      1000
    );
    camera.position.set(0, 0, 7);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    container.appendChild(renderer.domElement);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.2);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffedd5, 2.5);
    directionalLight.position.set(5, 5, 5);
    scene.add(directionalLight);

    const pointLight1 = new THREE.PointLight(0xfda4af, 3, 10);
    pointLight1.position.set(-3, 2, 2);
    scene.add(pointLight1);

    const pointLight2 = new THREE.PointLight(0xfdba74, 3, 10);
    pointLight2.position.set(3, -2, 2);
    scene.add(pointLight2);

    // Liquid Glass Wave Mesh
    const geometry = new THREE.PlaneGeometry(12, 12, 48, 48);

    const material = new THREE.MeshPhysicalMaterial({
      color: 0xfffbf5,
      roughness: 0.18,
      metalness: 0.05,
      transmission: 0.65,
      thickness: 1.5,
      ior: 1.45,
      clearcoat: 1.0,
      clearcoatRoughness: 0.1,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.85,
    });

    const mesh = new THREE.Mesh(geometry, material);
    mesh.rotation.x = -Math.PI / 4;
    mesh.position.y = -0.5;
    scene.add(mesh);

    const positionAttribute = geometry.attributes.position;
    const vertexCount = positionAttribute.count;
    const initialZ = new Float32Array(vertexCount);
    for (let i = 0; i < vertexCount; i++) {
      initialZ[i] = positionAttribute.getZ(i);
    }

    // Floating ambient particles
    const particleCount = 60;
    const particleGeometry = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);
    const particleColors = new Float32Array(particleCount * 3);

    const color1 = new THREE.Color(0xe85d3f);
    const color2 = new THREE.Color(0xfdba74);
    const color3 = new THREE.Color(0xffffff);

    for (let i = 0; i < particleCount; i++) {
      particlePositions[i * 3] = (Math.random() - 0.5) * 12;
      particlePositions[i * 3 + 1] = (Math.random() - 0.5) * 8;
      particlePositions[i * 3 + 2] = (Math.random() - 0.5) * 5;

      const mixCol = Math.random();
      const col = mixCol > 0.6 ? color1 : mixCol > 0.3 ? color2 : color3;
      particleColors[i * 3] = col.r;
      particleColors[i * 3 + 1] = col.g;
      particleColors[i * 3 + 2] = col.b;
    }

    particleGeometry.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    particleGeometry.setAttribute('color', new THREE.BufferAttribute(particleColors, 3));

    const particleMaterial = new THREE.PointsMaterial({
      size: 0.06,
      vertexColors: true,
      transparent: true,
      opacity: 0.7,
      blending: THREE.AdditiveBlending,
    });

    const particleSystem = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particleSystem);

    let mouseX = 0;
    let mouseY = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      targetMouseX = (e.clientX / window.innerWidth) * 2 - 1;
      targetMouseY = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('mousemove', handleMouseMove);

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

    const st = ScrollTrigger.create({
      trigger: container,
      start: 'top top',
      end: 'bottom top',
      scrub: 1.2,
      onUpdate: (self) => {
        const progress = self.progress;
        camera.position.z = 7 - progress * 2.2;
        camera.position.y = progress * 0.8;
        mesh.rotation.z = progress * 0.35;

        if (watermarkRef.current) {
          watermarkRef.current.style.transform = `translateX(${progress * -180}px)`;
        }
      },
    });

    let animationFrameId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      // Skip render workload entirely when scrolled out of view for 0fps idle CPU usage
      if (!isInView) return;

      const elapsedTime = clock.getElapsedTime();

      mouseX += (targetMouseX - mouseX) * 0.05;
      mouseY += (targetMouseY - mouseY) * 0.05;

      scene.rotation.y = mouseX * 0.15;
      scene.rotation.x = -mouseY * 0.15;

      const posAttr = geometry.attributes.position;
      for (let i = 0; i < vertexCount; i++) {
        const x = posAttr.getX(i);
        const y = posAttr.getY(i);
        const z = initialZ[i] + Math.sin(x * 0.6 + elapsedTime * 1.5) * 0.25 + Math.cos(y * 0.6 + elapsedTime * 1.2) * 0.25;
        posAttr.setZ(i, z);
      }
      posAttr.needsUpdate = true;

      const pPos = particleGeometry.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < particleCount; i++) {
        let py = pPos.getY(i);
        py += 0.003;
        if (py > 4) py = -4;
        pPos.setY(i, py);
      }
      pPos.needsUpdate = true;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      resizeObserver.disconnect();
      st.kill();
      cancelAnimationFrame(animationFrameId);

      geometry.dispose();
      material.dispose();
      particleGeometry.dispose();
      particleMaterial.dispose();
      renderer.dispose();

      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [isInView, isMobile]);

  return (
    <div ref={containerRef} className="absolute inset-0 w-full h-full pointer-events-none overflow-hidden z-0">
      {/* Layer 1 — Architectural Studio Grid & Sunlit Aura */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#FAF9F6] via-[#FFF8F3] to-[#F4F1EA] opacity-90" />
      <div className="absolute inset-0 bg-[radial-gradient(#111111_1px,transparent_1px)] [background-size:32px_32px] opacity-40" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(232,93,63,0.12),transparent_65%)] md:hidden pointer-events-none" />
      <div className="absolute -top-32 left-1/4 w-[600px] h-[600px] bg-[#FDE6D8]/60 blur-[60px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-[#FEF3C7]/60 blur-[60px] rounded-full pointer-events-none" />

      {/* Layer 2 — Giant Kinetic Editorial Watermark */}
      <div className="absolute top-1/2 left-0 transform -translate-y-1/2 w-full overflow-hidden whitespace-nowrap pointer-events-none select-none z-0">
        <div ref={watermarkRef} className="text-[14vw] font-black font-mono tracking-tighter text-stone-900/[0.03] uppercase transition-transform duration-75">
          DIGITAL &bull; CREATIVE &bull; GROWTH &bull; SOLUTIONS &bull;
        </div>
      </div>

      {/* Three.js Canvas Container (Desktop Only) */}
      {!isMobile && <canvas className="absolute inset-0 w-full h-full pointer-events-none" />}
    </div>
  );
}
