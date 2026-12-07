"use client";

import { createContext, useContext } from "react";

export type RightTool = "preview" | "structure" | "inspector" | "git" | "build";
export type BottomTab = "terminal" | "build" | "problems" | "logcat";
export type MobilePanel = "explorer" | "preview" | "terminal" | null;

export type IdeState = {
  tabs: string[];
  active: string | null;
  openFolders: Set<string>;
  rightTool: RightTool;
  rightOpen: boolean;
  bottomOpen: boolean;
  bottomTab: BottomTab;
  paletteOpen: boolean;
  mobilePanel: MobilePanel;
  cursor: { line: number; col: number };
  /** Increments on every ▶ Run so the build console can replay. */
  runCount: number;
};

export type IdeActions = {
  openFile: (path: string) => void;
  closeTab: (path: string) => void;
  setActive: (path: string) => void;
  toggleFolder: (path: string) => void;
  setRightTool: (tool: RightTool) => void;
  toggleRight: () => void;
  toggleBottom: (tab?: BottomTab) => void;
  setBottomTab: (tab: BottomTab) => void;
  setPaletteOpen: (open: boolean) => void;
  setMobilePanel: (panel: MobilePanel) => void;
  setCursor: (cursor: { line: number; col: number }) => void;
  run: () => void;
};

export type IdeContextValue = IdeState & IdeActions;

export const IdeContext = createContext<IdeContextValue | null>(null);

export function useIde(): IdeContextValue {
  const ctx = useContext(IdeContext);
  if (!ctx) throw new Error("useIde must be used inside <IdeShell>");
  return ctx;
}
