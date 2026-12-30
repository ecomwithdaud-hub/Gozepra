"use client";

import dynamic from "next/dynamic";

const PaperBurnTransition = dynamic(
  () => import("@/components/ui/PaperBurnTransition").then((m) => m.PaperBurnTransition),
  { ssr: false }
);

export function PaperBurnLoader() {
  return <PaperBurnTransition />;
}
