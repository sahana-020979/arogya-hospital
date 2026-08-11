const WEIGHT_SIZES = ['15g', '30g', '50g', '100g'];
const VOLUME_SIZES = ['100ml', '200ml', '500ml', '1L'];
const COUNT_SIZES = ['10 tablets', '30 tablets', '50 tablets', '100 tablets'];
const PACK_SIZES = ['1 pack', '2 packs', '3 packs', '5 packs'];

const PRICE_FACTORS = [0.6, 1, 1.4, 2.2];
const STOCK_FACTORS = [1.2, 1, 0.8, 0.5];

function pickSizeSet(unit = '') {
  const u = unit.toLowerCase();
  if (/mg\b/.test(u) && !/\d+\s*g\b/.test(u)) return COUNT_SIZES;
  if (/tablet|capsule|strip|vati|sachet/.test(u)) return COUNT_SIZES;
  if (/ml|litre|liter|bottle|syrup|drops|oil/.test(u) && !/\d+\s*g\b/.test(u)) return VOLUME_SIZES;
  if (/g\b|gram|powder|granules|churna|jar|tube|cream|gel|ointment|lotion/.test(u)) return WEIGHT_SIZES;
  if (/inhaler|pen|pack|strip/.test(u)) return PACK_SIZES;
  return WEIGHT_SIZES;
}

export function generateSizeOptions(medicine) {
  const basePrice = Number(medicine.price) || 50;
  const baseStock = Number(medicine.stock) || 50;
  const sizes = pickSizeSet(medicine.unit || '');

  return sizes.map((size, i) => ({
    size,
    price: Math.max(10, Math.round(basePrice * PRICE_FACTORS[i])),
    stock: Math.max(5, Math.round(baseStock * STOCK_FACTORS[i])),
  }));
}

export function resolveVariant(medicine, size) {
  const options = medicine.sizeOptions?.length
    ? medicine.sizeOptions
    : generateSizeOptions(medicine);
  const match = options.find((o) => o.size === size) || options[0];
  return match;
}

export function ensureSizeOptions(medicine) {
  if (medicine.sizeOptions?.length) return medicine;
  return { ...medicine, sizeOptions: generateSizeOptions(medicine) };
}

export function adjustVariantStock(medicine, size, delta) {
  const options = medicine.sizeOptions || generateSizeOptions(medicine);
  const variant = options.find((o) => o.size === size);
  if (variant) variant.stock = Math.max(0, variant.stock + delta);
  medicine.sizeOptions = options;
  const total = options.reduce((sum, o) => sum + o.stock, 0);
  medicine.stock = total;
  const defaultOption = options.find((o) => o.size === size) || options[0];
  if (defaultOption) medicine.price = defaultOption.price;
}
