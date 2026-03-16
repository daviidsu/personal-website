"use client";

import { Suspense } from "react";
import { HeroScene } from "./HeroScene";

export function HeroCanvas() {
  return (
    <div className="pointer-events-none absolute inset-0 -z-10">
      <Suspense fallback={null}>
        <HeroScene />
      </Suspense>
    </div>
  );
}


