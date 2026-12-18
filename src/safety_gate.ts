export type ControlMode = "dry-run" | "background" | "drive";

export function permitsPointerAction(mode: ControlMode, userConfirmed: boolean): boolean {
  if (mode === "dry-run") return false;
  if (mode === "background") return userConfirmed;
  return userConfirmed;
}
