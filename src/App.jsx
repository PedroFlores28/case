import React, { useState, useEffect } from 'react';
import ProductStage from './components/ProductStage';
import CustomPanel from './components/CustomPanel';
import ReceiptModal from './components/ReceiptModal';
import { 
  IPHONE_MODELS, 
  WALLET_MODELS, 
  BASE_PRICES 
} from './constants/products';
import { 
  playMechanicalClick, 
  playStampThud, 
  setSoundEnabled, 
  isSoundEnabled 
} from './services/SoundEngine';
import { RotateCcw, HelpCircle, Volume2, VolumeX, Eye } from 'lucide-react';

export default function App() {
  // 1. ESTADO GLOBAL
  const [productType, setProductType] = useState('iphone'); // 'iphone' o 'wallet'
  const [angle, setAngle] = useState('back'); // iphone: 'back', 'front', 'side'; wallet: 'exterior', 'interior'
  const [activeTab, setActiveTab] = useState('model'); // 'model', 'style', 'text', 'summary'
  const [showGuides, setShowGuides] = useState(true);
  const [soundOn, setSoundOn] = useState(true);
  const [showModal, setShowModal] = useState(false);

  // Configuración de iPhone
  const [iphoneConfig, setIphoneConfig] = useState({
    model: 'iphone-15-pro-max',
    color: '#1E1E1E',
    material: 'leather', // 'leather', 'silicone', 'carbon'
    text: 'PERSONALIZAR',
    textEffect: 'foil-gold', // 'foil-gold', 'foil-silver', 'embossed', 'plain'
    font: "'Outfit', sans-serif",
    fontSize: 20,
    rotation: 0,
    posX: 50, // %
    posY: 60, // %
  });

  // Configuración de Billetera
  const [walletConfig, setWalletConfig] = useState({
    model: 'wallet-bifold',
    color: '#5c4033', // Cuero Tabaco por defecto
    material: 'leather', // 'leather', 'carbon'
    text: 'C. A.',
    textEffect: 'foil-gold',
    font: "'Cinzel', serif",
    fontSize: 22,
    rotation: 0,
    posX: 25,
    posY: 75,
    stitchingColor: '#d48c3f', // Saddler clásica
    hardwareFinish: 'gold', // oro, plata, gunmetal
  });

  // Sincronizar estado de sonido con el SoundEngine
  useEffect(() => {
    setSoundEnabled(soundOn);
  }, [soundOn]);

  // Cambiar tipo de producto principal
  const handleProductToggle = (type) => {
    playMechanicalClick();
    setProductType(type);
    // Resetear a ángulo inicial
    setAngle(type === 'iphone' ? 'back' : 'exterior');
  };

  // Modificar configuraciones activas
  const handleConfigChange = (newConfig) => {
    if (productType === 'iphone') {
      setIphoneConfig(prev => ({ ...prev, ...newConfig }));
    } else {
      setWalletConfig(prev => ({ ...prev, ...newConfig }));
    }
  };

  const handleToggleGuides = () => {
    playMechanicalClick();
    setShowGuides(!showGuides);
  };

  const handleToggleSound = () => {
    setSoundOn(!soundOn);
  };

  const handleResetDesign = () => {
    playStampThud();
    if (productType === 'iphone') {
      setIphoneConfig({
        model: 'iphone-15-pro-max',
        color: '#1E1E1E',
        material: 'leather',
        text: 'PERSONALIZAR',
        textEffect: 'foil-gold',
        font: "'Outfit', sans-serif",
        fontSize: 20,
        rotation: 0,
        posX: 50,
        posY: 60,
      });
      setAngle('back');
    } else {
      setWalletConfig({
        model: 'wallet-bifold',
        color: '#5c4033',
        material: 'leather',
        text: 'C. A.',
        textEffect: 'foil-gold',
        font: "'Cinzel', serif",
        fontSize: 22,
        rotation: 0,
        posX: 25,
        posY: 75,
        stitchingColor: '#d48c3f',
        hardwareFinish: 'gold',
      });
      setAngle('exterior');
    }
    setActiveTab('model');
  };

  // Obtener config activa actual
  const activeConfig = productType === 'iphone' ? iphoneConfig : walletConfig;

  // Precio final calculado
  const getFinalPrice = () => {
    const base = productType === 'iphone' ? BASE_PRICES.iphone : BASE_PRICES.wallet;
    const engraving = activeConfig.text && activeConfig.text.trim().length > 0 ? BASE_PRICES.engraving : 0;
    return base + engraving;
  };

  // ==============================================================
  // EXPORTADOR A CANVAS HD (Descarga de Diseño)
  // ==============================================================
  const handleDownload = () => {
    playStampThud();
    const config = activeConfig;
    
    // Crear canvas virtual de resolución premium
    const canvas = document.createElement('canvas');
    canvas.width = 800;
    canvas.height = 800;
    const ctx = canvas.getContext('2d');
    
    // 1. Dibujar Fondo de Estudio Radial
    const gradBg = ctx.createRadialGradient(400, 400, 50, 400, 400, 500);
    gradBg.addColorStop(0, '#131720');
    gradBg.addColorStop(1, '#06070a');
    ctx.fillStyle = gradBg;
    ctx.fillRect(0, 0, 800, 800);
    
    // 2. Dibujar Grillas Doradas Técnicas
    ctx.strokeStyle = 'rgba(197, 168, 128, 0.03)';
    ctx.lineWidth = 1;
    for (let i = 50; i < 800; i += 50) {
      ctx.beginPath();
      ctx.moveTo(i, 0); ctx.lineTo(i, 800);
      ctx.moveTo(0, i); ctx.lineTo(800, i);
      ctx.stroke();
    }

    // 3. Branding
    ctx.fillStyle = 'rgba(197, 168, 128, 0.2)';
    ctx.font = "300 12px 'Outfit', sans-serif";
    ctx.textAlign = 'center';
    ctx.letterSpacing = '8px';
    ctx.fillText("AETHER STUDIO", 400, 745);
    
    ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
    ctx.font = "300 9px 'Outfit', sans-serif";
    ctx.letterSpacing = '2px';
    ctx.fillText("DISEÑO Y PERSONALIZACIÓN DE LUJO CERTIFICADA", 400, 765);

    // 4. Dibujar chasis de iPhone o Billetera en HD
    if (productType === 'iphone') {
      const pw = 300;
      const ph = 600;
      const px = 400 - pw / 2;
      const py = 400 - ph / 2;
      const radius = 48;
      
      // Sombra proyectada
      ctx.shadowColor = 'rgba(0, 0, 0, 0.85)';
      ctx.shadowBlur = 45;
      ctx.shadowOffsetY = 20;
      
      // Rectángulo base colorable
      ctx.beginPath();
      ctx.roundRect(px, py, pw, ph, radius);
      ctx.fillStyle = config.material === 'carbon' ? '#121212' : config.color;
      ctx.fill();
      
      // Reset de sombras
      ctx.shadowBlur = 0;
      ctx.shadowOffsetY = 0;
      
      // Texturas simuladas en HD
      if (config.material === 'carbon') {
        ctx.fillStyle = 'rgba(255,255,255,0.035)';
        for (let y = py; y < py + ph; y += 6) {
          for (let x = px; x < px + pw; x += 6) {
            if ((x + y) % 12 === 0) ctx.fillRect(x, y, 3, 3);
          }
        }
      } else if (config.material === 'leather') {
        // Ruido fractal de cuero simulado
        ctx.fillStyle = 'rgba(0,0,0,0.06)';
        for (let i = 0; i < 9000; i++) {
          const rx = px + Math.random() * pw;
          const ry = py + Math.random() * ph;
          ctx.fillRect(rx, ry, 1, 1);
        }
      }
      
      // Biseles protectores frontales
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.roundRect(px + 2, py + 2, pw - 4, ph - 4, radius - 2);
      ctx.stroke();

      // Determinar la distribución de cámara del modelo seleccionado
      const getCameraType = () => {
        const m = config.model;
        if (m.includes('pro') || m === 'iphone-11-pro-max') {
          return 'pro';
        } else if (m.includes('15') || m.includes('14') || m.includes('13')) {
          return 'diagonal';
        } else {
          return 'vertical';
        }
      };

      // Módulo de cámara dinámico según el tipo para el exportador
      const cameraType = getCameraType();
      let cx, cy, cw, ch, cr;
      
      if (cameraType === 'pro') {
        cx = px + 22; cy = py + 22; cw = 114; ch = 114; cr = 28;
      } else if (cameraType === 'diagonal') {
        cx = px + 24; cy = py + 24; cw = 100; ch = 100; cr = 25;
      } else {
        cx = px + 27; cy = py + 22; cw = 86; ch = 108; cr = 23;
      }
      
      // Bisel metálico de titanio/oro de cámara que asoma
      ctx.beginPath();
      ctx.roundRect(cx - 2, cy - 2, cw + 4, ch + 4, cr + 1);
      if (config.color === '#C29B38') {
        ctx.fillStyle = 'rgba(223,186,107,0.85)';
      } else if (config.color === '#ECEFF1') {
        ctx.fillStyle = 'rgba(238,238,238,0.85)';
      } else {
        ctx.fillStyle = 'rgba(58,58,58,0.85)';
      }
      ctx.fill();
      
      // Vidrio de la cámara
      ctx.beginPath();
      ctx.roundRect(cx, cy, cw, ch, cr);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.04)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
      ctx.lineWidth = 1;
      ctx.stroke();
      
      // Dibujar lentes ópticos HD
      const drawLens = (lx, ly, lr) => {
        ctx.beginPath();
        ctx.arc(lx, ly, lr, 0, Math.PI * 2);
        const grad = ctx.createRadialGradient(lx - lr/3, ly - lr/3, lr/5, lx, ly, lr);
        grad.addColorStop(0, '#36363c');
        grad.addColorStop(0.7, '#070709');
        grad.addColorStop(1, '#000000');
        ctx.fillStyle = grad;
        ctx.fill();
        ctx.strokeStyle = 'rgba(255,255,255,0.2)';
        ctx.lineWidth = 1.5;
        ctx.stroke();
        
        // Brillo reflejo verde
        ctx.beginPath();
        ctx.arc(lx - lr/3, ly - lr/3, 4, 0, Math.PI * 2);
        const gradRefGreen = ctx.createRadialGradient(lx - lr/3, ly - lr/3, 0.5, lx - lr/3, ly - lr/3, 4);
        gradRefGreen.addColorStop(0, 'rgba(0, 255, 100, 0.6)');
        gradRefGreen.addColorStop(1, 'rgba(0, 255, 100, 0)');
        ctx.fillStyle = gradRefGreen;
        ctx.fill();
      };
      
      if (cameraType === 'pro') {
        drawLens(cx + 32, cy + 32, 17);
        drawLens(cx + 32, cy + 82, 17);
        drawLens(cx + 82, cy + 57, 17);
        
        // Flash LED
        ctx.beginPath();
        ctx.arc(cx + 82, cy + 24, 7, 0, Math.PI * 2);
        ctx.fillStyle = '#fffbf2';
        ctx.fill();
        
        // LiDAR
        ctx.beginPath();
        ctx.arc(cx + 82, cy + 82, 6, 0, Math.PI * 2);
        ctx.fillStyle = '#111113';
        ctx.fill();
      } else if (cameraType === 'diagonal') {
        drawLens(cx + 28, cy + 28, 16);
        drawLens(cx + 72, cy + 72, 16);
        
        // Flash LED
        ctx.beginPath();
        ctx.arc(cx + 72, cy + 28, 6.5, 0, Math.PI * 2);
        ctx.fillStyle = '#fffbf2';
        ctx.fill();
        
        // Micrófono
        ctx.beginPath();
        ctx.arc(cx + 28, cy + 72, 3, 0, Math.PI * 2);
        ctx.fillStyle = '#111113';
        ctx.fill();
      } else {
        drawLens(cx + 56, cy + 26, 15);
        drawLens(cx + 56, cy + 82, 15);
        
        // Flash LED
        ctx.beginPath();
        ctx.arc(cx + 28, cy + 54, 5.5, 0, Math.PI * 2);
        ctx.fillStyle = '#fffbf2';
        ctx.fill();
        
        // Micrófono
        ctx.beginPath();
        ctx.arc(cx + 28, cy + 80, 3, 0, Math.PI * 2);
        ctx.fillStyle = '#111113';
        ctx.fill();
      }

      
      // Branding sutil
      ctx.fillStyle = 'rgba(255, 255, 255, 0.15)';
      ctx.font = "300 10px 'Outfit', sans-serif";
      ctx.textAlign = 'center';
      ctx.letterSpacing = '4px';
      ctx.fillText("AETHER", px + pw / 2, py + ph - 25);
      
      // Estampar monograma sobre el canvas
      if (config.text.trim()) {
        const textX = px + (config.posX / 100) * pw;
        const textY = py + (config.posY / 100) * ph;
        drawEngravedText(ctx, config, textX, textY);
      }
    } 
    
    // Billetera
    else {
      const pw = 500;
      const ph = 320;
      const px = 400 - pw / 2;
      const py = 400 - ph / 2;
      const radius = 18;
      
      ctx.shadowColor = 'rgba(0, 0, 0, 0.9)';
      ctx.shadowBlur = 45;
      ctx.shadowOffsetY = 20;
      
      ctx.beginPath();
      ctx.roundRect(px, py, pw, ph, radius);
      ctx.fillStyle = config.material === 'carbon' ? '#121212' : config.color;
      ctx.fill();
      
      ctx.shadowBlur = 0;
      ctx.shadowOffsetY = 0;
      
      // Texturas
      if (config.material === 'carbon') {
        ctx.fillStyle = 'rgba(255,255,255,0.03)';
        for (let y = py; y < py + ph; y += 6) {
          for (let x = px; x < px + pw; x += 6) {
            if ((x + y) % 12 === 0) ctx.fillRect(x, y, 3, 3);
          }
        }
      } else {
        ctx.fillStyle = 'rgba(0,0,0,0.06)';
        for (let i = 0; i < 9000; i++) {
          const rx = px + Math.random() * pw;
          const ry = py + Math.random() * ph;
          ctx.fillRect(rx, ry, 1, 1);
        }
      }
      
      // Costuras
      ctx.strokeStyle = config.stitchingColor;
      ctx.lineWidth = 2;
      ctx.setLineDash([8, 5]);
      ctx.beginPath();
      ctx.roundRect(px + 8, py + 8, pw - 16, ph - 16, radius - 6);
      ctx.stroke();
      
      // Pliegue central
      if (config.model !== 'wallet-cardholder') {
        ctx.beginPath();
        ctx.moveTo(400, py + 8);
        ctx.lineTo(400, py + ph - 8);
        ctx.stroke();
      }
      ctx.setLineDash([]); // Reset
      
      // Clip metálico
      if (config.model === 'wallet-clip') {
        const mx = 400 - 12;
        const my = py + 15;
        const mw = 24;
        const mh = ph - 30;
        const gradHw = ctx.createLinearGradient(mx, my, mx + mw, my);
        if (config.hardwareFinish === 'gold') {
          gradHw.addColorStop(0, '#c59b38'); gradHw.addColorStop(0.4, '#f3d078'); gradHw.addColorStop(1, '#916c16');
        } else if (config.hardwareFinish === 'silver') {
          gradHw.addColorStop(0, '#a6a6a6'); gradHw.addColorStop(0.4, '#e0e0e0'); gradHw.addColorStop(1, '#707070');
        } else {
          gradHw.addColorStop(0, '#2f3640'); gradHw.addColorStop(0.4, '#535c68'); gradHw.addColorStop(1, '#1e272e');
        }
        ctx.beginPath();
        ctx.roundRect(mx, my, mw, mh, 4);
        ctx.fillStyle = gradHw;
        ctx.fill();
      }
      
      // Plaqueta logotipo Aether
      const bx = px + pw - 28 - 48;
      const by = py + ph - 22 - 18;
      const bw = 48;
      const bh = 18;
      
      const gradBadge = ctx.createLinearGradient(bx, by, bx + bw, by + bh);
      let metalColor = '#000';
      if (config.hardwareFinish === 'gold') {
        gradBadge.addColorStop(0, '#f3d078'); gradBadge.addColorStop(0.5, '#c59b38'); gradBadge.addColorStop(1, '#916c16');
        metalColor = '#4a3400';
      } else if (config.hardwareFinish === 'silver') {
        gradBadge.addColorStop(0, '#ffffff'); gradBadge.addColorStop(0.5, '#a6a6a6'); gradBadge.addColorStop(1, '#707070');
        metalColor = '#2b2b2b';
      } else {
        gradBadge.addColorStop(0, '#535c68'); gradBadge.addColorStop(0.5, '#2f3640'); gradBadge.addColorStop(1, '#1e272e');
        metalColor = '#dcdde1';
      }
      
      ctx.beginPath();
      ctx.roundRect(bx, by, bw, bh, 3);
      ctx.fillStyle = gradBadge;
      ctx.fill();
      
      ctx.fillStyle = metalColor;
      ctx.font = "bold 9px sans-serif";
      ctx.textAlign = 'center';
      ctx.fillText("Æ", bx + bw / 2, by + bh / 2 + 3);
      
      // Estampar grabado
      if (config.text.trim()) {
        const textX = px + (config.posX / 100) * pw;
        const textY = py + (config.posY / 100) * ph;
        drawEngravedText(ctx, config, textX, textY);
      }
    }
    
    // Crear link virtual de descarga
    const dLink = document.createElement('a');
    dLink.download = `AetherStudio-Custom-${productType}.png`;
    dLink.href = canvas.toDataURL('image/png');
    document.body.appendChild(dLink);
    dLink.click();
    document.body.removeChild(dLink);
  };

  // Renderizado del texto de grabado en el exportador de Canvas virtual
  const drawEngravedText = (ctx, config, tx, ty) => {
    ctx.save();
    ctx.translate(tx, ty);
    ctx.rotate((config.rotation * Math.PI) / 180);
    
    // Aplicar la misma fórmula de tamaño dinámico para evitar desbordes al exportar
    const textLength = config.text ? config.text.length : 0;
    let adjustedSize = config.fontSize;
    if (textLength > 6) {
      const reductionFactor = Math.min(0.45, (textLength - 6) * 0.035);
      adjustedSize = Math.round(config.fontSize * (1 - reductionFactor));
    }
    
    ctx.font = `${adjustedSize * 1.3}px ${config.font}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    
    const text = config.text;
    
    if (config.textEffect === 'foil-gold') {
      ctx.shadowColor = 'rgba(0,0,0,0.7)';
      ctx.shadowBlur = 5;
      ctx.shadowOffsetY = 2;
      const gradText = ctx.createLinearGradient(-100, -10, 100, 10);
      gradText.addColorStop(0, '#FFE082');
      gradText.addColorStop(0.3, '#d4af37');
      gradText.addColorStop(0.5, '#FFE082');
      gradText.addColorStop(0.7, '#b8860b');
      gradText.addColorStop(1, '#FFE082');
      ctx.fillStyle = gradText;
      ctx.fillText(text, 0, 0);
    } else if (config.textEffect === 'foil-silver') {
      ctx.shadowColor = 'rgba(0,0,0,0.7)';
      ctx.shadowBlur = 5;
      ctx.shadowOffsetY = 2;
      const gradText = ctx.createLinearGradient(-100, -10, 100, 10);
      gradText.addColorStop(0, '#ffffff');
      gradText.addColorStop(0.3, '#b0b0b0');
      gradText.addColorStop(0.5, '#ffffff');
      gradText.addColorStop(0.7, '#7e7e7e');
      gradText.addColorStop(1, '#ffffff');
      ctx.fillStyle = gradText;
      ctx.fillText(text, 0, 0);
    } else if (config.textEffect === 'embossed') {
      ctx.fillStyle = 'rgba(0,0,0,0.55)';
      ctx.fillText(text, 1.2, 1.2);
      ctx.fillStyle = 'rgba(255,255,255,0.15)';
      ctx.fillText(text, -0.6, -0.6);
    } else {
      ctx.fillStyle = '#ffffff';
      ctx.fillText(text, 0, 0);
    }
    ctx.restore();
  };

  const handleSubmitOrder = () => {
    playStampThud();
    setShowModal(true);
  };

  return (
    <div className="flex flex-col min-h-screen">
      
      {/* 1. HEADER */}
      <header className="flex flex-col items-center py-6 px-4 select-none">
        <div className="flex items-center gap-1.5 text-2xl tracking-[0.2em] font-bold">
          <span className="text-accent-gold font-light">A E T H E R</span>
          <span className="text-white">STUDIO</span>
        </div>
        <p className="text-[9px] uppercase tracking-[0.3em] text-gray-400 mt-1 select-none">
          Estudio Digital de Personalización de Lujo
        </p>

        {/* ACCESSORY TOGGLE SWITCH */}
        <div className="flex bg-bg-secondary border border-white/5 p-1 rounded-2xl gap-1 mt-5 shadow-lg select-none">
          <button
            onClick={() => handleProductToggle('iphone')}
            className={`flex items-center gap-2 px-5 py-2.5 text-xs font-semibold rounded-xl transition-all duration-300 ${
              productType === 'iphone'
                ? 'bg-accent-gold/15 text-accent-gold border border-accent-gold/25 shadow-sm'
                : 'text-gray-400 hover:text-white border border-transparent'
            }`}
          >
            Funda iPhone
          </button>
          <button
            onClick={() => handleProductToggle('wallet')}
            className={`flex items-center gap-2 px-5 py-2.5 text-xs font-semibold rounded-xl transition-all duration-300 ${
              productType === 'wallet'
                ? 'bg-accent-gold/15 text-accent-gold border border-accent-gold/25 shadow-sm'
                : 'text-gray-400 hover:text-white border border-transparent'
            }`}
          >
            Billetera Masculina
          </button>
        </div>
      </header>

      {/* 2. STUDIO WORKSPACE (GRID 2 COLUMNS) */}
      <main className="flex-1 max-w-[1300px] w-full mx-auto grid grid-cols-1 lg:grid-cols-[1.3fr_1fr] gap-6 px-4 md:px-6 mb-6">
        
        {/* COL IZQUIERDA: VISUALIZADOR 2.5D */}
        <section className="relative flex flex-col justify-between items-center bg-[#0f1116]/60 border border-white/5 rounded-[28px] p-6 shadow-premium overflow-hidden backdrop-blur-xl">
          {/* Luz cenital Apple-style */}
          <div className="absolute top-0 inset-x-0 h-[40%] bg-gradient-to-b from-accent-gold/5 to-transparent pointer-events-none z-0" />
          
          <ProductStage 
            productType={productType}
            angle={angle}
            onChangeAngle={setAngle}
            config={activeConfig}
            onChangeConfig={handleConfigChange}
            showGuides={showGuides}
          />

          {/* MENÚ FLOTANTE ACCIONES RÁPIDAS */}
          <div className="absolute top-4 right-4 flex items-center gap-2 z-35 select-none">
            <button
              onClick={handleToggleGuides}
              className={`p-2 rounded-lg border text-xs flex items-center gap-1.5 transition-all duration-300 ${
                showGuides 
                  ? 'bg-accent-gold/15 text-accent-gold border-accent-gold/30' 
                  : 'bg-black/40 text-gray-400 border-white/5 hover:text-white'
              }`}
              title="Mostrar Guías de Bounding Box"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Guías</span>
            </button>
            <button
              onClick={handleResetDesign}
              className="p-2 bg-black/40 text-gray-400 border border-white/5 hover:text-white hover:border-white/10 rounded-lg text-xs flex items-center gap-1.5 transition-all duration-300"
              title="Restablecer Diseño"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reiniciar</span>
            </button>
            <button
              onClick={handleToggleSound}
              className={`p-2 rounded-lg border text-xs flex items-center justify-center transition-all duration-300 ${
                soundOn 
                  ? 'bg-accent-gold/15 text-accent-gold border-accent-gold/30' 
                  : 'bg-black/40 text-gray-400 border-white/5 hover:text-white'
              }`}
              title="Efectos de Sonido Hárpticos"
            >
              {soundOn ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
            </button>
          </div>
        </section>

        {/* COL DERECHA: CONFIGURADORES */}
        <section className="h-full flex flex-col justify-stretch">
          <CustomPanel 
            activeTab={activeTab}
            onChangeTab={setActiveTab}
            productType={productType}
            config={activeConfig}
            onChangeConfig={handleConfigChange}
            totalPrice={getFinalPrice()}
            onDownload={handleDownload}
            onSubmitOrder={handleSubmitOrder}
          />
        </section>
        
      </main>

      {/* 3. FOOTER */}
      <footer className="py-4 text-center text-[10px] tracking-wide text-gray-500 border-t border-white/5 select-none mt-auto">
        &copy; {new Date().getFullYear()} AETHER STUDIO. HECHO CON PRECISIÓN Y ARTESANÍA DE LUJO.
      </footer>

      {/* 4. MODAL SIMULACIÓN PEDIDO */}
      <ReceiptModal 
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        productType={productType}
        config={activeConfig}
        totalPrice={getFinalPrice()}
        iphoneModels={IPHONE_MODELS}
        walletModels={WALLET_MODELS}
      />
    </div>
  );
}
