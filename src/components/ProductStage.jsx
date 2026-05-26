import React from 'react';
import CanvasLayer from './CanvasLayer';
import { PRODUCT_IMAGES } from '../constants/products';
import { playMechanicalClick } from '../services/SoundEngine';
import { Smartphone, Eye, CreditCard } from 'lucide-react';

export default function ProductStage({
  productType,
  angle,
  onChangeAngle,
  config,
  onChangeConfig,
  showGuides
}) {
  // Verificar si hay una imagen fotorrealista provista por el usuario para este ángulo
  const activeImages = PRODUCT_IMAGES[productType][angle] || {};
  const hasUserShadow = activeImages.shadow && activeImages.shadow.trim() !== '';
  const hasUserMask = activeImages.colorMask && activeImages.colorMask.trim() !== '';
  const hasUserSpecular = activeImages.specular && activeImages.specular.trim() !== '';

  const handleAngleBtnClick = (newAngle) => {
    playMechanicalClick();
    onChangeAngle(newAngle);
  };

  // Ajustes de tamaño físico según modelo de iPhone
  const getIphoneScale = () => {
    if (productType !== 'iphone') return 1;
    // Escalar según modelo
    const modelId = config.model;
    if (modelId.includes('max') || modelId.includes('plus')) return 1.03;
    if (modelId.includes('mini')) return 0.88;
    if (modelId === 'iphone-11-pro') return 0.93;
    return 0.98; // Estándar
  };

  // Determinar si la pantalla tiene Dynamic Island o Notch clásico
  const hasDynamicIsland = () => {
    const m = config.model;
    return m.includes('15') || m === 'iphone-14-pro' || m === 'iphone-14-pro-max';
  };

  // Determinar la distribución de cámara del modelo seleccionado
  const getCameraType = () => {
    const m = config.model;
    if (m.includes('pro') || m === 'iphone-11-pro-max') {
      return 'pro'; // Triple lente (Pro y Pro Max)
    } else if (
      m.includes('15') || m.includes('14') || m.includes('13')
    ) {
      return 'diagonal'; // Doble lente diagonal (iPhone 13, 14, 15 estándar/plus/mini)
    } else {
      return 'vertical'; // Doble lente vertical (iPhone 11, 12 estándar/mini)
    }
  };

  // Determinar herrajes metálicos del logo/detalles
  const getMetalGradient = () => {
    const hw = config.hardwareFinish;
    if (hw === 'gold') return 'linear-gradient(135deg, #f3d078 0%, #c59b38 50%, #916c16 100%)';
    if (hw === 'silver') return 'linear-gradient(135deg, #ffffff 0%, #b0b0b0 50%, #707070 100%)';
    return 'linear-gradient(135deg, #535c68 0%, #2f3640 50%, #1e272e 100%)'; // Gunmetal
  };

  return (
    <div className="w-full flex flex-col items-center justify-between h-full py-4 relative">
      
      {/* 2.5D LAYERING PRODUCTS VIEW STAGE */}
      <div className="flex-1 w-full flex items-center justify-center min-h-[440px] relative">
        
        {/* ========================================== */}
        {/* IPHONE CASE STAGE                          */}
        {/* ========================================== */}
        {productType === 'iphone' && (
          <div 
            className="relative transition-all duration-500 ease-out select-none"
            style={{
              width: '270px',
              height: '540px',
              transform: `scale(${getIphoneScale()})`,
            }}
          >
            {/* Sombra de chasis principal */}
            <div className="absolute inset-[15px_10px_5px_15px] rounded-[46px] bg-black/85 blur-[22px] -z-10 pointer-events-none" />

            {/* A. CAPA FOTORREALISTA O RENDERS DINÁMICOS VECTORIAL-SHADED */}
            {hasUserShadow ? (
              // CAPA 1: Imagen real con las sombras naturales del producto en escala de grises
              <img 
                src={activeImages.shadow} 
                alt="Shadow Layer" 
                className="absolute inset-0 w-full h-full object-contain pointer-events-none z-10"
              />
            ) : (
              // FALLBACK DETALLADO: Render vector-shaded de iPhone
              <>
                {/* VISTA TRASERA (FUNDA) */}
                {angle === 'back' && (
                  <div className="absolute inset-0 rounded-[44px] border-[5px] border-[#1c1b1f] overflow-hidden bg-bg-primary z-10 flex flex-col justify-between shadow-[inset_0_2px_6px_rgba(255,255,255,0.12),_inset_0_-4px_10px_rgba(0,0,0,0.6)]">
                    
                    {/* Capa de Material Texturizado (SVG con filtro cuero) */}
                    <div 
                      className="absolute inset-0 z-0 transition-colors duration-500"
                      style={{ 
                        backgroundColor: config.material === 'carbon' ? '#121212' : config.color,
                        color: config.material === 'carbon' ? '#121212' : config.color
                      }}
                    >
                      {config.material === 'leather' && (
                        <svg className="w-full h-full pointer-events-none opacity-95">
                          <rect width="100%" height="100%" fill="currentColor" filter="url(#leather-texture)" />
                        </svg>
                      )}
                      
                      {config.material === 'carbon' && (
                        <div className="w-full h-full bg-[radial-gradient(#2a2a2a_15%,_transparent_16%)] bg-[size:6px_6px] opacity-80" />
                      )}
                    </div>

                    {/* Bisel metálico de titanio/oro de cámara que asoma */}
                    <div 
                      className={`absolute shadow-md z-10 transition-all duration-500 ease-out`}
                      style={{
                        background: config.color === '#C29B38' 
                          ? 'linear-gradient(135deg, #dfba6b 0%, #a27918 100%)'
                          : config.color === '#ECEFF1'
                            ? 'linear-gradient(135deg, #eeeeee 0%, #bbbbbb 100%)'
                            : 'linear-gradient(135deg, #3a3a3a 0%, #151515 100%)',
                        // Tamaños dinámicos según el tipo de cámara
                        ...(() => {
                          const type = getCameraType();
                          if (type === 'pro') return { top: '17px', left: '17px', width: '111px', height: '111px', borderRadius: '29px' };
                          if (type === 'diagonal') return { top: '21px', left: '21px', width: '98px', height: '98px', borderRadius: '26px' };
                          return { top: '19px', left: '23px', width: '86px', height: '104px', borderRadius: '23px' };
                        })()
                      }}
                    />

                    {/* Módulo de Cámara Fotorrealista Dinámico */}
                    <div 
                      className="absolute bg-white/[0.03] backdrop-blur-[12px] border border-white/[0.08] shadow-[inset_0_3px_5px_rgba(255,255,255,0.12),_inset_0_-3px_5px_rgba(0,0,0,0.3),_0_5px_15px_rgba(0,0,0,0.5)] p-2 z-20 transition-all duration-500 ease-out"
                      style={{
                        // Posición y dimensiones dinámicas
                        ...(() => {
                          const type = getCameraType();
                          if (type === 'pro') return { top: '18px', left: '18px', width: '109px', height: '109px', borderRadius: '28px' };
                          if (type === 'diagonal') return { top: '22px', left: '22px', width: '96px', height: '96px', borderRadius: '24px' };
                          return { top: '20px', left: '24px', width: '84px', height: '102px', borderRadius: '22px' };
                        })()
                      }}
                    >
                      <div className="relative w-full h-full">
                        {/* Lente 1 (Principal): Se muestra en todos los modelos */}
                        <div 
                          className="absolute rounded-full border border-white/20 bg-gradient-to-br from-[#2c2c31] to-black shadow-lg flex items-center justify-center overflow-hidden transition-all duration-500 ease-out"
                          style={(() => {
                            const type = getCameraType();
                            if (type === 'pro') return { width: '34px', height: '34px', left: '6px', top: '6px' };
                            if (type === 'diagonal') return { width: '32px', height: '32px', left: '6px', top: '6px' };
                            return { width: '30px', height: '30px', left: '27px', top: '8px' };
                          })()}
                        >
                          <div className="w-[80%] h-[80%] rounded-full bg-radial-gradient from-[#0e111a] to-[#020305] border border-[#181c26] relative">
                            <div className="absolute top-[25%] left-[25%] w-2 h-2 rounded-full bg-gradient-to-br from-green-400/40 via-blue-500/10 to-transparent blur-[0.2px]" />
                            <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_25%,_rgba(255,255,255,0.2)_0%,_transparent_50%)]" />
                          </div>
                        </div>

                        {/* Lente 2 (Secundario/Telephoto): Se muestra en todos los modelos */}
                        <div 
                          className="absolute rounded-full border border-white/20 bg-gradient-to-br from-[#2c2c31] to-black shadow-lg flex items-center justify-center overflow-hidden transition-all duration-500 ease-out"
                          style={(() => {
                            const type = getCameraType();
                            if (type === 'pro') return { width: '34px', height: '34px', left: '6px', bottom: '6px' };
                            if (type === 'diagonal') return { width: '32px', height: '32px', right: '6px', bottom: '6px' };
                            return { width: '30px', height: '30px', left: '27px', bottom: '8px' };
                          })()}
                        >
                          <div className="w-[80%] h-[80%] rounded-full bg-radial-gradient from-[#0e111a] to-[#020305] border border-[#181c26] relative">
                            <div className="absolute top-[25%] left-[25%] w-2 h-2 rounded-full bg-gradient-to-br from-green-400/40 via-blue-500/10 to-transparent blur-[0.2px]" />
                            <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_25%,_rgba(255,255,255,0.2)_0%,_transparent_50%)]" />
                          </div>
                        </div>

                        {/* Lente 3 (Ultra gran angular): SÓLO para modelos Pro */}
                        {getCameraType() === 'pro' && (
                          <div className="absolute w-[34px] h-[34px] rounded-full border border-white/20 bg-gradient-to-br from-[#2c2c31] to-black shadow-lg flex items-center justify-center overflow-hidden right-[6px] top-[32px] transition-all duration-500 ease-out">
                            <div className="w-[80%] h-[80%] rounded-full bg-radial-gradient from-[#0e111a] to-[#020305] border border-[#181c26] relative">
                              <div className="absolute top-[25%] left-[25%] w-2 h-2 rounded-full bg-gradient-to-br from-green-400/40 via-blue-500/10 to-transparent blur-[0.2px]" />
                              <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_25%,_rgba(255,255,255,0.2)_0%,_transparent_50%)]" />
                            </div>
                          </div>
                        )}

                        {/* Flash: Cambia de posición según el modelo */}
                        <div 
                          className="absolute rounded-full border border-white/20 bg-radial-gradient from-[#fffbf2] via-[#ecdcb9] to-[#ccba8a] shadow-inner transition-all duration-500 ease-out"
                          style={(() => {
                            const type = getCameraType();
                            if (type === 'pro') return { width: '15px', height: '15px', right: '16px', top: '10px' };
                            if (type === 'diagonal') return { width: '14px', height: '14px', right: '15px', top: '12px' };
                            return { width: '12px', height: '12px', left: '8px', top: '34px' };
                          })()}
                        />

                        {/* LiDAR: SÓLO para modelos Pro */}
                        {getCameraType() === 'pro' && (
                          <div className="absolute w-[12px] h-[12px] rounded-full border border-[#2a2a2e] bg-[#111113] shadow-inner right-[18px] bottom-[16px] flex items-center justify-center transition-all duration-500 ease-out">
                            <div className="w-1.5 h-1.5 rounded-full bg-radial-gradient from-[#252528] to-black" />
                          </div>
                        )}

                        {/* Micrófono/Sensor (pequeño punto negro): SÓLO para no-pro */}
                        {getCameraType() !== 'pro' && (
                          <div 
                            className="absolute bg-[#1a1a1c] border border-white/5 rounded-full shadow-inner transition-all duration-500 ease-out"
                            style={(() => {
                              const type = getCameraType();
                              if (type === 'diagonal') return { width: '6px', height: '6px', left: '18px', bottom: '18px' };
                              return { width: '6px', height: '6px', left: '11px', bottom: '26px' };
                            })()}
                          />
                        )}
                      </div>
                    </div>


                    {/* Sutil logotipo Aether */}
                    <div className="w-full text-center text-[10px] tracking-[0.4em] font-ui font-light text-white/15 mb-6 z-10 select-none">
                      AETHER
                    </div>
                  </div>
                )}

                {/* VISTA FRONTAL (PANTALLA) */}
                {angle === 'front' && (
                  <div className="absolute inset-0 rounded-[44px] border-[5px] border-[#1c1b1f] overflow-hidden bg-[#000] z-10 p-[7px] flex items-center justify-center">
                    {/* Bumper labio de color */}
                    <div 
                      className="absolute inset-0 border-[7px] border-solid rounded-[42px] pointer-events-none z-30 shadow-[inset_0_2px_4px_rgba(0,0,0,0.8)]"
                      style={{ color: config.color }}
                    />
                    
                    {/* Pantalla Activa */}
                    <div className="w-full h-full rounded-[37px] overflow-hidden relative bg-[#0b0f19] z-15">
                      {/* Wallpaper de lujo con gradiente orbital */}
                      <div className="absolute inset-0 bg-gradient-to-b from-[#1f1b2c] via-[#151e3f] to-[#0b0f19]">
                        <div className="absolute top-[-20%] left-[-20%] w-[140%] h-[85%] bg-[radial-gradient(circle,_rgba(197,168,128,0.25)_0%,_transparent_65%)] blur-[35px]" />
                      </div>

                      {/* StatusBar */}
                      <div className="relative z-10 w-full flex justify-between items-center px-6 pt-4 text-white text-[10px] font-medium font-ui select-none">
                        <span>09:41</span>
                        <div className="flex gap-1.5 items-center">
                          <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24"><path d="M12 3c-4.97 0-9 4.03-9 9 0 2.12.74 4.07 1.97 5.61L4.35 19.4c3.9-3.9 10.2-3.9 14.1 0l1.78-1.78C21.26 16.07 22 14.12 22 12c0-4.97-4.03-9-9-9z"/></svg>
                          <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24"><rect x="2" y="5" width="16" height="14" rx="2"/><path d="M22 10v4"/></svg>
                        </div>
                      </div>

                      {/* Widgets de hora y fecha */}
                      <div className="relative z-10 text-center text-white mt-10 select-none">
                        <div className="text-[12px] font-medium tracking-wide opacity-85">Lunes, 25 de mayo</div>
                        <div className="text-[52px] font-extralight tracking-tight mt-[-4px]">09:41</div>
                      </div>

                      {/* Dynamic Island */}
                      {hasDynamicIsland() ? (
                        <div className="absolute top-3 left-1/2 -translate-x-1/2 w-[82px] h-[24px] bg-black border border-white/5 rounded-full z-40 flex items-center pl-3.5">
                          <div className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-blue-900 to-black border border-white/10" />
                        </div>
                      ) : (
                        /* Notch */
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[110px] h-[22px] bg-black rounded-b-2xl z-40 flex justify-center pt-0.5">
                          <div className="w-9 h-1 bg-[#1a1a1c] rounded-full border border-white/5" />
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* VISTA DE PERFIL (LATERAL) */}
                {angle === 'side' && (
                  <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-[32px] h-[520px] rounded-[16px] overflow-hidden bg-bg-primary z-10 flex border-[0.5px] border-white/15 shadow-[inset_2px_0_3px_rgba(255,255,255,0.1),_inset_-2px_0_3px_rgba(0,0,0,0.5)]">
                    <div 
                      className="w-full h-full relative transition-colors duration-500"
                      style={{ backgroundColor: config.material === 'carbon' ? '#151515' : config.color }}
                    >
                      {config.material === 'leather' && (
                        <svg className="w-full h-full pointer-events-none opacity-90">
                          <rect width="100%" height="100%" fill="currentColor" filter="url(#leather-texture)" />
                        </svg>
                      )}
                      
                      {/* Botones Metálicos en el perfil */}
                      <div className="absolute left-[-2px] top-[110px] w-1 flex flex-col gap-3">
                        <div className="w-[3px] h-3 bg-gradient-to-r from-gray-500 via-gray-300 to-gray-600 rounded-sm shadow-md" />
                        <div className="w-[3px] h-5 bg-gradient-to-r from-gray-500 via-gray-300 to-gray-600 rounded-sm shadow-md" />
                        <div className="w-[3px] h-5 bg-gradient-to-r from-gray-500 via-gray-300 to-gray-600 rounded-sm shadow-md" />
                      </div>

                      {/* Relieve sutil de la cámara trasera */}
                      <div className="absolute right-[-6px] top-[25px] w-2.5 h-[100px] rounded-l-md bg-gradient-to-l from-black/90 to-black/30 z-10" />
                    </div>
                  </div>
                )}
              </>
            )}

            {/* B. CAPA 2 (Tinte de color Hex): Superposición con mix-blend-mode: multiply */}
            {hasUserMask && (
              <div 
                className="absolute inset-0 pointer-events-none mix-blend-multiply transition-colors duration-500 z-12"
                style={{ backgroundColor: config.color }}
              />
            )}

            {/* C. CAPA 3 (Brillos y Reflejos Specular): Imagen superpuesta con mix-blend-mode: screen */}
            {hasUserSpecular && (
              <img 
                src={activeImages.specular} 
                alt="Specular Highlights Layer" 
                className="absolute inset-0 w-full h-full object-contain pointer-events-none mix-blend-screen z-15"
              />
            )}

            {/* D. CAPA 4 (Texto Interactivo / Grabado en Caliente) */}
            {/* El monograma solo se puede editar en la vista TRASERA */}
            {angle === 'back' && (
              <CanvasLayer 
                productType="iphone"
                config={config}
                onChangeConfig={onChangeConfig}
                showGuides={showGuides}
              />
            )}
          </div>
        )}

        {/* ========================================== */}
        {/* WALLET STAGE                               */}
        {/* ========================================== */}
        {productType === 'wallet' && (
          <div 
            className="relative transition-all duration-500 ease-out select-none"
            style={{
              width: '420px',
              height: '270px',
            }}
          >
            {/* Sombra de la billetera */}
            <div className="absolute inset-[15px_10px_2px_10px] rounded-2xl bg-black/90 blur-[18px] -z-10 pointer-events-none" />

            {/* A. CAPA FOTORREALISTA O RENDERS VECTORIAL-SHADED */}
            {hasUserShadow ? (
              <img 
                src={activeImages.shadow} 
                alt="Shadow Layer" 
                className="absolute inset-0 w-full h-full object-contain pointer-events-none z-10"
              />
            ) : (
              // FALLBACK DETALLADO: Render vector-shaded de Billetera
              <>
                {/* VISTA EXTERIOR DE BILLETERA */}
                {angle === 'exterior' && (
                  <div className="absolute inset-0 rounded-[18px] border border-white/5 overflow-hidden bg-[#5c4033] z-10 flex flex-col justify-between shadow-[inset_0_3px_6px_rgba(255,255,255,0.12),_inset_0_-6px_12px_rgba(0,0,0,0.5)] transition-colors duration-500"
                    style={{ 
                      backgroundColor: config.material === 'carbon' ? '#121212' : config.color,
                      color: config.material === 'carbon' ? '#121212' : config.color
                    }}
                  >
                    {/* Capa de Material Texturizado (SVG con filtro cuero) */}
                    {config.material === 'leather' && (
                      <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-95">
                        <rect width="100%" height="100%" fill="currentColor" filter="url(#leather-texture)" />
                      </svg>
                    )}
                    {config.material === 'carbon' && (
                      <div className="absolute inset-0 w-full h-full bg-[radial-gradient(#2a2a2a_15%,_transparent_16%)] bg-[size:6px_6px] opacity-80" />
                    )}

                    {/* Costura Periférica Clásica */}
                    <div className="absolute inset-0 pointer-events-none z-10">
                      <svg className="w-full h-full">
                        <rect 
                          x="8" y="8" 
                          width="calc(100% - 16px)" 
                          height="calc(100% - 16px)" 
                          rx="12" 
                          fill="none" 
                          stroke={config.stitchingColor} 
                          strokeWidth="1.5" 
                          strokeDasharray="6,4"
                          className="transition-colors duration-300"
                        />
                        {/* Costura del pliegue (sólo para modelos plegables) */}
                        {config.model !== 'wallet-cardholder' && (
                          <line 
                            x1="50%" y1="8" 
                            x2="50%" y2="calc(100% - 8px)" 
                            stroke={config.stitchingColor} 
                            strokeWidth="1.5" 
                            strokeDasharray="6,4"
                            className="transition-colors duration-300"
                          />
                        )}
                      </svg>
                    </div>

                    {/* Pliegue sombreado central (Modelos plegables) */}
                    {config.model !== 'wallet-cardholder' && (
                      <div className="absolute inset-y-0 left-[calc(50%-15px)] w-[30px] bg-gradient-to-r from-transparent via-black/25 to-transparent z-12 pointer-events-none" />
                    )}

                    {/* Pinza de metal para dinero (sólo modelo Clip) */}
                    {config.model === 'wallet-clip' && (
                      <div 
                        className="absolute left-[calc(50%-12px)] top-[15px] w-6 h-[calc(100%-30px)] rounded-sm shadow-lg z-18 transition-all duration-300"
                        style={{ background: getMetalGradient() }}
                      />
                    )}

                    {/* Plaqueta Metálica del Logotipo AETHER */}
                    <div className="absolute right-[28px] bottom-[22px] w-12 h-[18px] rounded-[3px] shadow-[0_2px_4px_rgba(0,0,0,0.5),_inset_0_1px_1px_rgba(255,255,255,0.2)] border border-white/5 z-15 flex items-center justify-center transition-all duration-300"
                      style={{ background: getMetalGradient() }}
                    >
                      <span className={`text-[8px] font-bold tracking-tighter select-none ${
                        config.hardwareFinish === 'gold' ? 'text-[#362700]' : config.hardwareFinish === 'silver' ? 'text-black' : 'text-[#a2a8b3]'
                      }`}>
                        Æ
                      </span>
                    </div>
                  </div>
                )}

                {/* VISTA INTERIOR DE BILLETERA (COMPARTIMENTOS) */}
                {angle === 'interior' && (
                  <div className="absolute inset-0 rounded-[18px] border border-white/5 overflow-hidden bg-[#5c4033] z-10 flex flex-col justify-between shadow-[inset_0_3px_6px_rgba(255,255,255,0.12),_inset_0_-6px_12px_rgba(0,0,0,0.5)] transition-colors duration-500"
                    style={{ 
                      backgroundColor: config.color,
                      color: config.color
                    }}
                  >
                    {/* Capa de Cuero Interior */}
                    <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-95">
                      <rect width="100%" height="100%" fill="currentColor" filter="url(#leather-texture)" />
                    </svg>

                    {/* Pliegue sombreado central interior */}
                    <div className="absolute inset-y-0 left-[calc(50%-15px)] w-[30px] bg-gradient-to-r from-transparent via-black/35 to-transparent z-12 pointer-events-none animate-pulse-slow" />

                    {/* Distribución de Compartimentos */}
                    <div className="absolute inset-4 z-12 flex justify-between pointer-events-none select-none">
                      {/* Lado Izquierdo: Tarjeteros Horizontales */}
                      <div className="w-[45%] h-full flex flex-col justify-end gap-3 pb-2">
                        {/* Tarjeta de Lujo Dummy 1 */}
                        <div className="h-12 w-full rounded border border-white/10 bg-gradient-to-br from-[#2c2c31] to-black shadow-lg relative p-2 flex flex-col justify-between overflow-hidden">
                          <div className="absolute top-[20%] right-[10%] w-[35%] h-[15%] rounded bg-gradient-to-r from-[#dfba6b] to-[#a27918]" />
                          <div className="w-3.5 h-2.5 rounded bg-amber-400/80 shadow-sm" />
                          <span className="text-[6px] tracking-[0.2em] font-ui text-white/50 font-bold">A E T H E R</span>
                        </div>
                        {/* Tarjeta de Lujo Dummy 2 */}
                        <div className="h-12 w-full rounded border border-white/10 bg-gradient-to-br from-[#2d4263] to-bg-primary shadow-lg relative p-2 flex flex-col justify-between overflow-hidden">
                          <div className="w-3.5 h-2.5 rounded bg-gray-300 shadow-sm" />
                          <span className="text-[6px] tracking-[0.1em] font-ui text-white/50 font-bold">GOLDEN PLATINUM</span>
                        </div>
                      </div>

                      {/* Lado Derecho: Monedero con Solapa de Cuero y Botón Snap Metálico */}
                      <div className="w-[45%] h-full flex items-center justify-center">
                        <div className="w-[90%] h-[75%] rounded-md bg-black/20 border border-black/10 relative shadow-[inset_1px_1px_3px_rgba(0,0,0,0.5)] p-2">
                          <div className="absolute top-0 left-0 right-0 h-1/2 bg-black/15 border-b border-black/10 rounded-t-md flex items-end justify-center pb-2">
                            {/* Botón de Snap de Metal en el Bolsillo */}
                            <div className="w-3.5 h-3.5 rounded-full border border-black/30 shadow-inner flex items-center justify-center transition-all duration-300"
                              style={{ background: getMetalGradient() }}
                            >
                              <div className="w-1 h-1 rounded-full bg-black/25" />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Costuras Interiores */}
                    <div className="absolute inset-0 pointer-events-none z-15">
                      <svg className="w-full h-full">
                        <rect x="8" y="8" width="calc(100% - 16px)" height="calc(100% - 16px)" rx="10" fill="none" stroke={config.stitchingColor} strokeWidth="1.5" strokeDasharray="6,4" />
                        {/* Costuras de los compartimentos izquierdos */}
                        <line x1="12" y1="105" x2="45%" y2="105" stroke={config.stitchingColor} strokeWidth="1.2" strokeDasharray="5,3" />
                        <line x1="12" y1="170" x2="45%" y2="170" stroke={config.stitchingColor} strokeWidth="1.2" strokeDasharray="5,3" />
                      </svg>
                    </div>
                  </div>
                )}
              </>
            )}

            {/* B. CAPA 2 (Tinte de color Hex) */}
            {hasUserMask && (
              <div 
                className="absolute inset-0 pointer-events-none mix-blend-multiply transition-colors duration-500 z-12"
                style={{ backgroundColor: config.color }}
              />
            )}

            {/* C. CAPA 3 (Brillos Specular) */}
            {hasUserSpecular && (
              <img 
                src={activeImages.specular} 
                alt="Specular Highlights Layer" 
                className="absolute inset-0 w-full h-full object-contain pointer-events-none mix-blend-screen z-15"
              />
            )}

            {/* D. CAPA 4 (Texto Interactivo) */}
            {/* Grabado habilitado sólo en la vista EXTERIOR */}
            {angle === 'exterior' && (
              <CanvasLayer 
                productType="wallet"
                config={config}
                onChangeConfig={onChangeConfig}
                showGuides={showGuides}
              />
            )}
          </div>
        )}

      </div>

      {/* MULTI-VIEW ANGLE THUMBNAILS (SELECTOR DE ÁNGULO ESTILO APPLE) */}
      <div className="w-full flex items-center justify-center gap-4 mt-6 z-30 select-none">
        
        {productType === 'iphone' ? (
          <>
            <button
              onClick={() => handleAngleBtnClick('back')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-medium border border-white/5 transition-all duration-300 ${
                angle === 'back' 
                  ? 'bg-accent-gold/15 text-accent-gold border-accent-gold/20 shadow-glow' 
                  : 'bg-bg-secondary text-gray-400 hover:text-white hover:bg-bg-secondary/80'
              }`}
            >
              <Eye className="w-3.5 h-3.5" />
              Funda (Atrás)
            </button>
            <button
              onClick={() => handleAngleBtnClick('front')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-medium border border-white/5 transition-all duration-300 ${
                angle === 'front' 
                  ? 'bg-accent-gold/15 text-accent-gold border-accent-gold/20 shadow-glow' 
                  : 'bg-bg-secondary text-gray-400 hover:text-white hover:bg-bg-secondary/80'
              }`}
            >
              <Smartphone className="w-3.5 h-3.5" />
              Pantalla (Frente)
            </button>
            <button
              onClick={() => handleAngleBtnClick('side')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-medium border border-white/5 transition-all duration-300 ${
                angle === 'side' 
                  ? 'bg-accent-gold/15 text-accent-gold border-accent-gold/20 shadow-glow' 
                  : 'bg-bg-secondary text-gray-400 hover:text-white hover:bg-bg-secondary/80'
              }`}
            >
              <Eye className="w-3.5 h-3.5 transform rotate-90" />
              Perfil (Lado)
            </button>
          </>
        ) : (
          <>
            <button
              onClick={() => handleAngleBtnClick('exterior')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-medium border border-white/5 transition-all duration-300 ${
                angle === 'exterior' 
                  ? 'bg-accent-gold/15 text-accent-gold border-accent-gold/20 shadow-glow' 
                  : 'bg-bg-secondary text-gray-400 hover:text-white hover:bg-bg-secondary/80'
              }`}
            >
              <Eye className="w-3.5 h-3.5" />
              Exterior (Frente)
            </button>
            <button
              onClick={() => handleAngleBtnClick('interior')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-medium border border-white/5 transition-all duration-300 ${
                angle === 'interior' 
                  ? 'bg-accent-gold/15 text-accent-gold border-accent-gold/20 shadow-glow' 
                  : 'bg-bg-secondary text-gray-400 hover:text-white hover:bg-bg-secondary/80'
              }`}
            >
              <CreditCard className="w-3.5 h-3.5" />
              Interior (Compartimentos)
            </button>
          </>
        )}

      </div>
    </div>
  );
}
