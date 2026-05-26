import React, { useRef, useState, useEffect } from 'react';
import { playMechanicalClick, playStampThud } from '../services/SoundEngine';
import { RotateCw, Maximize2, Move } from 'lucide-react';

export default function CanvasLayer({
  productType,
  config,
  onChangeConfig,
  showGuides
}) {
  const containerRef = useRef(null);
  const textRef = useRef(null);
  
  const [isDragging, setIsDragging] = useState(false);
  const [isRotating, setIsRotating] = useState(false);
  const [isScaling, setIsScaling] = useState(false);
  
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [initialPos, setInitialPos] = useState({ x: 50, y: 60 });
  const [initialAngle, setInitialAngle] = useState(0);
  const [initialSize, setInitialSize] = useState(20);
  const [centerOffset, setCenterOffset] = useState({ x: 0, y: 0 });

  // Bounding Boxes por tipo de accesorio (en porcentaje %)
  const bounds = productType === 'iphone' 
    ? { minX: 15, maxX: 85, minY: 32, maxY: 88 } 
    : { minX: 10, maxX: 90, minY: 15, maxY: 85 };

  // Fórmula premium de reducción automática de tamaño de fuente
  // Evita que palabras muy largas (ej. OTORRINONARINGOLOGO) se salgan de los límites
  const getDynamicFontSize = () => {
    const baseSize = config.fontSize;
    const textLength = config.text ? config.text.length : 0;
    
    if (textLength <= 6) return baseSize;
    
    // Si tiene más de 6 caracteres, aplicamos reducción suave y progresiva
    const reductionFactor = Math.min(0.45, (textLength - 6) * 0.035);
    return Math.round(baseSize * (1 - reductionFactor));
  };

  // Efectos de texto con clases CSS para simular foils metalizados y relieve
  const getEffectClass = () => {
    switch (config.textEffect) {
      case 'foil-gold':
        return 'text-transparent bg-clip-text bg-gradient-to-r from-yellow-100 via-yellow-400 to-yellow-600 drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] filter brightness-110 select-none animate-pulse-slow';
      case 'foil-silver':
        return 'text-transparent bg-clip-text bg-gradient-to-r from-gray-100 via-gray-300 to-gray-500 drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] select-none';
      case 'embossed':
        // Grabado seco: Simula bajorrelieve tallado en cuero mediante doble sombra inversa
        return 'text-[#151515] opacity-85 select-none drop-shadow-[0.5px_0.5px_0.2px_rgba(255,255,255,0.15)] shadow-inner font-bold filter saturate-50 brightness-75';
      case 'plain':
      default:
        return 'text-white select-none drop-shadow-[0_1px_2px_rgba(0,0,0,0.5)]';
    }
  };

  const handlePointerDown = (e, action) => {
    e.stopPropagation();
    e.preventDefault();
    
    if (!containerRef.current || !textRef.current) return;
    
    const containerRect = containerRef.current.getBoundingClientRect();
    const textRect = textRef.current.getBoundingClientRect();
    const textCenter = {
      x: textRect.left + textRect.width / 2,
      y: textRect.top + textRect.height / 2
    };

    playMechanicalClick();

    if (action === 'drag') {
      setIsDragging(true);
      setDragStart({ x: e.clientX, y: e.clientY });
      setInitialPos({ x: config.posX, y: config.posY });
    } else if (action === 'rotate') {
      setIsRotating(true);
      // Calcular ángulo inicial respecto al centro
      const dx = e.clientX - textCenter.x;
      const dy = e.clientY - textCenter.y;
      const angle = Math.atan2(dy, dx) * (180 / Math.PI);
      setDragStart({ x: e.clientX, y: e.clientY });
      setInitialAngle(config.rotation - angle);
    } else if (action === 'scale') {
      setIsScaling(false); // Activado por PointerMove
      setIsScaling(true);
      const dx = e.clientX - textCenter.x;
      const dy = e.clientY - textCenter.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      setDragStart({ x: e.clientX, y: e.clientY });
      setInitialSize(config.fontSize);
      setCenterOffset({ x: dist, y: 0 });
    }
  };

  useEffect(() => {
    const handlePointerMove = (e) => {
      if (!isDragging && !isRotating && !isScaling) return;
      if (!containerRef.current || !textRef.current) return;

      const containerRect = containerRef.current.getBoundingClientRect();
      const textRect = textRef.current.getBoundingClientRect();
      const textCenter = {
        x: textRect.left + textRect.width / 2,
        y: textRect.top + textRect.height / 2
      };

      if (isDragging) {
        const dx = e.clientX - dragStart.x;
        const dy = e.clientY - dragStart.y;
        
        // Conversión de px a porcentaje del contenedor
        const pctX = Math.round(initialPos.x + (dx / containerRect.width) * 100);
        const pctY = Math.round(initialPos.y + (dy / containerRect.height) * 100);
        
        // Mantener dentro del Bounding Box del accesorio
        const clampedX = Math.max(bounds.minX, Math.min(bounds.maxX, pctX));
        const clampedY = Math.max(bounds.minY, Math.min(bounds.maxY, pctY));
        
        onChangeConfig({ posX: clampedX, posY: clampedY });
      } else if (isRotating) {
        const dx = e.clientX - textCenter.x;
        const dy = e.clientY - textCenter.y;
        const currentAngle = Math.atan2(dy, dx) * (180 / Math.PI);
        let newRotation = Math.round(initialAngle + currentAngle);
        
        // Restringir a saltos de 1 grado y límite de -180 a 180
        if (newRotation > 180) newRotation -= 360;
        if (newRotation < -180) newRotation += 360;
        
        onChangeConfig({ rotation: newRotation });
      } else if (isScaling) {
        const dx = e.clientX - textCenter.x;
        const dy = e.clientY - textCenter.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        
        // Escalar proporcional al cambio de distancia respecto al centro
        const ratio = dist / centerOffset.x;
        const newSize = Math.round(initialSize * ratio);
        const clampedSize = Math.max(10, Math.min(48, newSize));
        
        onChangeConfig({ fontSize: clampedSize });
      }
    };

    const handlePointerUp = () => {
      if (isDragging || isRotating || isScaling) {
        playStampThud();
        setIsDragging(false);
        setIsRotating(false);
        setIsScaling(false);
      }
    };

    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
    
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
    };
  }, [isDragging, isRotating, isScaling, dragStart, initialPos, initialAngle, initialSize, centerOffset]);

  // Si no hay texto, no renderizar elementos interactivos ni widgets
  const hasText = config.text && config.text.trim().length > 0;

  return (
    <div 
      ref={containerRef}
      className={`absolute inset-0 z-20 pointer-events-auto rounded-3xl overflow-hidden ${
        showGuides ? 'ring-1 ring-accent-gold/20' : ''
      }`}
    >
      {/* Guía visual Bounding Box (Safe Area de impresión) */}
      {showGuides && (
        <div 
          className="absolute border border-dashed border-accent-gold/40 rounded-xl flex items-start justify-center pointer-events-none"
          style={{
            left: `${bounds.minX}%`,
            right: `${100 - bounds.maxX}%`,
            top: `${bounds.minY}%`,
            bottom: `${100 - bounds.maxY}%`
          }}
        >
          <span className="text-[8px] tracking-[0.2em] font-medium text-accent-gold/50 bg-[#0f1116]/80 px-2 py-0.5 mt-[-6px] rounded border border-accent-gold/10">
            ZONA DE GRABADO
          </span>
        </div>
      )}

      {/* Elemento de Texto Grabado Interactivo */}
      {hasText && (
        <div
          ref={textRef}
          className={`absolute flex items-center justify-center p-4 cursor-move transition-shadow duration-300 ${
            isDragging ? 'scale-105 active-drag cursor-grabbing' : ''
          }`}
          style={{
            left: `${config.posX}%`,
            top: `${config.posY}%`,
            transform: `translate(-50%, -50%) rotate(${config.rotation}deg)`,
            touchAction: 'none'
          }}
          onPointerDown={(e) => handlePointerDown(e, 'drag')}
        >
          {/* Texto de Grabado Realista con ajuste automático de escala y envoltura segura */}
          <span
            className={`${getEffectClass()} whitespace-normal break-all text-center leading-[1.1] tracking-wide inline-block select-none`}
            style={{
              fontFamily: config.font,
              fontSize: `${getDynamicFontSize()}px`,
              pointerEvents: 'none', // Deja que el div contenedor reciba el arrastre
              maxWidth: productType === 'iphone' ? '180px' : '290px' // Límite exacto del chasis para evitar desbordes
            }}
          >
            {config.text}
          </span>

          {/* Anillo de Selección y Manipuladores Táctiles (Sólo si guías están activas o al interactuar) */}
          {(showGuides || isDragging || isRotating || isScaling) && (
            <div className="absolute -inset-1 border border-accent-gold/50 rounded-lg pointer-events-none animate-fade-in">
              
              {/* Botón de Rotación (Arriba-Centro) */}
              <button
                className="absolute -top-6 left-1/2 -translate-x-1/2 w-5 height-5 h-5 rounded-full bg-bg-secondary border border-accent-gold/50 text-accent-gold flex items-center justify-center cursor-pointer pointer-events-auto hover:bg-accent-gold hover:text-bg-primary transition-all duration-200"
                style={{ touchAction: 'none' }}
                onPointerDown={(e) => handlePointerDown(e, 'rotate')}
                title="Rotar texto"
              >
                <RotateCw className="w-3 h-3" />
              </button>

              {/* Botón de Redimensionado (Abajo-Derecha) */}
              <button
                className="absolute -bottom-6 -right-6 w-5 h-5 rounded-full bg-bg-secondary border border-accent-gold/50 text-accent-gold flex items-center justify-center cursor-se-resize pointer-events-auto hover:bg-accent-gold hover:text-bg-primary transition-all duration-200"
                style={{ touchAction: 'none' }}
                onPointerDown={(e) => handlePointerDown(e, 'scale')}
                title="Redimensionar texto"
              >
                <Maximize2 className="w-3 h-3 transform rotate-90" />
              </button>

              {/* Pequeño indicador del centro */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-accent-gold/80" />
            </div>
          )}
        </div>
      )}
    </div>
  );
}
