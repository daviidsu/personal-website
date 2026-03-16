import dynamic from "next/dynamic";
import { Suspense } from "react";

const Scene = dynamic(
  () => import("./HeroScene").then((mod) => mod.HeroScene),
  {
    ssr: false,
  },
);

export function HeroCanvas() {
  return (
    <div className="pointer-events-none absolute inset-0 -z-10">
      <Suspense fallback={null}>
        <Scene />
      </Suspense>
    </div>
  );
}

