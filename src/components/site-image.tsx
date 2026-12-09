"use client";

import Image, { type ImageProps } from "next/image";
import { useEffect, useRef, useState, type ComponentProps } from "react";

export function SiteImage({ className = "", ...props }: ImageProps) {
  const [loaded, setLoaded] = useState(false);

  return <><span aria-hidden="true" className={`image-skeleton absolute inset-0 ${loaded ? "hidden" : ""}`} /><Image {...props} className={`${className} ${loaded ? "" : "invisible"}`} onLoad={() => setLoaded(true)} /></>;
}

export function GalleryImage({ className = "", onLoad, onShape, ...props }: ComponentProps<"img"> & { onShape?: (landscape: boolean) => void }) {
  const [loaded, setLoaded] = useState(false);
  const image = useRef<HTMLImageElement>(null);
  const show = (img: HTMLImageElement) => { setLoaded(true); onShape?.(img.naturalWidth > img.naturalHeight * 1.05); };

  // A cached photo can finish loading before React is ready to hear its load event (reload,
  // revisit). Without this check it would stay hidden behind the placeholder for good.
  useEffect(() => {
    if (image.current?.complete && image.current.naturalWidth) show(image.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return <div className="relative min-h-48">{!loaded && <span aria-hidden="true" className="image-skeleton absolute inset-0" />}<img {...props} ref={image} className={`${className} ${loaded ? "" : "invisible"}`} onLoad={(event) => { show(event.currentTarget); onLoad?.(event); }} /></div>;
}
