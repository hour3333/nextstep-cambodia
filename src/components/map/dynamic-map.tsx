"use client";
import dynamic from "next/dynamic";

/** Leaflet touches `window`, so it is only ever rendered on the client. */
export const DynamicLeafletMap = dynamic(() => import("./leaflet-map"), {
  ssr: false,
  loading: () => <div className="h-full w-full animate-pulse rounded-[inherit] bg-surface-muted" />,
});
