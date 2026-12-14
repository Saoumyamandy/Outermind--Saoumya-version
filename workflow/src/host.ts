// The OuterMind app (dist/*.js) exposes its library to the canvas through window.OM.
export interface Part { kind: string; note?: string; region?: { x: number; y: number; w: number; h: number }; palette?: string[] }
export interface Ref { id: string; title: string; photo?: string; source?: string; sourceUrl?: string; moduleId?: string; palette?: string[]; parts?: Part[]; kind?: string; credit?: string; sourceContext?: string; linked?: string[]; capture?: string }
export interface StyleFile { id: string; name: string; crops: string[]; palette: string[]; keep: string[]; avoid: string[]; brush: { detail: number; transparency: number; softness: number; seed: number }; versions: { v: string; date: string; change: string }[]; snap?: string[] }
export interface SavedWorkflow { id: string; name: string; nodes: unknown[]; edges: unknown[]; version: number; updated: string }
export interface DB { refs: Ref[]; styles: StyleFile[]; workflows?: SavedWorkflow[] }

export interface OMHost {
  db: DB;
  save(): boolean;
  show(text: string): void;
  uid(): string;
  refresh(): void;
  openReference(id: string): void;
  goTo(page: string): void;
  pixelSrc(ref: Ref): string;
  ensurePalette(ref: Ref): Promise<string[]>;
  moduleName(id: string): string;
  bumpStyle(style: StyleFile, change: string): void;
}

export const om = (): OMHost => (window as unknown as { OM: OMHost }).OM;
