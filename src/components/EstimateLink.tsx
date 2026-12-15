"use client";

import { PICK_EVENT } from "@/data/services";

// Jumps to the configurator and preselects this project type.
export default function EstimateLink({ typeId, className, children }: { typeId: string; className?: string; children: React.ReactNode }) {
  return (
    <a
      href="#contact"
      onClick={() => window.dispatchEvent(new CustomEvent(PICK_EVENT, { detail: typeId }))}
      className={className}
    >
      {children}
    </a>
  );
}
