/**
 * ProductMatcher.js
 * -----------------
 * Maps NLP-extracted terms to the actual product keywords stored in the
 * backend database (from products.json keywords fields).
 *
 * The backend's /api/products?search= already handles case-insensitive
 * matching against both `name` and `keywords`, so we just need to translate
 * intent language into one of the real keywords.
 */

// ── Master mapping: user-language term → DB keyword ──────────────────────
// Grouped by category for readability / easy maintenance.
const TERM_TO_KEYWORD = {
  // ── Clothing / Apparel ──────────────────────────────────────────────────
  clothes:    'apparel',  clothing:   'apparel',  outfit:    'apparel',
  outfits:    'apparel',  dress:      'apparel',  fashion:   'apparel',
  attire:     'apparel',  garment:    'apparel',  garments:  'apparel',
  wear:       'apparel',  wearing:    'apparel',  wearable:  'apparel',
  top:        'apparel',  tops:       'apparel',

  // Sub-categories that are also in DB keywords
  shirt:      'apparel',  shirts:     'apparel',
  tshirt:     'apparel',  tshirts:    'apparel',  't-shirt': 'apparel',
  pants:      'apparel',  pant:       'apparel',
  shorts:     'apparel',  short:      'apparel',
  sweater:    'sweaters', sweaters:   'sweaters',
  hoodie:     'hoodies',  hoodies:    'hoodies',

  // Seasonal modifiers → map to appropriate clothing
  summer:     'apparel',  beach:      'swimsuit', swimming:  'swimsuit',
  swimwear:   'swimsuit', swimsuit:   'swimsuit', bathing:   'swimsuit',
  winter:     'sweaters', cold:       'sweaters', cozy:      'sweaters',
  warm:       'sweaters',

  // ── Footwear ────────────────────────────────────────────────────────────
  shoes:      'footwear', shoe:       'footwear', sneakers:  'footwear',
  sneaker:    'footwear', boots:      'footwear', boot:      'footwear',
  sandals:    'footwear', sandal:     'footwear', heels:     'footwear',
  heel:       'footwear', flats:      'footwear', flat:      'footwear',
  footwear:   'footwear', runner:     'footwear', runners:   'footwear',
  running:    'footwear', walking:    'footwear', jogging:   'footwear',
  athletic:   'footwear', workout:    'footwear', exercise:  'sports',

  // ── Kitchen ─────────────────────────────────────────────────────────────
  kitchen:    'kitchen',  cooking:    'kitchen',  cook:      'kitchen',
  baking:     'kitchen',  bake:       'kitchen',  food:      'kitchen',
  eating:     'kitchen',  meal:       'kitchen',  meals:     'kitchen',
  dining:     'dining',   dish:       'kitchen',  dishes:    'kitchen',
  cookware:   'cookware', pots:       'cookware', pans:      'cookware',
  pot:        'kitchen',  pan:        'kitchen',
  plate:      'plates',   plates:     'plates',   bowl:      'kitchen',
  bowls:      'kitchen',  container:  'kitchen',  containers:'kitchen',
  toaster:    'toaster',  blender:    'kitchen',
  kettle:     'kitchen',  espresso:   'appliances',
  coffee:     'appliances', brewing:  'appliances',
  napkin:     'kitchen',  napkins:    'kitchen',  tissue:    'kitchen',

  // ── Appliances ──────────────────────────────────────────────────────────
  appliance:  'appliances', appliances: 'appliances',
  electric:   'appliances', electronic: 'appliances',

  // ── Home & Bedroom ──────────────────────────────────────────────────────
  home:       'home',     house:      'home',     decor:     'home',
  decoration: 'home',     interior:   'home',     room:      'home',
  bedroom:    'bedroom',  sleep:      'bedroom',  sleeping:  'bedroom',
  bed:        'bedroom',  bedding:    'bedroom',
  curtain:    'curtains', curtains:   'curtains',
  sheets:     'bedroom',  duvet:      'bedroom',  covers:    'bedroom',

  // ── Bathroom ────────────────────────────────────────────────────────────
  bathroom:   'bathroom', bath:       'bathroom', shower:    'bathroom',
  washroom:   'bathroom', restroom:   'bathroom',
  towel:      'towels',   towels:     'towels',
  bathmat:    'bathroom', mat:        'bathroom',
  mirror:     'bathroom', mirrors:    'bathroom',
  hygiene:    'bathroom', cleaning:   'bathroom',
  laundry:    'bathroom', detergent:  'bathroom',

  // ── Accessories & Jewelry ───────────────────────────────────────────────
  jewelry:    'jewelry',  jewellery:  'jewelry',
  earrings:   'jewelry',  earring:    'jewelry',
  accessory:  'accessories', accessories: 'accessories',
  sunglasses: 'accessories', glasses: 'accessories', shades: 'accessories',
  hat:        'hats',     hats:       'hats',
  beanie:     'beanies',  beanies:    'beanies',

  // Gift detection → default to accessories (jewelry / wearables)
  gift:       'accessories', gifting:  'accessories',
  present:    'accessories', birthday: 'accessories',
  anniversary:'accessories', girlfriend:'accessories',
  boyfriend:  'accessories', wife:     'accessories',
  husband:    'accessories', women:    'accessories',
  men:        'accessories', friend:   'accessories',

  // ── Sports ──────────────────────────────────────────────────────────────
  sports:     'sports',   sport:      'sports',
  gym:        'sports',   fitness:    'sports',
  basketball: 'sports',   ball:       'sports',
  athletics:  'sports',

  // ── Office / Work (no laptops in DB; map to accessories) ────────────────
  office:     'accessories', work:    'accessories',
  desk:       'accessories', laptop:  'accessories',
  computer:   'accessories', stationery:'accessories',
  school:     'accessories',
};

/**
 * Given NLP-extracted terms, return the best single keyword to send to
 * the backend search API.
 *
 * Strategy:
 *  1. Check each extracted term against TERM_TO_KEYWORD.
 *  2. Return the first match found.
 *  3. If nothing matches, return the first extracted term as a raw fallback
 *     (the backend will do its own substring match).
 *  4. If still empty, return the original raw query.
 *
 * @param {string[]} terms          - Array of NLP-extracted terms.
 * @param {string}   originalQuery  - The raw user input (fallback).
 * @returns {string}  The keyword to send as ?search= to the backend.
 */
export function matchProductKeyword(terms, originalQuery) {
  for (const term of terms) {
    const cleaned = term.toLowerCase().trim();
    if (TERM_TO_KEYWORD[cleaned]) {
      return TERM_TO_KEYWORD[cleaned];
    }
  }

  // No mapping found – try a raw term (backend might still find something)
  if (terms.length > 0) return terms[0];

  // Last resort: strip the most common intent words and try the remainder
  const stripped = (originalQuery || '')
    .toLowerCase()
    .replace(/\b(i|want|need|looking|for|show|me|a|an|the|some|something|to)\b/g, '')
    .trim();

  return stripped || originalQuery || '';
}

/**
 * Build the final search string that will be sent to /api/products?search=
 *
 * @param {{ mode: string, terms: string[], originalQuery: string }} intentResult
 * @returns {string}
 */
export function buildSearchQuery(intentResult) {
  if (intentResult.mode === 'exact') {
    return intentResult.originalQuery;
  }
  return matchProductKeyword(intentResult.terms, intentResult.originalQuery);
}
