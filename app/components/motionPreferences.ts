type MotionEnvironment = {
  reducedMotion: boolean;
  viewportWidth: number;
};

const PHONE_BREAKPOINT = 640;

export function shouldUseScrollMotion({ reducedMotion, viewportWidth }: MotionEnvironment) {
  return !reducedMotion && viewportWidth >= PHONE_BREAKPOINT;
}
