import React from 'react';
import { 
  IPHONE_MODELS, 
  WALLET_MODELS, 
  MATERIALS, 
  COLOR_SWATCHES, 
  ENGRAVING_EFFECTS, 
  PREMIUM_FONTS, 
  STITCHING_COLORS, 
  HARDWARE_FINISHES,
  BASE_PRICES
} from '../constants/products';
import { playMechanicalClick, playStampThud } from '../services/SoundEngine';
import { Smartphone, Palette, FileText, ShoppingBag, Download, ArrowRight } from 'lucide-react';

export default function CustomPanel({
  activeTab,
  onChangeTab,
  productType,
  config,
  onChangeConfig,
  totalPrice,
  onDownload,
  onSubmitOrder
}) {
  const handleTabClick = (tabId) => {
    playMechanicalClick();
    onChangeTab(tabId);
  };

  const handleConfigChange = (key, value) => {
    // Si cambia de color o de valor numérico brusco, sonar un clic o thud suave
    if (typeof value === 'string' && value.startsWith('#')) {
      playMechanicalClick();
    }
    onChangeConfig({ [key]: value });
  };

  const handleMaterialClick = (materialId) => {
    playStampThud();
    onChangeConfig({ material: materialId });
  };

  const handleEffectClick = (effectId) => {
    playStampThud();
    onChangeConfig({ textEffect: effectId });
  };

  // Precios
  const basePrice = productType === 'iphone' ? BASE_PRICES.iphone : BASE_PRICES.wallet;
  const engravingPrice = config.text && config.text.trim().length > 0 ? BASE_PRICES.engraving : 0;

  return (
    <div className="bg-[#0f1116]/60 border border-white/5 rounded-[28px] flex flex-col justify-between p-5 shadow-premium overflow-hidden backdrop-blur-xl relative">
      
      {/* Luz ambiental sutil decorativa en el panel */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-accent-gold/5 rounded-full blur-[35px] pointer-events-none" />

      {/* TABS SELECTORS */}
      <nav className="flex bg-black/40 border border-white/5 p-1 rounded-2xl gap-1 mb-5 select-none relative z-10">
        <button
          onClick={() => handleTabClick('model')}
          className={`flex-1 flex flex-col items-center py-2.5 rounded-xl text-[10px] font-medium uppercase tracking-wider transition-all duration-300 ${
            activeTab === 'model' 
              ? 'bg-accent-gold/15 text-accent-gold shadow-sm' 
              : 'text-gray-400 hover:text-white'
          }`}
        >
          <Smartphone className="w-4 h-4 mb-1.5" />
          Modelo
        </button>
        <button
          onClick={() => handleTabClick('style')}
          className={`flex-1 flex flex-col items-center py-2.5 rounded-xl text-[10px] font-medium uppercase tracking-wider transition-all duration-300 ${
            activeTab === 'style' 
              ? 'bg-accent-gold/15 text-accent-gold shadow-sm' 
              : 'text-gray-400 hover:text-white'
          }`}
        >
          <Palette className="w-4 h-4 mb-1.5" />
          Estilo
        </button>
        <button
          onClick={() => handleTabClick('text')}
          className={`flex-1 flex flex-col items-center py-2.5 rounded-xl text-[10px] font-medium uppercase tracking-wider transition-all duration-300 ${
            activeTab === 'text' 
              ? 'bg-accent-gold/15 text-accent-gold shadow-sm' 
              : 'text-gray-400 hover:text-white'
          }`}
        >
          <FileText className="w-4 h-4 mb-1.5" />
          Texto
        </button>
        <button
          onClick={() => handleTabClick('summary')}
          className={`flex-1 flex flex-col items-center py-2.5 rounded-xl text-[10px] font-medium uppercase tracking-wider transition-all duration-300 ${
            activeTab === 'summary' 
              ? 'bg-accent-gold/15 text-accent-gold shadow-sm' 
              : 'text-gray-400 hover:text-white'
          }`}
        >
          <ShoppingBag className="w-4 h-4 mb-1.5" />
          Resumen
        </button>
      </nav>

      {/* TAB CONTENT PANELS */}
      <div className="flex-1 overflow-y-auto pr-1 scrollbar-thin max-h-[380px] min-h-[300px]">
        
        {/* ============================================================== */}
        {/* TAB 1: MODELO DE DISPOSITIVO                                  */}
        {/* ============================================================== */}
        {activeTab === 'model' && (
          <div className="space-y-5 animate-fade-in">
            <div className="space-y-2">
              <h3 className="text-sm font-medium tracking-wide text-white">Selecciona tu Modelo</h3>
              <p className="text-xs text-gray-400">
                La vista previa adaptará las dimensiones exactas y los biseles de protección fotorrealistas.
              </p>
            </div>

            {productType === 'iphone' ? (
              <div className="space-y-3">
                <label className="text-[11px] font-medium uppercase tracking-widest text-accent-gold/80">Modelo de iPhone</label>
                <div className="relative">
                  <select
                    value={config.model}
                    onChange={(e) => handleConfigChange('model', e.target.value)}
                    className="w-full bg-[#07080a] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-accent-gold transition-colors appearance-none"
                  >
                    {IPHONE_MODELS.map(model => (
                      <option key={model.id} value={model.id} className="bg-bg-secondary text-white">
                        {model.name} ({model.size})
                      </option>
                    ))}
                  </select>
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400 text-xs">▼</div>
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                <label className="text-[11px] font-medium uppercase tracking-widest text-accent-gold/80">Modelo de Billetera</label>
                <div className="relative">
                  <select
                    value={config.model}
                    onChange={(e) => handleConfigChange('model', e.target.value)}
                    className="w-full bg-[#07080a] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-accent-gold transition-colors appearance-none"
                  >
                    {WALLET_MODELS.map(model => (
                      <option key={model.id} value={model.id} className="bg-bg-secondary text-white">
                        {model.name}
                      </option>
                    ))}
                  </select>
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400 text-xs">▼</div>
                </div>
              </div>
            )}

            <div className="bg-white/[0.02] border border-white/5 rounded-2xl p-4 flex gap-3.5 items-start">
              <span className="text-xl">🏆</span>
              <div>
                <h4 className="text-xs font-semibold text-white tracking-wide">Artesanía de Lujo Certificada</h4>
                <p className="text-[11px] text-gray-400 mt-1 leading-relaxed">
                  Cada pieza es confeccionada individualmente mediante corte láser digital de alta precisión en nuestro atelier de Aether Studio.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* ============================================================== */}
        {/* TAB 2: ESTILO (MATERIALES, COLORES & EXTRAS)                  */}
        {/* ============================================================== */}
        {activeTab === 'style' && (
          <div className="space-y-5 animate-fade-in">
            {/* MATERIAL */}
            <div className="space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-widest text-accent-gold/80">Material & Acabado</h3>
              <div className="grid grid-cols-3 gap-2">
                {MATERIALS.map(material => {
                  // Las billeteras solo admiten cuero o carbono (no silicona)
                  const isDisabled = productType === 'wallet' && material.id === 'silicone';
                  return (
                    <button
                      key={material.id}
                      disabled={isDisabled}
                      onClick={() => handleMaterialClick(material.id)}
                      className={`flex flex-col items-center p-2.5 rounded-xl border transition-all duration-300 ${
                        config.material === material.id
                          ? 'border-accent-gold bg-accent-gold/5'
                          : 'border-white/5 bg-black/20 hover:border-white/10'
                      } ${isDisabled ? 'opacity-30 cursor-not-allowed' : ''}`}
                    >
                      <span className={`w-8 h-8 rounded-full mb-2 ${material.previewClass}`} />
                      <span className="text-[10px] font-medium text-white truncate max-w-full text-center">
                        {material.name}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* COLOR PALETTE */}
            <div className="space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-widest text-accent-gold/80">Paleta de Colores</h3>
              <div className="grid grid-cols-8 gap-2">
                {COLOR_SWATCHES.map(color => (
                  <button
                    key={color.hex}
                    onClick={() => handleConfigChange('color', color.hex)}
                    title={color.name}
                    className={`w-7 h-7 rounded-full transition-transform duration-200 border border-white/10 relative ${
                      config.color.toLowerCase() === color.hex.toLowerCase()
                        ? 'scale-110 ring-2 ring-accent-gold'
                        : 'hover:scale-105'
                    }`}
                    style={{ backgroundColor: color.hex }}
                  >
                    {config.color.toLowerCase() === color.hex.toLowerCase() && (
                      <span className="absolute inset-0.5 rounded-full border border-white/40 pointer-events-none" />
                    )}
                  </button>
                ))}
              </div>

              {/* Selector de color libre */}
              <div className="flex items-center gap-3 bg-black/20 border border-white/5 rounded-xl p-3 mt-3">
                <label htmlFor="color-picker-free" className="text-xs text-gray-400">Color Personalizado:</label>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    id="color-picker-free"
                    value={config.color}
                    onChange={(e) => handleConfigChange('color', e.target.value)}
                    className="w-8 h-7 bg-transparent cursor-pointer rounded overflow-hidden"
                  />
                  <span className="font-mono text-xs font-medium text-white uppercase">{config.color}</span>
                </div>
              </div>
            </div>

            {/* EXTRAS EXCLUSIVOS DE BILLETERA */}
            {productType === 'wallet' && (
              <div className="space-y-4 pt-3 border-t border-white/5">
                <h3 className="text-xs font-semibold uppercase tracking-widest text-accent-gold/80">Herrajes & Costuras</h3>
                
                {/* Costuras */}
                <div className="space-y-2">
                  <label className="text-[11px] text-gray-400">Hilo de Costura (Contraste)</label>
                  <div className="relative">
                    <select
                      value={config.stitchingColor}
                      onChange={(e) => handleConfigChange('stitchingColor', e.target.value)}
                      className="w-full bg-[#07080a] border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-accent-gold appearance-none"
                    >
                      {STITCHING_COLORS.map(stitch => (
                        <option key={stitch.hex} value={stitch.hex}>
                          {stitch.name}
                        </option>
                      ))}
                    </select>
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400 text-xs">▼</div>
                  </div>
                </div>

                {/* Herrajes */}
                <div className="space-y-2">
                  <label className="text-[11px] text-gray-400">Detalles de Metal (Placa / Clip / Snap)</label>
                  <div className="relative">
                    <select
                      value={config.hardwareFinish}
                      onChange={(e) => handleConfigChange('hardwareFinish', e.target.value)}
                      className="w-full bg-[#07080a] border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-accent-gold appearance-none"
                    >
                      {HARDWARE_FINISHES.map(hw => (
                        <option key={hw.id} value={hw.id}>
                          {hw.name}
                        </option>
                      ))}
                    </select>
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400 text-xs">▼</div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ============================================================== */}
        {/* TAB 3: TEXTO DE MONOGRAMA & GRABADO                            */}
        {/* ============================================================== */}
        {activeTab === 'text' && (
          <div className="space-y-5 animate-fade-in">
            {/* Input Monograma */}
            <div className="space-y-2">
              <h3 className="text-xs font-semibold uppercase tracking-widest text-accent-gold/80">Texto del Monograma</h3>
              <p className="text-[10px] text-gray-400 leading-normal">
                Escribe hasta 20 caracteres. Podrás arrastrar y acomodar el monograma directamente en el mockup.
              </p>
              <div className="relative">
                <input
                  type="text"
                  maxLength={20}
                  value={config.text}
                  onChange={(e) => handleConfigChange('text', e.target.value)}
                  placeholder="Escribe aquí..."
                  className="w-full bg-[#07080a] border border-white/10 focus:border-accent-gold rounded-xl px-4 py-3 text-sm text-white focus:outline-none tracking-wide transition-colors"
                />
                <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[10px] font-mono text-gray-500">
                  {config.text.length}/20
                </span>
              </div>
            </div>

            {/* Efectos de Grabado por calor */}
            <div className="space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-widest text-accent-gold/80">Acabado de Estampado</h3>
              <div className="grid grid-cols-2 gap-2">
                {ENGRAVING_EFFECTS.map(effect => (
                  <button
                    key={effect.id}
                    onClick={() => handleEffectClick(effect.id)}
                    className={`flex items-center gap-2.5 p-2 rounded-xl border text-left transition-all duration-300 ${
                      config.textEffect === effect.id
                        ? 'border-accent-gold bg-accent-gold/5'
                        : 'border-white/5 bg-black/20 hover:border-white/10'
                    }`}
                  >
                    <span className={`w-4 h-4 rounded-full flex-shrink-0 ${effect.bgClass}`} />
                    <span className="text-[10.5px] font-medium text-white truncate">
                      {effect.name}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Fuentes */}
            <div className="space-y-2">
              <h3 className="text-xs font-semibold uppercase tracking-widest text-accent-gold/80">Familia Tipográfica</h3>
              <div className="relative">
                <select
                  value={config.font}
                  onChange={(e) => handleConfigChange('font', e.target.value)}
                  className="w-full bg-[#07080a] border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-accent-gold appearance-none"
                >
                  {PREMIUM_FONTS.map(font => (
                    <option key={font.id} value={font.id}>
                      {font.name}
                    </option>
                  ))}
                </select>
                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400 text-xs">▼</div>
              </div>
            </div>

            {/* Ajustes de precisión (sliders) */}
            <div className="space-y-4 pt-3 border-t border-white/5">
              <h3 className="text-xs font-semibold uppercase tracking-widest text-accent-gold/80">Ajuste de Precisión</h3>
              
              {/* Slider Size */}
              <div className="space-y-1">
                <div className="flex justify-between text-[11px]">
                  <span className="text-gray-400">Tamaño de Fuente</span>
                  <span className="font-mono text-accent-gold">{config.fontSize}px</span>
                </div>
                <input
                  type="range"
                  min={10}
                  max={44}
                  value={config.fontSize}
                  onChange={(e) => handleConfigChange('fontSize', parseInt(e.target.value))}
                  className="w-full accent-accent-gold bg-white/10 h-1 rounded-lg appearance-none cursor-pointer"
                />
              </div>

              {/* Slider Rotation */}
              <div className="space-y-1">
                <div className="flex justify-between text-[11px]">
                  <span className="text-gray-400">Rotación Monograma</span>
                  <span className="font-mono text-accent-gold">{config.rotation}°</span>
                </div>
                <input
                  type="range"
                  min={-180}
                  max={180}
                  value={config.rotation}
                  onChange={(e) => handleConfigChange('rotation', parseInt(e.target.value))}
                  className="w-full accent-accent-gold bg-white/10 h-1 rounded-lg appearance-none cursor-pointer"
                />
              </div>

              {/* Slider Coordenadas X/Y */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <div className="flex justify-between text-[10px]">
                    <span className="text-gray-400">Horizontal (X)</span>
                    <span className="font-mono text-accent-gold">{config.posX}%</span>
                  </div>
                  <input
                    type="range"
                    min={5}
                    max={95}
                    value={config.posX}
                    onChange={(e) => handleConfigChange('posX', parseInt(e.target.value))}
                    className="w-full accent-accent-gold bg-white/10 h-1 rounded-lg appearance-none cursor-pointer"
                  />
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between text-[10px]">
                    <span className="text-gray-400">Vertical (Y)</span>
                    <span className="font-mono text-accent-gold">{config.posY}%</span>
                  </div>
                  <input
                    type="range"
                    min={5}
                    max={95}
                    value={config.posY}
                    onChange={(e) => handleConfigChange('posY', parseInt(e.target.value))}
                    className="w-full accent-accent-gold bg-white/10 h-1 rounded-lg appearance-none cursor-pointer"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ============================================================== */}
        {/* TAB 4: RESUMEN DE COMPRA & DESCARGAR                           */}
        {/* ============================================================== */}
        {activeTab === 'summary' && (
          <div className="space-y-5 animate-fade-in select-none">
            <div className="space-y-2">
              <h3 className="text-sm font-medium tracking-wide text-white">Detalle de tu Personalización</h3>
              <p className="text-xs text-gray-400">
                Revisa los componentes de tu pieza exclusiva antes de confirmar.
              </p>
            </div>

            {/* Factura / Checkout Premium */}
            <div className="bg-black/30 border border-white/5 rounded-2xl p-4 space-y-3.5">
              <div className="flex justify-between items-start text-xs border-b border-white/5 pb-2">
                <div>
                  <strong className="text-white block font-medium">
                    {productType === 'iphone' ? 'Funda iPhone Personalizada' : 'Billetera Masculina de Cuero'}
                  </strong>
                  <span className="text-[10px] text-gray-400 block mt-0.5">
                    {config.material === 'leather' ? 'Cuero Genuino Saffiano' : config.material === 'silicone' ? 'Silicona Líquida Soft' : 'Fibra de Carbono Tactical'}
                  </span>
                </div>
                <span className="font-mono font-medium text-white">${basePrice.toFixed(2)}</span>
              </div>

              {config.text && config.text.trim().length > 0 && (
                <div className="flex justify-between items-start text-xs border-b border-white/5 pb-2">
                  <div>
                    <strong className="text-white block font-medium">Grabado Artesanal por Calor</strong>
                    <span className="text-[10px] text-gray-400 block mt-0.5 truncate max-w-[200px]">
                      Texto: "{config.text}" ({config.textEffect.replace('foil-', 'Foil ')})
                    </span>
                  </div>
                  <span className="font-mono font-medium text-white">${engravingPrice.toFixed(2)}</span>
                </div>
              )}

              {productType === 'wallet' && (
                <div className="flex justify-between items-start text-xs border-b border-white/5 pb-2">
                  <div>
                    <strong className="text-white block font-medium">Acabados Seleccionados</strong>
                    <span className="text-[10px] text-gray-400 block mt-0.5">
                      Costura: {config.stitchingColor === '#d48c3f' ? 'Clásica Saddler' : 'Marfil'} • Herrajes: {config.hardwareFinish}
                    </span>
                  </div>
                  <span className="font-mono font-medium text-emerald-400">Incluido</span>
                </div>
              )}

              <div className="flex justify-between items-baseline pt-1">
                <span className="text-xs font-semibold text-white tracking-wider">TOTAL ESTIMADO</span>
                <span className="text-lg font-bold text-accent-gold tracking-tight">${totalPrice.toFixed(2)}</span>
              </div>
            </div>

            <p className="text-[10px] text-gray-500 leading-relaxed text-center px-4">
              📦 Envío express prioritario internacional en 48h disponible. Cada pieza se prepara individualmente de manera artesanal.
            </p>
          </div>
        )}

      </div>

      {/* FOOTER ACTIONS (DOWNLOAD & SUBMIT) */}
      <div className="mt-5 space-y-2 select-none relative z-10 border-t border-white/5 pt-4">
        {activeTab === 'summary' ? (
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={onDownload}
              className="flex items-center justify-center gap-2 px-3 py-3 bg-white/5 hover:bg-white/10 text-white rounded-xl text-xs font-medium border border-white/5 transition-all duration-200 active:scale-95"
            >
              <Download className="w-4 h-4" />
              Guardar Imagen
            </button>
            <button
              onClick={onSubmitOrder}
              className="flex items-center justify-center gap-1.5 px-3 py-3 bg-accent-gold text-bg-primary hover:bg-accent-gold-hover rounded-xl text-xs font-semibold shadow-lg transition-all duration-200 active:scale-95 animate-pulse-slow"
            >
              Confirmar
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <button
            onClick={() => handleTabClick('summary')}
            className="w-full flex items-center justify-center gap-1.5 py-3 bg-white/5 hover:bg-white/10 text-white rounded-xl text-xs font-medium border border-white/5 transition-all duration-200"
          >
            Siguiente Paso
            <ArrowRight className="w-4.5 h-4.5" />
          </button>
        )}
      </div>

    </div>
  );
}
