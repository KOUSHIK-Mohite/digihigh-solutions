'use client';

import { useEffect, ReactNode } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function SmoothScroll({ children }: { children: ReactNode }) {
  useEffect(() => {
    // Refresh ScrollTrigger to sync with 100% native hardware-accelerated browser scrolling
    ScrollTrigger.refresh();
  }, []);

  return <>{children}</>;
}
