type Platform = 'ios' | 'android';

export type SpringConfig = {
  damping: number;
  stiffness: number;
  mass: number;
};

export function openSpringConfig(platform: Platform): SpringConfig {
  'worklet';
  return {
    damping: platform === 'ios' ? 25 : 22,
    stiffness: 250,
    mass: 0.6,
  };
}

export function closeSpringConfig(platform: Platform): SpringConfig {
  'worklet';
  return {
    damping: platform === 'ios' ? 25 : 22,
    stiffness: 350,
    mass: 0.6,
  };
}

export function defaultVelocityThreshold(platform: Platform): number {
  return platform === 'ios' ? 500 : 600;
}
