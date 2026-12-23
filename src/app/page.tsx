"use client";

import React, { useState } from "react";
import CardTunnelHero from "@/components/CardTunnelHero";
import LookbookSections from "@/components/LookbookSections";

export default function HomePage() {
  const [tunnelTargetLookId, setTunnelTargetLookId] = useState<string | null>(null);
  const [pageTargetLookId, setPageTargetLookId] = useState<string | null>(null);

  return (
    <main className="min-h-svh bg-[#faf6f0] text-[#3b2322]">
      <CardTunnelHero
        selectedLookId={tunnelTargetLookId}
        onSelectLookForPage={(id) => setPageTargetLookId(id)}
      />
      <LookbookSections
        externalLookId={pageTargetLookId}
        onOpenInTunnel={(id) => {
          setTunnelTargetLookId(null);
          setTimeout(() => setTunnelTargetLookId(id), 10);
        }}
      />
    </main>
  );
}
