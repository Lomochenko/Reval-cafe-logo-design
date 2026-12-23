export interface ColorToken {
  id: string;
  name: string;
  role: string;
  hex: string;
  rgb: string;
  cmyk: string;
  contrastLabel: string;
  textColor: string;
  note: string;
}

export interface LogoOption {
  id: 'option-a' | 'option-b';
  code: string;
  title: string;
  shortTitle: string;
  src: string;
  tagline: string;
  description: string;
  traits: string[];
  bestFor: string[];
  visualFocus: string;
}

export interface SurfacePreset {
  id: 'cherry' | 'original' | 'paper' | 'charcoal';
  label: string;
  subtitle: string;
  bgHex: string;
  logoHex: string;
  textHex: string;
  mutedHex: string;
  borderHex: string;
  usageNote: string;
}

export interface MockupAsset {
  id: string;
  category: 'storefront' | 'apparel';
  title: string;
  optionLabel: string;
  surfaceLabel: string;
  specNote: string;
  src: string;
  aspectClass: string;
}

export interface ComparisonRow {
  dimension: string;
  optionA: string;
  optionB: string;
}

export interface SlideDefinition {
  id: string;
  number: string;
  title: string;
  chapter: string;
  summary: string;
}

export const BRAND_COLORS: ColorToken[] = [
  {
    id: 'refined-cherry',
    name: 'Refined Cherry',
    role: 'Primary Brand Accent',
    hex: '#6B0F1A',
    rgb: '107, 15, 26',
    cmyk: '25, 96, 80, 42',
    contrastLabel: '11.4:1 with Cream',
    textColor: '#FAF6F0',
    note: 'Slightly lifted from the original maroon for warmer daylight presence on painted signage, fabric embroidery, and screen.',
  },
  {
    id: 'original-maroon',
    name: 'Original Maroon',
    role: 'Reference Baseline',
    hex: '#470206',
    rgb: '71, 2, 6',
    cmyk: '42, 96, 86, 68',
    contrastLabel: '16.4:1 with White',
    textColor: '#FAF6F0',
    note: 'Previous ultra-deep background tone; tends to read near-black under dim street lighting or matte fabric printing.',
  },
  {
    id: 'archival-paper',
    name: 'Archival Paper',
    role: 'Primary Presentation Ground',
    hex: '#FBF9F5',
    rgb: '251, 249, 245',
    cmyk: '1, 1, 3, 0',
    contrastLabel: '11.7:1 with Cherry',
    textColor: '#1C1917',
    note: 'Clean warm off-white canvas for menus, tote bags, light-mode lockups, and printed corporate documentation.',
  },
  {
    id: 'limestone',
    name: 'Soft Limestone',
    role: 'Secondary Surface',
    hex: '#F2EDE6',
    rgb: '242, 237, 230',
    cmyk: '4, 5, 8, 0',
    contrastLabel: '10.6:1 with Ink',
    textColor: '#1C1917',
    note: 'Subtle architectural surface mirroring natural cafe stonework and framing photography without visual noise.',
  },
  {
    id: 'espresso-ink',
    name: 'Espresso Charcoal',
    role: 'Body Copy & Dark Lockup',
    hex: '#1C1917',
    rgb: '28, 25, 23',
    cmyk: '71, 68, 70, 82',
    contrastLabel: '16.8:1 on Paper',
    textColor: '#FAF6F0',
    note: 'Warm near-black neutral reserved for editorial typography, bronze window frames, and single-color alternate marks.',
  },
];

export const LOGO_OPTIONS: Record<'option-a' | 'option-b', LogoOption> = {
  'option-a': {
    id: 'option-a',
    code: 'Option A',
    title: 'Young Scarfed Woman',
    shortTitle: 'Scarfed Woman',
    src: '/assets/aistudio/Retro_Scarfed_Coffee_Shop_Logo_8f35d45e.png',
    tagline: 'Sharp, contemporary charm with classic cafe poise.',
    description:
      'Features a poised young mascot in a dotted headscarf, dark sunglasses, and collared shirt holding a steaming cup alongside the stacked RE VAL wordmark.',
    traits: [
      'Clean open silhouette that reads effortlessly at small sizes',
      'Balanced, modern appeal suited to younger urban coffee crowds',
      'Crisp collar and earring geometry translate cleanly to embroidery',
    ],
    bestFor: ['Vinyl window decals', 'Minimal canvas tote bags', 'Digital social profiles'],
    visualFocus: 'Contemporary Heritage',
  },
  'option-b': {
    id: 'option-b',
    code: 'Option B',
    title: 'Retro Grandma',
    shortTitle: 'Retro Grandma',
    src: '/assets/aistudio/Retro_Grandma_Coffee_Shop_Logo_7923ac90.png',
    tagline: 'Unmistakable personality rooted in neighborhood warmth.',
    description:
      'Features a confident retro grandmother in a tied polka-dot headscarf and sunglasses holding a hot cup, pairing playful nostalgia with bold stacked typography.',
    traits: [
      'High memorability and instant word-of-mouth character recognition',
      'Rich expressive line work that anchors illuminated blade signage',
      'Evokes generational hospitality, ritual, and everyday comfort',
    ],
    bestFor: ['Illuminated street signs', 'Cherry staff aprons', 'Crew uniform shirts'],
    visualFocus: 'Character Storytelling',
  },
};

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    dimension: 'Brand Personality',
    optionA: 'Poised, stylish, modern retro',
    optionB: 'Witty, bold, unmistakable warmth',
  },
  {
    dimension: 'Target Audience Feel',
    optionA: 'Creative professionals & daily commuters',
    optionB: 'Broad neighborhood & family appeal',
  },
  {
    dimension: 'Signage Legibility',
    optionA: 'Very crisp at medium and long distance',
    optionB: 'Strong silhouette with memorable focal hook',
  },
  {
    dimension: 'Small-Scale / Digital Use',
    optionA: 'Slightly fewer fine internal facial strokes',
    optionB: 'Slightly denser facial lines under 24 mm',
  },
  {
    dimension: 'Apparel & Merch Appeal',
    optionA: 'Clean editorial look on natural canvas',
    optionB: 'Playful collectible statement on cherry cotton',
  },
];

export const SURFACE_PRESETS: SurfacePreset[] = [
  {
    id: 'cherry',
    label: 'Refined Cherry',
    subtitle: 'Primary',
    bgHex: '#6B0F1A',
    logoHex: '#FFFFFF',
    textHex: '#FAF6F0',
    mutedHex: '#E6CDD0',
    borderHex: 'rgba(250, 246, 240, 0.16)',
    usageNote: 'Default exterior fascia, blade signs, cherry aprons, and crew uniforms.',
  },
  {
    id: 'original',
    label: 'Original Maroon',
    subtitle: 'Baseline',
    bgHex: '#470206',
    logoHex: '#FFFFFF',
    textHex: '#FAF6F0',
    mutedHex: '#D8B7BA',
    borderHex: 'rgba(250, 246, 240, 0.14)',
    usageNote: 'Reference baseline from initial artwork to evaluate the tonal lift.',
  },
  {
    id: 'paper',
    label: 'Archival Paper',
    subtitle: 'Light Mode',
    bgHex: '#FBF9F5',
    logoHex: '#6B0F1A',
    textHex: '#1C1917',
    mutedHex: '#5C534E',
    borderHex: '#E2DBD2',
    usageNote: 'Natural canvas totes, cream barista aprons, printed menus, and corporate stationery.',
  },
  {
    id: 'charcoal',
    label: 'Espresso Ink',
    subtitle: 'Monochrome',
    bgHex: '#1C1917',
    logoHex: '#FAF6F0',
    textHex: '#FAF6F0',
    mutedHex: '#B8B0AA',
    borderHex: 'rgba(250, 246, 240, 0.14)',
    usageNote: 'Secondary evening signage, matte dark accents, or single-ink monochrome printing.',
  },
];

export const STOREFRONT_MOCKUPS: MockupAsset[] = [
  {
    id: 'storefront-a',
    category: 'storefront',
    title: 'Option A — Facade & Blade Sign',
    optionLabel: 'Option A · Scarfed Woman',
    surfaceLabel: 'Painted aluminum fascia in #6B0F1A',
    specNote: 'Daytime facade view pairing warm limestone masonry, dark bronze glazing, and crisp white cut-out lettering on Refined Cherry.',
    src: '/src/assets/images/mockup_storefront_a_1798011484507.jpg',
    aspectClass: 'aspect-[16/9]',
  },
  {
    id: 'storefront-b',
    category: 'storefront',
    title: 'Option B — Facade & Blade Sign',
    optionLabel: 'Option B · Retro Grandma',
    surfaceLabel: 'Painted aluminum fascia in #6B0F1A',
    specNote: 'Identical architectural frame demonstrating Option B’s street-level memorability and stacked vertical blade sign readability.',
    src: '/src/assets/images/mockup_storefront_b_1798011485718.jpg',
    aspectClass: 'aspect-[16/9]',
  },
  {
    id: 'window-decal',
    category: 'storefront',
    title: 'Frosted Vinyl Window Decal',
    optionLabel: 'Exterior glass application',
    surfaceLabel: 'Matte white cut vinyl',
    specNote: 'Zero background box — pure white contour-cut vinyl preserves natural sightlines into the warm wood interior during morning service.',
    src: '/src/assets/images/mockup_window_decal_1798011486566.jpg',
    aspectClass: 'aspect-[4/3]',
  },
];

export const APPAREL_MOCKUPS: MockupAsset[] = [
  {
    id: 'apron-a',
    category: 'apparel',
    title: 'Barista Apron — Natural Canvas',
    optionLabel: 'Option A · Scarfed Woman',
    surfaceLabel: 'Cherry #6B0F1A thread on cream canvas',
    specNote: 'Heavyweight cotton canvas with matte bronze hardware, refined cherry waist strap, and direct chest embroidery without a patch border.',
    src: '/src/assets/images/mockup_apron_a_1798011488819.jpg',
    aspectClass: 'aspect-[3/4]',
  },
  {
    id: 'apron-b',
    category: 'apparel',
    title: 'Barista Apron — Refined Cherry',
    optionLabel: 'Option B · Retro Grandma',
    surfaceLabel: 'White thread on #6B0F1A cherry canvas',
    specNote: 'Full-saturation cherry uniform canvas paired with brass clasps and crisp white thread delivering maximum counter visibility.',
    src: '/src/assets/images/mockup_apron_b_1798011489292.jpg',
    aspectClass: 'aspect-[3/4]',
  },
  {
    id: 'tote-uniform',
    category: 'apparel',
    title: 'Canvas Tote & Crew Uniform Kit',
    optionLabel: 'Option A Tote · Option B Shirt',
    surfaceLabel: 'Screen-printed cotton goods',
    specNote: 'Coordinated team and merchandise kit showing both mascots in single-ink screen printing across natural canvas and cherry cotton.',
    src: '/src/assets/images/mockup_tote_uniform_1798011487006.jpg',
    aspectClass: 'aspect-[4/3]',
  },
];

export const ALL_MOCKUPS: MockupAsset[] = [...STOREFRONT_MOCKUPS, ...APPAREL_MOCKUPS];

export const SLIDES: SlideDefinition[] = [
  {
    id: 'cover',
    number: '01',
    title: 'Reval Cafe Identity',
    chapter: 'Opening',
    summary: 'Corporate brand presentation introducing the refined cherry palette and mascot logo options.',
  },
  {
    id: 'context',
    number: '02',
    title: 'Executive Context',
    chapter: 'Introduction',
    summary: 'Brief overview of the tonal refinement and how our team will review Option A and Option B.',
  },
  {
    id: 'palette',
    number: '03',
    title: 'Refined Cherry Palette',
    chapter: 'Color System',
    summary: 'Side-by-side comparison lifting original maroon #470206 to rich cherry #6B0F1A.',
  },
  {
    id: 'option-a',
    number: '04',
    title: 'Option A — Scarfed Woman',
    chapter: 'Logo Concepts',
    summary: 'Dedicated spotlight examining the young scarfed woman mark and brand voice.',
  },
  {
    id: 'option-b',
    number: '05',
    title: 'Option B — Retro Grandma',
    chapter: 'Logo Concepts',
    summary: 'Dedicated spotlight examining the retro grandma mark and brand voice.',
  },
  {
    id: 'comparison',
    number: '06',
    title: 'Head-to-Head Comparison',
    chapter: 'Evaluation',
    summary: 'Equal-scale view and side-by-side evaluation criteria across signage and apparel.',
  },
  {
    id: 'variations',
    number: '07',
    title: 'Logo Variations & Lockups',
    chapter: 'System Flexibility',
    summary: 'Interactive preview across cherry, baseline maroon, archival paper, and charcoal.',
  },
  {
    id: 'storefronts',
    number: '08',
    title: 'Storefront Signage & Decals',
    chapter: 'In Context',
    summary: 'Architectural facades, blade signs, and frosted vinyl window decal mockups.',
  },
  {
    id: 'apparel',
    number: '09',
    title: 'Aprons, Totes & Uniforms',
    chapter: 'In Context',
    summary: 'Embroidered barista aprons, natural canvas tote bag, and cherry crew uniform shirt.',
  },
  {
    id: 'guidelines',
    number: '10',
    title: 'Guidelines & Next Steps',
    chapter: 'Rollout',
    summary: 'Clearspace rules, minimum sizing, and team alignment summary.',
  },
];
