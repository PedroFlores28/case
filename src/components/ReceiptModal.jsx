import React from 'react';
import { X, Check } from 'lucide-react';
import { playMechanicalClick } from '../services/SoundEngine';

export default function ReceiptModal({
  isOpen,
  onClose,
  productType,
  config,
  totalPrice,
  iphoneModels,
  walletModels
}) {
  if (!isOpen) return null;

  const handleClose = () => {
    playMechanicalClick();
    onClose();
  };

  // Obtener nombre amigable del modelo
  const getModelName = () => {
    if (productType === 'iphone') {
      const model = iphoneModels.find(m => m.id === config.model);
      return model ? model.name : config.model;
    } else {
      const model = walletModels.find(m => m.id === config.model);
      return model ? model.name : config.model;
    }
  };

  // Obtener nombre del material
  const getMaterialName = () => {
    switch (config.material) {
      case 'leather': return 'Cuero Genuino';
      case 'silicone': return 'Silicona Mate';
      case 'carbon': return 'Fibra de Carbono';
      default: return config.material;
    }
  };

  // Obtener nombre del acabado de grabado
  const getEffectName = () => {
    switch (config.textEffect) {
      case 'foil-gold': return 'Foil de Oro 24k';
      case 'foil-silver': return 'Foil de Plata';
      case 'embossed': return 'Grabado Seco (Bajo Relieve)';
      case 'plain': return 'Estampado Mate';
      default: return config.textEffect;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Fondo desenfocado oscuro */}
      <div 
        className="absolute inset-0 bg-black/85 backdrop-blur-md transition-opacity duration-300"
        onClick={handleClose}
      />
      
      {/* Tarjeta Modal Glassmorphism */}
      <div className="relative w-full max-w-md bg-[#0f1116]/80 border border-white/10 rounded-3xl p-6 shadow-premium overflow-hidden z-10 animate-scale-up">
        
        {/* Iluminación radial decorativa */}
        <div className="absolute -top-12 -left-12 w-48 h-48 bg-accent-gold/10 rounded-full blur-[40px] pointer-events-none" />

        {/* Botón de Cierre */}
        <button 
          onClick={handleClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-white bg-white/5 p-1.5 rounded-full border border-white/5 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Encabezado */}
        <div className="flex flex-col items-center text-center mt-3 mb-6 select-none">
          <div className="w-12 h-12 rounded-full bg-accent-gold/20 border border-accent-gold/30 text-accent-gold flex items-center justify-center mb-3">
            <Check className="w-6 h-6" />
          </div>
          <h2 className="text-xl font-medium tracking-wide text-white">¡Diseño Guardado con Éxito!</h2>
          <p className="text-xs text-gray-400 mt-1 uppercase tracking-widest">Aether Studio Certificado</p>
        </div>

        {/* Breakdown de Configuración */}
        <div className="bg-black/40 border border-white/5 rounded-2xl p-4 mb-6">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-accent-gold/80 mb-3 select-none">
            Resumen de Configuración
          </h3>

          <ul className="space-y-3.5 text-sm">
            <li className="flex justify-between items-baseline border-b border-white/5 pb-2">
              <span className="text-gray-400">Artículo</span>
              <span className="font-medium text-white">{productType === 'iphone' ? 'Funda iPhone' : 'Billetera Masculina'}</span>
            </li>
            <li className="flex justify-between items-baseline border-b border-white/5 pb-2">
              <span className="text-gray-400">Modelo</span>
              <span className="font-medium text-white truncate max-w-[200px]">{getModelName()}</span>
            </li>
            <li className="flex justify-between items-baseline border-b border-white/5 pb-2">
              <span className="text-gray-400">Material</span>
              <span className="font-medium text-white">{getMaterialName()}</span>
            </li>
            <li className="flex justify-between items-center border-b border-white/5 pb-2">
              <span className="text-gray-400">Color Base</span>
              <div className="flex items-center gap-1.5">
                <span 
                  className="w-3.5 h-3.5 rounded-full border border-white/20"
                  style={{ backgroundColor: config.color }}
                />
                <span className="font-mono text-xs text-white">{config.color.toUpperCase()}</span>
              </div>
            </li>

            {/* Extras de Billeteras */}
            {productType === 'wallet' && (
              <>
                <li className="flex justify-between items-baseline border-b border-white/5 pb-2">
                  <span className="text-gray-400">Costura</span>
                  <span className="font-medium text-white">
                    {config.stitchingColor === '#d48c3f' ? 'Marrón Saddler' :
                     config.stitchingColor === '#ffffff' ? 'Blanco Marfil' :
                     config.stitchingColor === '#ff5500' ? 'Naranja Deportivo' :
                     config.stitchingColor === '#1e88e5' ? 'Azul Royal' : 'Hilo Negro'}
                  </span>
                </li>
                <li className="flex justify-between items-baseline border-b border-white/5 pb-2">
                  <span className="text-gray-400">Herrajes</span>
                  <span className="font-medium text-white">
                    {config.hardwareFinish === 'gold' ? 'Oro Pulido 24k' :
                     config.hardwareFinish === 'silver' ? 'Plata Esterlina' : 'Titanio Gunmetal'}
                  </span>
                </li>
              </>
            )}

            {/* Configuración de Grabado */}
            <li className="flex justify-between items-baseline pb-1">
              <span className="text-gray-400">Monograma</span>
              <span className="font-medium text-white">
                {config.text && config.text.trim().length > 0 ? `"${config.text}"` : 'Ninguno'}
              </span>
            </li>
            {config.text && config.text.trim().length > 0 && (
              <li className="flex justify-between items-baseline pb-1">
                <span className="text-gray-400 ml-3">• Acabado</span>
                <span className="text-xs font-medium text-white/90">{getEffectName()}</span>
              </li>
            )}
          </ul>
        </div>

        {/* Total Facturado */}
        <div className="flex justify-between items-center px-2 mb-6">
          <span className="text-sm font-medium tracking-wide text-gray-300">TOTAL ESTIMADO</span>
          <span className="text-2xl font-semibold tracking-tight text-accent-gold">${totalPrice.toFixed(2)}</span>
        </div>

        {/* Botón de Acción */}
        <button 
          onClick={handleClose}
          className="w-full py-3.5 bg-accent-gold text-bg-primary hover:bg-accent-gold-hover rounded-2xl font-medium tracking-wide shadow-lg border border-accent-gold/20 active:scale-95 transition-all duration-150"
        >
          Confirmar y Cerrar
        </button>

        <p className="text-[10px] text-center text-gray-500 mt-4 select-none">
          Esta es una simulación premium interactiva del personalizador digital.
        </p>
      </div>
    </div>
  );
}
