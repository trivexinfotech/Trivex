"use client";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
/**
 * The signature Folded Light Thread:
 * - Desktop (lg+): One continuous 60-degree folded spectrum SVG ribbon routed through
 *   open vertical/diagonal gutters behind content, ending by framing the Contact form.
 * - Mobile (<lg): Slim left-edge rail with 60-degree jogs that never blocks text or clicks.
 */
export function FoldedThread() {
    const prefersReducedMotion = useReducedMotion();
    const { scrollYProgress } = useScroll();
    const desktopPathLength = useTransform(scrollYProgress, [0, 0.96], [0.1, 1]);
    const mobilePathLength = useTransform(scrollYProgress, [0, 0.96], [0.12, 1]);
    const desktopPath = "M 1040 80 L 1360 634 L 1360 1120 L 72 1865 L 72 2480 L 1370 3230 L 1370 3920 L 760 4272 L 760 4680 L 1360 4680";
    return (<div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
      {/* Desktop 60-degree folded ribbon */}
      <svg viewBox="0 0 1440 4800" preserveAspectRatio="none" className="hidden lg:block h-full w-full" fill="none">
        <defs>
          <linearGradient id="trivex-thread-spectrum" x1="0" y1="0" x2="0" y2="4800" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0EF3F8"/>
            <stop offset="20%" stopColor="#337EF2"/>
            <stop offset="40%" stopColor="#941BFF"/>
            <stop offset="56%" stopColor="#FE517C"/>
            <stop offset="68%" stopColor="#FF9E52"/>
            <stop offset="80%" stopColor="#12CFFD"/>
            <stop offset="93%" stopColor="#337EF2"/>
            <stop offset="100%" stopColor="#FE517C"/>
          </linearGradient>
        </defs>

        <path d={desktopPath} stroke="url(#trivex-thread-spectrum)" strokeOpacity="0.13" strokeWidth="2" strokeLinejoin="miter"/>

        {prefersReducedMotion ? (<path d={desktopPath} stroke="url(#trivex-thread-spectrum)" strokeOpacity="0.38" strokeWidth="3.5" strokeLinecap="square" strokeLinejoin="miter"/>) : (<motion.path d={desktopPath} stroke="url(#trivex-thread-spectrum)" strokeOpacity="0.4" strokeWidth="3.5" strokeLinecap="square" strokeLinejoin="miter" style={{ pathLength: desktopPathLength }}/>)}
      </svg>

      {/* Mobile slim left-edge rail */}
      <svg viewBox="0 0 24 2400" preserveAspectRatio="none" className="lg:hidden absolute left-1.5 top-0 h-full w-4" fill="none">
        <defs>
          <linearGradient id="trivex-thread-mobile" x1="0" y1="0" x2="0" y2="2400" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0EF3F8"/>
            <stop offset="25%" stopColor="#337EF2"/>
            <stop offset="50%" stopColor="#941BFF"/>
            <stop offset="75%" stopColor="#FE517C"/>
            <stop offset="100%" stopColor="#FF9E52"/>
          </linearGradient>
        </defs>
        <path d="M 6 0 L 6 340 L 16 357 L 6 374 L 6 820 L 16 837 L 6 854 L 6 1420 L 16 1437 L 6 1454 L 6 2000 L 16 2017 L 6 2034 L 6 2400" stroke="url(#trivex-thread-mobile)" strokeOpacity="0.18" strokeWidth="2"/>
        {prefersReducedMotion ? (<path d="M 6 0 L 6 340 L 16 357 L 6 374 L 6 820 L 16 837 L 6 854 L 6 1420 L 16 1437 L 6 1454 L 6 2000 L 16 2017 L 6 2034 L 6 2400" stroke="url(#trivex-thread-mobile)" strokeOpacity="0.65" strokeWidth="2.5"/>) : (<motion.path d="M 6 0 L 6 340 L 16 357 L 6 374 L 6 820 L 16 837 L 6 854 L 6 1420 L 16 1437 L 6 1454 L 6 2000 L 16 2017 L 6 2034 L 6 2400" stroke="url(#trivex-thread-mobile)" strokeOpacity="0.7" strokeWidth="2.5" style={{ pathLength: mobilePathLength }}/>)}
      </svg>
    </div>);
}
