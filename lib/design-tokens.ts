export const breakpoints = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  '2xl': 1536,
} as const;

export const spacing = {
  page: {
    x: 'px-4 sm:px-6 lg:px-8',
    y: 'py-6 sm:py-8',
  },
  section: {
    gap: 'gap-6',
  },
  card: {
    padding: 'p-5 sm:p-6',
  },
} as const;

export const animation = {
  duration: {
    fast: 150,
    base: 200,
    slow: 350,
    page: 400,
  },
  easing: {
    default: [0.4, 0, 0.2, 1] as const,
    spring: [0.34, 1.56, 0.64, 1] as const,
    decelerate: [0, 0, 0.2, 1] as const,
  },
} as const;

export const pageTransition = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0 },
  transition: {
    duration: animation.duration.page / 1000,
    ease: animation.easing.default,
  },
} as const;

export const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.06,
    },
  },
} as const;

export const staggerItem = {
  initial: { opacity: 0, y: 6 },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.3,
      ease: animation.easing.default,
    },
  },
} as const;

export const avatarColors = [
  'oklch(0.55 0.15 250)',
  'oklch(0.65 0.17 165)',
  'oklch(0.72 0.15 75)',
  'oklch(0.60 0.20 310)',
  'oklch(0.58 0.22 28)',
  'oklch(0.68 0.14 200)',
  'oklch(0.62 0.18 130)',
  'oklch(0.70 0.12 35)',
] as const;

export function getAvatarColor(name: string): string {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return avatarColors[Math.abs(hash) % avatarColors.length];
}

export function getInitials(name: string): string {
  return name
    .split(' ')
    .map((part) => part[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();
}
