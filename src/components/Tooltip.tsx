import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

interface TooltipProps {
  isOpen: boolean;
  onClose: () => void;
  targetElement?: HTMLElement | null;
  message: string;
  step: number;
  totalSteps: number;
  onNext?: () => void;
  position?: 'top' | 'bottom' | 'left' | 'right';
}

export function Tooltip({
  isOpen,
  onClose,
  targetElement,
  message,
  step,
  totalSteps,
  onNext,
  position = 'bottom'
}: TooltipProps) {
  const [coords, setCoords] = useState({ top: 0, left: 0 });

  useEffect(() => {
    if (isOpen && targetElement) {
      const rect = targetElement.getBoundingClientRect();
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      const scrollLeft = window.pageXOffset || document.documentElement.scrollLeft;

      let top = 0;
      let left = 0;

      switch (position) {
        case 'bottom':
          top = rect.bottom + scrollTop + 10;
          left = rect.left + scrollLeft + rect.width / 2;
          break;
        case 'top':
          top = rect.top + scrollTop - 10;
          left = rect.left + scrollLeft + rect.width / 2;
          break;
        case 'right':
          top = rect.top + scrollTop + rect.height / 2;
          left = rect.right + scrollLeft + 10;
          break;
        case 'left':
          top = rect.top + scrollTop + rect.height / 2;
          left = rect.left + scrollLeft - 10;
          break;
      }

      setCoords({ top, left });
    }
  }, [isOpen, targetElement, position]);

  if (!isOpen) return null;

  return createPortal(
    <>
      {/* Overlay con highlight */}
      <div
        className="fixed inset-0 bg-black/60 z-[9998] animate-fade-in"
        onClick={onClose}
      />
      
      {/* Highlight del elemento */}
      {targetElement && (
        <div
          className="fixed z-[9999] pointer-events-none"
          style={{
            top: targetElement.getBoundingClientRect().top + window.pageYOffset - 8,
            left: targetElement.getBoundingClientRect().left + window.pageXOffset - 8,
            width: targetElement.offsetWidth + 16,
            height: targetElement.offsetHeight + 16,
            boxShadow: '0 0 0 4px rgba(212, 175, 55, 0.5), 0 0 0 9999px rgba(0, 0, 0, 0.6)',
            borderRadius: '12px',
            transition: 'all 0.3s ease'
          }}
        />
      )}

      {/* Tooltip */}
      <div
        className="fixed z-[10000] animate-scale-in"
        style={{
          top: coords.top,
          left: coords.left,
          transform: position === 'bottom' || position === 'top' 
            ? 'translateX(-50%)' 
            : position === 'right' 
              ? 'translateY(-50%)' 
              : 'translate(-100%, -50%)'
        }}
      >
        <div className="bg-gradient-to-br from-neutral-900 to-neutral-800 border-2 border-primary/50 rounded-2xl p-6 shadow-2xl max-w-sm">
          {/* Flecha */}
          <div
            className={`absolute w-4 h-4 bg-gradient-to-br from-neutral-900 to-neutral-800 border-primary/50 transform rotate-45 ${
              position === 'bottom' 
                ? '-top-2 left-1/2 -translate-x-1/2 border-t-2 border-l-2' 
                : position === 'top'
                  ? '-bottom-2 left-1/2 -translate-x-1/2 border-b-2 border-r-2'
                  : position === 'right'
                    ? '-left-2 top-1/2 -translate-y-1/2 border-t-2 border-l-2'
                    : '-right-2 top-1/2 -translate-y-1/2 border-b-2 border-r-2'
            }`}
          />

          {/* Contador de pasos */}
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm font-bold text-gradient">
              Paso {step} de {totalSteps}
            </span>
            <button
              onClick={onClose}
              className="text-text-tertiary hover:text-text transition-colors"
            >
              <span className="text-lg">✕</span>
            </button>
          </div>

          {/* Mensaje */}
          <p className="text-text text-base leading-relaxed mb-6">
            {message}
          </p>

          {/* Botones */}
          <div className="flex gap-3">
            <button
              onClick={onClose}
              className="flex-1 px-4 py-2 bg-neutral-700 hover:bg-neutral-600 text-text rounded-lg transition-colors"
            >
              Saltar
            </button>
            {onNext && (
              <button
                onClick={onNext}
                className="flex-1 px-4 py-2 bg-gradient-to-r from-primary to-accent text-white font-semibold rounded-lg hover:shadow-lg hover:scale-105 transition-all"
              >
                Siguiente
              </button>
            )}
          </div>
        </div>
      </div>
    </>,
    document.body
  );
}
