"use client";

import type { ReactNode } from "react";
import { openConsultation } from "@/lib/open-consultation";

/** Button inside a page that expands the floating form. The page must also render <FloatingConsultation />. */
export default function ConsultationButton({ className, children }: { className: string; children: ReactNode }) {
  return (
    <button type="button" aria-haspopup="dialog" onClick={openConsultation} className={`cursor-pointer ${className}`}>
      {children}
    </button>
  );
}
