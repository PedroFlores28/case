/**
 * AETHER STUDIO - PRODUCT CONSTANTS & INITIAL STATE CONFIGURATIONS
 * 
 * En este archivo se definen todos los modelos, materiales, colores, tipografías y efectos.
 * También se definen las variables claras de imágenes para que puedas vincular tus propias
 * fotografías fotorrealistas transparentes en formato PNG.
 */

// 1. RUTA BASE PARA LAS FOTOGRAFÍAS REALES DEL PRODUCTO (CAPAS 2.5D)
// Reemplaza estas rutas vacías con las ubicaciones de tus PNGs con transparencias.
export const PRODUCT_IMAGES = {
  iphone: {
    // Vista Trasera (Funda)
    back: {
      shadow: '',    // Capa 1: PNG escala de grises con sombras naturales del iPhone/Funda (ej. '/images/iphone-back-shadow.png')
      colorMask: '', // Capa 2: SVG/PNG Máscara del área de color (ej. '/images/iphone-back-mask.png')
      specular: '',  // Capa 3: PNG con reflejos de luz y brillo (screen mix-blend) (ej. '/images/iphone-back-specular.png')
    },
    // Vista Frontal (Pantalla)
    front: {
      shadow: '',
      colorMask: '',
      specular: '',
    },
    // Vista de Perfil (Ángulo 45)
    angle: {
      shadow: '',
      colorMask: '',
      specular: '',
    }
  },
  wallet: {
    // Vista Exterior
    exterior: {
      shadow: '',    // Capa 1: PNG de sombras reales de billetera exterior
      colorMask: '', // Capa 2: Máscara para teñir el cuero
      specular: '',  // Capa 3: Brillos y reflejos de cuero saffiano/liso
    },
    // Vista Interior (Compartimentos)
    interior: {
      shadow: '',
      colorMask: '',
      specular: '',
    },
    // Vista Perspectiva (Ángulo 45)
    angle: {
      shadow: '',
      colorMask: '',
      specular: '',
    }
  }
};

// 2. MODELOS DE IPHONE DISPONIBLES
export const IPHONE_MODELS = [
  { id: 'iphone-15-pro-max', name: 'iPhone 15 Pro Max', size: '6.7"', screen: 'dynamic-island', scale: 1.04 },
  { id: 'iphone-15-pro', name: 'iPhone 15 Pro', size: '6.1"', screen: 'dynamic-island', scale: 0.98 },
  { id: 'iphone-15-plus', name: 'iPhone 15 Plus', size: '6.7"', screen: 'dynamic-island', scale: 1.03 },
  { id: 'iphone-15', name: 'iPhone 15', size: '6.1"', screen: 'dynamic-island', scale: 0.97 },
  { id: 'iphone-14-pro-max', name: 'iPhone 14 Pro Max', size: '6.7"', screen: 'dynamic-island', scale: 1.04 },
  { id: 'iphone-14-pro', name: 'iPhone 14 Pro', size: '6.1"', screen: 'dynamic-island', scale: 0.98 },
  { id: 'iphone-14-plus', name: 'iPhone 14 Plus', size: '6.7"', screen: 'notch', scale: 1.03 },
  { id: 'iphone-14', name: 'iPhone 14', size: '6.1"', screen: 'notch', scale: 0.97 },
  { id: 'iphone-13-pro-max', name: 'iPhone 13 Pro Max', size: '6.7"', screen: 'notch', scale: 1.04 },
  { id: 'iphone-13-pro', name: 'iPhone 13 Pro', size: '6.1"', screen: 'notch', scale: 0.98 },
  { id: 'iphone-13', name: 'iPhone 13', size: '6.1"', screen: 'notch', scale: 0.97 },
  { id: 'iphone-13-mini', name: 'iPhone 13 mini', size: '5.4"', screen: 'notch', scale: 0.88 },
  { id: 'iphone-12-pro-max', name: 'iPhone 12 Pro Max', size: '6.7"', screen: 'notch', scale: 1.04 },
  { id: 'iphone-12-pro', name: 'iPhone 12 Pro', size: '6.1"', screen: 'notch', scale: 0.98 },
  { id: 'iphone-12', name: 'iPhone 12', size: '6.1"', screen: 'notch', scale: 0.97 },
  { id: 'iphone-12-mini', name: 'iPhone 12 mini', size: '5.4"', screen: 'notch', scale: 0.88 },
  { id: 'iphone-11-pro-max', name: 'iPhone 11 Pro Max', size: '6.5"', screen: 'notch', scale: 1.02 },
  { id: 'iphone-11-pro', name: 'iPhone 11 Pro', size: '5.8"', screen: 'notch', scale: 0.93 },
  { id: 'iphone-11', name: 'iPhone 11', size: '6.1"', screen: 'notch', scale: 0.98 }
];

// 3. MODELOS DE BILLETERAS DE HOMBRE DISPONIBLES
export const WALLET_MODELS = [
  { id: 'wallet-bifold', name: 'Bifold clásico (Doble sección)', hasFold: true, hasMetalLogo: true },
  { id: 'wallet-cardholder', name: 'Cardholder minimalista (Slim)', hasFold: false, hasMetalLogo: false },
  { id: 'wallet-clip', name: 'Money Clip (Pinza metálica)', hasFold: true, hasClip: true, hasMetalLogo: true },
  { id: 'wallet-trifold', name: 'Trifold Ejecutivo (Triple pliegue)', hasFold: true, hasMetalLogo: true }
];

// 4. MATERIALES PREMIUM
export const MATERIALS = [
  { id: 'leather', name: 'Cuero Genuino', type: 'Saffiano/Piel', previewClass: 'bg-[#5c4033] border border-white/10' },
  { id: 'silicone', name: 'Silicona Mate', type: 'Liquid Soft', previewClass: 'bg-[#333] border border-white/10' },
  { id: 'carbon', name: 'Fibra de Carbono', type: 'Tactical Weave', previewClass: 'bg-[#151515] border border-white/10' }
];

// 5. GAMA DE COLORES CURADOS
export const COLOR_SWATCHES = [
  { hex: '#1E1E1E', name: 'Negro Absoluto' },
  { hex: '#3A4D39', name: 'Verde Bosque' },
  { hex: '#2D4263', name: 'Azul Profundo' },
  { hex: '#5C4033', name: 'Cuero Tabaco' },
  { hex: '#C29B38', name: 'Oro Noble' },
  { hex: '#A13333', name: 'Rojo Borgoña' },
  { hex: '#D1C4E9', name: 'Lavanda Titanium' },
  { hex: '#ECEFF1', name: 'Blanco Cerámica' }
];

// 6. EFECTOS Y ACABADOS DEL GRABADO
export const ENGRAVING_EFFECTS = [
  { id: 'foil-gold', name: 'Foil de Oro 24k', bgClass: 'bg-gradient-to-r from-yellow-300 via-yellow-500 to-yellow-700 shadow-md border border-yellow-400/20' },
  { id: 'foil-silver', name: 'Foil de Plata', bgClass: 'bg-gradient-to-r from-gray-100 via-gray-400 to-gray-200 shadow-md border border-gray-300/20' },
  { id: 'embossed', name: 'Grabado Seco (Bajo Relieve)', bgClass: 'bg-[#252528] shadow-[inset_1px_1px_3px_rgba(0,0,0,0.8),_1px_1px_1px_rgba(255,255,255,0.1)]' },
  { id: 'plain', name: 'Estampado Mate', bgClass: 'bg-white border border-black/10' }
];

// 7. TIPOGRAFÍAS DE LUJO
export const PREMIUM_FONTS = [
  { id: "'Outfit', sans-serif", name: 'Outfit (Moderna & Minimalista)' },
  { id: "'Cinzel', serif", name: 'Cinzel (Clásica Imperial Romana)' },
  { id: "'Playfair Display', serif", name: 'Playfair (Serif Elegante)' },
  { id: "'Dancing Script', cursive", name: 'Dancing Script (Firma Manuscrita)' },
  { id: "'Space Mono', monospace", name: 'Space Mono (Estilo Tech)' }
];

// 8. COSTURAS PARA BILLETERA
export const STITCHING_COLORS = [
  { hex: '#d48c3f', name: 'Marrón Saddler (Clásico)' },
  { hex: '#ffffff', name: 'Blanco Marfil (Contraste Alto)' },
  { hex: '#ff5500', name: 'Naranja Deportivo' },
  { hex: '#1e88e5', name: 'Azul Royal' },
  { hex: '#111111', name: 'Hilo Negro (Sigilo)' }
];

// 9. HERRAJES METÁLICOS
export const HARDWARE_FINISHES = [
  { id: 'gold', name: 'Oro Pulido 24k' },
  { id: 'silver', name: 'Plata Esterlina' },
  { id: 'gunmetal', name: 'Titanio Gunmetal Oscuro' }
];

// 10. PRECIOS BASE
export const BASE_PRICES = {
  iphone: 29.99,
  wallet: 39.99,
  engraving: 5.00
};

// 11. ÁREAS DE IMPRESIÓN DEL MONOGRAMA (BOUNDING BOXES en porcentaje %)
export const BOUNDING_BOXES = {
  iphone: {
    back: { minX: 10, maxX: 90, minY: 32, maxY: 88 } // El área excluye la cámara
  },
  wallet: {
    exterior: { minX: 8, maxX: 92, minY: 10, maxY: 90 }
  }
};
