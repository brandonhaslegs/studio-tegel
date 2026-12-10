"use client";

import Image, { type ImageProps } from "next/image";
import { useEffect, useRef, type ComponentProps } from "react";

export function SiteImage({ className = "", ...props }: ImageProps) {
  // Image visibility must not depend on hydration or a load callback.
  return <Image {...props} className={className} />;
}

export function GalleryImage({ className = "", onLoad, onShape, ...props }: ComponentProps<"img"> & { onShape?: (landscape: boolean) => void }) {
  const image = useRef<HTMLImageElement>(null);
  const reportShape = (img: HTMLImageElement) => { onShape?.(img.naturalWidth > img.naturalHeight * 1.05); };

  // Report the shape even when a cached photo loads before hydration.
  useEffect(() => {
    if (image.current?.complete && image.current.naturalWidth) reportShape(image.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return <div className="relative min-h-48"><img {...props} ref={image} className={className} onLoad={(event) => { reportShape(event.currentTarget); onLoad?.(event); }} /></div>;
}
