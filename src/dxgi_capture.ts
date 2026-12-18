export interface CaptureConfig {
  readonly monitorIndex: number;
  readonly maxFps: number;
  readonly downscaleWidth: number;
}

export const DEFAULT_DXGI_CAPTURE: CaptureConfig = {
  monitorIndex: 0,
  maxFps: 4,
  downscaleWidth: 1280,
};
