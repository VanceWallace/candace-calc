/**
 * The name plate row: name and model text, solar panel, SETTINGS button. On narrow phones the
 * full-size row is wider than the calculator, so the name and solar panel give way to the button.
 * Widths are in points at scale 1, with a little slack for how each platform measures text.
 */
const NAME_W = 164;
const SOLAR_W = 50;
const BUTTON_W = 92;
const GAP = 10;
/** Below this the name would be too small to read, so the solar panel goes instead. */
const MIN_SCALE = 0.75;

function fit(machineW: number, padX: number, z: number, solar: boolean): number {
  'worklet';
  const room = machineW - (2 * padX + GAP + BUTTON_W) * z;
  const needed = solar ? NAME_W + GAP + SOLAR_W : NAME_W;
  return Math.max(0, Math.min(z, room / needed));
}

/** Whether the solar panel fits. Judged at full size so it doesn't come and go as the body resizes. */
export function showsSolar(machineW: number, padX: number): boolean {
  return fit(machineW, padX, 1, true) >= MIN_SCALE;
}

/** Scale for the name and solar panel when the body is at scale z: z itself, or less if it's tight. */
export function plateScale(machineW: number, padX: number, z: number, solar: boolean): number {
  'worklet';
  return fit(machineW, padX, z, solar);
}
