export const motionConfig = {
  duration: {
    fast: 0.25,
    normal: 0.5,
    slow: 0.75,
  },

  ease: [0.22, 1, 0.36, 1] as const,

  stagger: 0.1,

  distance: 24,
} as const;
