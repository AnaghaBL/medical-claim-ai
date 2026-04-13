"use client";

import { Flame } from "lucide-react";

interface HeatmapOverlayProps {
  heatmapBase64: string | null | undefined;
}

export function HeatmapOverlay({ heatmapBase64 }: HeatmapOverlayProps) {
  return (
    <div className="border rounded-xl p-4 bg-card h-full">
      <h3 className="text-sm font-semibold mb-3 text-muted-foreground uppercase tracking-wider">
        Grad-CAM Heatmap
      </h3>
      <div className="aspect-square rounded-lg bg-muted flex items-center justify-center overflow-hidden">
        {heatmapBase64 ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={`data:image/png;base64,${heatmapBase64}`}
            alt="Heatmap overlay"
            className="w-full h-full object-contain"
          />
        ) : (
          <div className="text-center text-muted-foreground">
            <Flame className="w-12 h-12 mx-auto mb-2" />
            <p className="text-sm">No heatmap generated</p>
          </div>
        )}
      </div>
    </div>
  );
}
