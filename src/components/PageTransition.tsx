import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

interface PageTransitionProps {
  children: React.ReactNode;
}

export function PageTransition({ children }: PageTransitionProps) {
  const location = useLocation();
  const containerRef = useRef<HTMLDivElement>(null);
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    const el = containerRef.current;
    if (!el) return;

    el.classList.remove('animate-page-enter');
    // Force reflow to restart animation
    void el.offsetHeight;
    el.classList.add('animate-page-enter');
  }, [location.pathname]);

  return (
    <div ref={containerRef} className="animate-page-enter">
      {children}
    </div>
  );
}
