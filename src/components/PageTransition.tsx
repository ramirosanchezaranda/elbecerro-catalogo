import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { useLocation } from 'react-router-dom';

interface PageTransitionProps {
  children: React.ReactNode;
}

const getRouteOrder = (pathname: string): number => {
  if (pathname === '/') return 0;
  if (pathname === '/productos') return 1;
  if (pathname === '/carrito') return 2;
  return 0;
};

export const PageTransition: React.FC<PageTransitionProps> = ({ children }) => {
  const [displayLocation, setDisplayLocation] = useState(useLocation());
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [showContent, setShowContent] = useState(true);
  const [showOverlay, setShowOverlay] = useState(false);
  const [direction, setDirection] = useState<'left' | 'right'>('right');
  const location = useLocation();

  useEffect(() => {
    if (location.pathname !== displayLocation.pathname) {
      const currentOrder = getRouteOrder(displayLocation.pathname);
      const nextOrder = getRouteOrder(location.pathname);
      const slideDirection = nextOrder > currentOrder ? 'right' : 'left';
      
      setDirection(slideDirection);
      setIsTransitioning(true);
      
      // Paso 1: Fade out suave del contenido anterior (500ms)
      setShowContent(false);

      // Paso 2: Iniciar entrada de las capas después del fade out
      setTimeout(() => {
        setShowOverlay(true);
      }, 500);

      // Paso 3: Cambiar contenido (de fondo, mientras capas están sobre la pantalla)
      setTimeout(() => {
        setDisplayLocation(location);
        window.scrollTo(0, 0);
      }, 950);

      // Paso 4: Hacer que las capas salgan
      setTimeout(() => {
        setShowOverlay(false);
      }, 1350);

      // Paso 5: Mostrar el nuevo contenido DESPUÉS de que las capas hayan salido (500ms de fade in)
      setTimeout(() => {
        setShowContent(true);
        setIsTransitioning(false);
      }, 2250);
    }
  }, [location, displayLocation]);

  const transitionOverlay = isTransitioning ? createPortal(
    <>
      <div
        style={{
          position: 'fixed',
          inset: 0,
          width: '100%',
          height: '100%',
          background: '#000000',
          zIndex: 2147483646,
          transform: showOverlay 
            ? 'translateX(0)' 
            : `translateX(${direction === 'right' ? '110%' : '-110%'})`,
          transition: 'transform 800ms cubic-bezier(0.645, 0.045, 0.355, 1.000)',
          willChange: 'transform',
        }}
      />
      <div
        style={{
          position: 'fixed',
          inset: 0,
          width: '100%',
          height: '100%',
          background: '#0a0a0a',
          zIndex: 2147483647,
          transform: showOverlay 
            ? 'translateX(0)' 
            : `translateX(${direction === 'right' ? '110%' : '-110%'})`,
          transition: 'transform 900ms cubic-bezier(0.645, 0.045, 0.355, 1.000)',
          transitionDelay: '50ms',
          willChange: 'transform',
        }}
      />
    </>,
    document.body
  ) : null;

  return (
    <>
      {transitionOverlay}

      {/* Contenido - usar displayLocation para mantener el contenido antiguo hasta el cambio */}
      <div
        style={{
          opacity: showContent ? 1 : 0,
          transition: 'opacity 500ms ease-in-out',
          visibility: isTransitioning && !showContent ? 'hidden' : 'visible',
        }}
      >
        {displayLocation.pathname === location.pathname ? children : null}
      </div>
    </>
  );
};
