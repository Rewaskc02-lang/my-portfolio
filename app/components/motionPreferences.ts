type MotionEnvironment = {
  reducedMotion: boolean;
  viewportWidth: number;
};

const PHONE_BREAKPOINT = 640;
const PROJECT_OFFSET = 40;

export function shouldUseScrollMotion({ reducedMotion, viewportWidth }: MotionEnvironment) {
  return !reducedMotion && viewportWidth >= PHONE_BREAKPOINT;
}

export function getProjectOffset(index: number) {
  return index % 2 === 0 ? -PROJECT_OFFSET : PROJECT_OFFSET;
}
