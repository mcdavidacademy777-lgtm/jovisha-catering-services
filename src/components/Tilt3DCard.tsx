import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type MouseEvent,
  type ReactNode,
} from 'react';

interface Tilt3DCardProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
  glare?: boolean;
  scale?: number;
  perspective?: number;
}

function shouldDisable3DTilt(): boolean {
  if (typeof window === 'undefined') return true;
  const reducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;
  const coarsePointer = window.matchMedia(
    '(hover: none), (pointer: coarse)'
  ).matches;
  return reducedMotion || coarsePointer;
}

export function Tilt3DCard({
  children,
  className = '',
  maxTilt = 9,
  glare = true,
  scale = 1.018,
  perspective = 1150,
}: Tilt3DCardProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);

  const [transform, setTransform] = useState(
    `perspective(${perspective}px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`
  );
  const [glarePos, setGlarePos] = useState({
    x: 50,
    y: 50,
    angle: 135,
    opacity: 0,
  });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  const handleMouseMove = useCallback(
    (event: MouseEvent<HTMLDivElement>) => {
      if (shouldDisable3DTilt()) return;

      const node = containerRef.current;
      if (!node) return;

      const clientX = event.clientX;
      const clientY = event.clientY;

      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }

      rafRef.current = window.requestAnimationFrame(() => {
        const rect = node.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) return;

        const px = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
        const py = Math.min(1, Math.max(0, (clientY - rect.top) / rect.height));

        const rotateY = (px - 0.5) * (maxTilt * 2);
        const rotateX = (0.5 - py) * (maxTilt * 2);
        const angle = Math.round(
          (Math.atan2(py - 0.5, px - 0.5) * 180) / Math.PI + 90
        );

        setTransform(
          `perspective(${perspective}px) rotateX(${rotateX.toFixed(
            2
          )}deg) rotateY(${rotateY.toFixed(
            2
          )}deg) scale3d(${scale}, ${scale}, ${scale})`
        );
        setGlarePos({
          x: Math.round(px * 100),
          y: Math.round(py * 100),
          angle,
          opacity: 1,
        });
      });
    },
    [maxTilt, perspective, scale]
  );

  const handleMouseEnter = useCallback(() => {
    if (shouldDisable3DTilt()) return;
    setIsHovering(true);
  }, []);

  const handleMouseLeave = useCallback(() => {
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    setIsHovering(false);
    setTransform(
      `perspective(${perspective}px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`
    );
    setGlarePos((prev) => ({ ...prev, opacity: 0 }));
  }, [perspective]);

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        transform,
        transition: isHovering
          ? 'transform 120ms cubic-bezier(0.22, 1, 0.36, 1)'
          : 'transform 540ms cubic-bezier(0.22, 1, 0.36, 1)',
      }}
      className={`preserve-3d relative will-change-transform ${className}`}
    >
      {children}
      {glare && (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300"
            style={{
              opacity: glarePos.opacity * 0.6,
              background: `radial-gradient(circle at ${glarePos.x}% ${glarePos.y}%, rgba(255, 255, 255, 0.65), rgba(200, 155, 84, 0.16) 34%, transparent 68%)`,
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300"
            style={{
              opacity: glarePos.opacity * 0.42,
              background: `linear-gradient(${glarePos.angle}deg, rgba(230, 197, 135, 0.3) 0%, transparent 42%, rgba(168, 59, 87, 0.12) 100%)`,
              mixBlendMode: 'soft-light',
            }}
          />
        </>
      )}
    </div>
  );
}
