export interface Settings {
  playing: boolean;
  amount: number;
  selection: number;
}
export interface Controller {
  dispose(): void;
  update(settings: Settings): void;
}
export function makeRenderer(
  id: "licht" | "atlas" | "muster",
): Promise<
  (
    canvas: HTMLCanvasElement,
    onPick: (index: number, zoom: number) => void,
    onFailure: (error: unknown) => void,
  ) => Controller
>;
