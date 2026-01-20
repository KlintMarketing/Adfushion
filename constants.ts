import { StylePreset } from './types';

export const STYLE_PRESETS: StylePreset[] = [
  {
    id: 'none',
    name: 'No Filter',
    description: 'Clean, realistic, standard photography.',
    promptModifier: 'realistic, high quality, commercial photography, 8k resolution, highly detailed'
  },
  {
    id: 'cinematic',
    name: 'Cinematic',
    description: 'Dramatic lighting, movie-like composition.',
    promptModifier: 'cinematic lighting, shallow depth of field, anamorphic lens flares, color graded, dramatic atmosphere, 8k'
  },
  {
    id: 'studio',
    name: 'High-End Studio',
    description: 'Perfect lighting, clean background, product focus.',
    promptModifier: 'studio lighting, softbox, infinity cove, professional product photography, sharp focus, 4k, clean'
  },
  {
    id: 'neon-noir',
    name: 'Neon Noir',
    description: 'Dark, moody, cyberpunk aesthetic with neon accents.',
    promptModifier: 'neon noir, cyberpunk, synthwave colors, wet streets, rim lighting, futuristic, moody, dark atmosphere'
  },
  {
    id: 'ethereal',
    name: 'Ethereal',
    description: 'Soft, dreamy, pastel tones, magical atmosphere.',
    promptModifier: 'ethereal, dreamy, soft focus, pastel color palette, blooming light, whimsical, fantasy art style'
  },
  {
    id: 'editorial',
    name: 'Fashion Editorial',
    description: 'Bold, avant-garde, magazine style.',
    promptModifier: 'vogue editorial, high fashion, bold composition, avant-garde, grainy texture, fashion photography'
  },
  {
    id: 'minimalist',
    name: 'Minimalist',
    description: 'Simple, clean lines, plenty of negative space.',
    promptModifier: 'minimalist, bauhaus influence, clean lines, negative space, matte finish, soft colors, modern design'
  }
];

export const VIDEO_STYLE_PRESETS: StylePreset[] = [
  {
    id: 'slow-mo-reveal',
    name: 'Slow Motion Reveal',
    description: 'Elegant, slow-motion camera movement revealing the subject.',
    promptModifier: 'slow motion, cinematic camera reveal, elegant movement, high frame rate, smooth transition, 4k'
  },
  {
    id: 'dynamic-orbit',
    name: 'Dynamic Orbit',
    description: 'Camera orbits around the subject with energy.',
    promptModifier: 'orbiting camera, dynamic movement, parallax effect, commercial cinematography, smooth rotation'
  },
  {
    id: 'particle-dissolve',
    name: 'Particle Dissolve',
    description: 'Magical particle effects and transitions.',
    promptModifier: 'particle effects, dissolving into light, magical atmosphere, floating dust, ethereal motion'
  },
  {
    id: 'liquid-splash',
    name: 'Liquid Interaction',
    description: 'Fluids moving elegantly around the product.',
    promptModifier: 'slow motion liquid splash, water droplets, fluid simulation, refreshing, crystal clear water'
  },
  {
    id: 'pan-zoom',
    name: 'Cinematic Pan & Zoom',
    description: 'Classic documentary style Ken Burns effect.',
    promptModifier: 'slow pan, gentle zoom, cinematic movement, documentary style, focus pull'
  },
  {
    id: 'neon-glitch',
    name: 'Neon Glitch',
    description: 'Cyberpunk style digital interference.',
    promptModifier: 'digital glitch, chromatic aberration, neon lights flickering, tech overlay, futuristic motion'
  },
  {
    id: 'soft-dream',
    name: 'Soft Focus Dream',
    description: 'Blurry edges, dreamlike slow movement.',
    promptModifier: 'soft focus, bloom, dream sequence, floating weightless, pastel colors, gentle movement'
  },
  {
    id: 'high-energy',
    name: 'High Energy Cut',
    description: 'Fast paced, intense lighting shifts.',
    promptModifier: 'fast paced, strobe lighting, dynamic angles, action camera, high energy, intense'
  },
  {
    id: 'macro-sweep',
    name: 'Macro Sweep',
    description: 'Close up detail shot sweeping across textures.',
    promptModifier: 'macro lens, extreme close up, texture focus, shallow depth of field, slow sweep'
  },
  {
    id: 'underwater',
    name: 'Underwater Refraction',
    description: 'Submerged look with light caustics.',
    promptModifier: 'underwater, light caustics, floating bubbles, refracted light, slow current motion'
  }
];

export const MAX_PRODUCT_IMAGES = 3;

export const RANDOM_PROMPTS = [
  "A futuristic cityscape at sunset, with the product floating in zero gravity, surrounded by holographic data streams.",
  "A cozy autumn cabin interior, warm fireplace lighting, the subject holding the product naturally while laughing.",
  "Underwater scene with god rays filtering through the surface, the product resting on a coral reef, crystal clear blue water.",
  "High-energy sports stadium, floodlights, dynamic motion blur, the subject sprinting with the product.",
  "Minimalist geometric background, pastel colors, hard shadows, product placed on a floating pedestal.",
  "A dense tropical jungle, dappled sunlight breaking through the canopy, the product resting on a large monsterra leaf.",
  "Luxury marble kitchen counter, morning sunlight, fresh ingredients scattered around, product as the centerpiece.",
  "Cyberpunk street market, neon signs reflecting in puddles, the subject wearing futuristic tech gear holding the product.",
  "Snowy mountain peak, bright blue sky, lens flare, the subject in winter gear showcasing the product.",
  "Abstract fluid art background, swirling colors matching the product branding, macro photography style."
];

export const VIDEO_RANDOM_PROMPTS = [
  "A cinematic slow motion pan around the subject, revealing the product with a lens flare.",
  "The product spinning gently in zero gravity with floating particles.",
  "Zooming out from a macro detail shot to reveal the full scene.",
  "Shadows shifting rapidly across the scene like a time-lapse of a whole day.",
  "A soft breeze blowing through the scene, moving hair and foliage naturally.",
  "Camera tracking the subject as they move through a dynamic environment.",
  "Light painting effects encircling the product in a dark studio.",
  "Water splashing in slow motion around the subject.",
  "A futuristic hologram effect scanning the product.",
  "The background changing colors rhythmically while the subject stays in focus."
];