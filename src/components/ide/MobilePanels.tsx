"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { IdeFile } from "@/ide/files";
import { BottomPanel } from "./BottomPanel";
import { useIde } from "./IdeContext";
import { ProjectExplorer } from "./ProjectExplorer";
import { RightPanel } from "./RightPanel";

/** Phone/tablet slide-over panels for the explorer, tool window and terminal. */
export function MobilePanels({ file }: { file: IdeFile | undefined }) {
  const { mobilePanel, setMobilePanel } = useIde();
  const reduce = useReducedMotion();
  const slide = reduce ? { duration: 0 } : { type: "tween" as const, duration: 0.22, ease: [0.22, 1, 0.36, 1] as const };

  return (
    <AnimatePresence>
      {mobilePanel ? (
        <motion.div
          key="backdrop"
          className="fixed inset-0 z-40 bg-black/60 lg:hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, pointerEvents: "auto" }}
          exit={{ opacity: 0, pointerEvents: "none" }}
          transition={{ duration: reduce ? 0 : 0.2 }}
          onClick={() => setMobilePanel(null)}
          aria-hidden
        />
      ) : null}
      {mobilePanel === "explorer" ? (
        <motion.aside
          key="explorer"
          role="dialog"
          aria-modal="true"
          aria-label="Project"
          className="fixed inset-y-0 left-0 z-50 flex w-[82vw] max-w-sm flex-col bg-sidebar shadow-2xl lg:hidden"
          initial={{ x: "-100%" }}
          animate={{ x: 0 }}
          exit={{ x: "-100%" }}
          transition={slide}
        >
          <ProjectExplorer />
        </motion.aside>
      ) : null}
      {mobilePanel === "preview" ? (
        <motion.aside
          key="preview"
          role="dialog"
          aria-modal="true"
          aria-label="Tool window"
          className="fixed inset-y-0 right-0 z-50 flex w-[92vw] max-w-md flex-col bg-sidebar shadow-2xl lg:hidden"
          initial={{ x: "100%" }}
          animate={{ x: 0 }}
          exit={{ x: "100%" }}
          transition={slide}
        >
          <RightPanel file={file} mobile />
        </motion.aside>
      ) : null}
      {mobilePanel === "terminal" ? (
        <motion.section
          key="terminal"
          role="dialog"
          aria-modal="true"
          aria-label="Terminal"
          className="fixed inset-x-0 bottom-0 z-50 flex h-[62vh] flex-col bg-sidebar shadow-2xl lg:hidden"
          initial={{ y: "100%" }}
          animate={{ y: 0 }}
          exit={{ y: "100%" }}
          transition={slide}
        >
          <BottomPanel mobile />
        </motion.section>
      ) : null}
    </AnimatePresence>
  );
}
