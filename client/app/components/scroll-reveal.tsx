'use client';

import { useEffect, useRef, type ReactNode, type CSSProperties } from 'react';

type RevealDirection = 'up' | 'down' | 'left' | 'right' | 'zoom' | 'fade';

interface ScrollRevealProps {
  children: ReactNode;
  /** Animation direction. Default: 'up' */
  direction?: RevealDirection;
  /** Delay in ms before animation starts after becoming visible. Default: 0 */
  delay?: number;
  /** Animation duration in ms. Default: 700 */
  duration?: number;
  /** Distance to translate in px. Default: 40 */
  distance?: number;
  /** IntersectionObserver threshold (0–1). Default: 0.15 */
  threshold?: number;
  /** If true, element re-hides when scrolled out. Default: false */
  repeat?: boolean;
  /** Additional className */
  className?: string;
}

/**
 * Wrap any content in <ScrollReveal> to animate it on scroll.
 *
 * Uses IntersectionObserver for performant, GPU-accelerated reveal animations.
 * Respects prefers-reduced-motion.
 */
export function ScrollReveal({
  children,
  direction = 'up',
  delay = 0,
  duration = 700,
  distance = 40,
  threshold = 0.15,
  repeat = false,
  className = '',
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Respect reduced-motion preference
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) {
      el.style.opacity = '1';
      el.style.transform = 'none';
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // Animate in
          el.style.transitionDelay = `${delay}ms`;
          el.style.opacity = '1';
          el.style.transform = 'translate3d(0,0,0) scale(1)';

          if (!repeat) {
            observer.unobserve(el);
          }
        } else if (repeat) {
          // Reset when scrolled out
          el.style.transitionDelay = '0ms';
          el.style.opacity = '0';
          el.style.transform = getInitialTransform(direction, distance);
        }
      },
      { threshold, rootMargin: '0px 0px -50px 0px' }
    );

    observer.observe(el);

    return () => observer.disconnect();
  }, [delay, direction, distance, repeat, threshold]);

  const initialTransform = getInitialTransform(direction, distance);

  const style: CSSProperties = {
    opacity: 0,
    transform: initialTransform,
    transition: `opacity ${duration}ms cubic-bezier(0.16, 1, 0.3, 1), transform ${duration}ms cubic-bezier(0.16, 1, 0.3, 1)`,
    willChange: 'opacity, transform',
  };

  return (
    <div ref={ref} className={className} style={style}>
      {children}
    </div>
  );
}

function getInitialTransform(direction: RevealDirection, distance: number): string {
  switch (direction) {
    case 'up':
      return `translate3d(0, ${distance}px, 0)`;
    case 'down':
      return `translate3d(0, -${distance}px, 0)`;
    case 'left':
      return `translate3d(${distance}px, 0, 0)`;
    case 'right':
      return `translate3d(-${distance}px, 0, 0)`;
    case 'zoom':
      return `scale(0.92)`;
    case 'fade':
      return `translate3d(0, 0, 0)`;
    default:
      return `translate3d(0, ${distance}px, 0)`;
  }
}

/**
 * Helper component for staggering children.
 * Each direct child gets a delay increment.
 */
interface StaggerContainerProps {
  children: ReactNode;
  /** Direction for each child. Default: 'up' */
  direction?: RevealDirection;
  /** Delay increment per child in ms. Default: 100 */
  stagger?: number;
  /** Base delay for first child. Default: 0 */
  baseDelay?: number;
  /** Duration per child. Default: 600 */
  duration?: number;
  /** Distance per child. Default: 30 */
  distance?: number;
  /** Additional className for the wrapper */
  className?: string;
}

export function StaggerChildren({
  children,
  direction = 'up',
  stagger = 100,
  baseDelay = 0,
  duration = 600,
  distance = 30,
  className = '',
}: StaggerContainerProps) {
  const items = Array.isArray(children) ? children : [children];

  return (
    <div className={className}>
      {items.map((child, i) => (
        <ScrollReveal
          key={i}
          direction={direction}
          delay={baseDelay + i * stagger}
          duration={duration}
          distance={distance}
        >
          {child}
        </ScrollReveal>
      ))}
    </div>
  );
}
