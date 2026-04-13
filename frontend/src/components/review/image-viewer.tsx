"use client";

import { ImageIcon } from "lucide-react";

interface ImageViewerProps {
  imagePath: string;
}

export function ImageViewer({ imagePath }: ImageViewerProps) {
  return (
    <div className="border rounded-xl p-4 bg-card h-full">
      <h3 className="text-sm font-semibold mb-3 text-muted-foreground uppercase tracking-wider">
        Medical Image
      </h3>
      <div className="aspect-square rounded-lg bg-muted flex items-center justify-center overflow-hidden">
        {imagePath ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={`/api/uploads/${imagePath.split("/").pop()}`}
            alt="Medical scan"
            className="w-full h-full object-contain"
          />
        ) : (
          <div className="text-center text-muted-foreground">
            <ImageIcon className="w-12 h-12 mx-auto mb-2" />
            <p className="text-sm">No image available</p>
          </div>
        )}
      </div>
    </div>
  );
}
