"use client";

import { useSyncExternalStore } from "react";
import { NextStudio } from "next-sanity/studio";
import config from "@/sanity.config";

const emptySubscribe = () => () => {};

export default function StudioClient() {
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  if (!mounted) {
    return (
      <div className="min-h-screen w-full flex items-center justify-center bg-[#101112] text-white font-mono text-xs uppercase tracking-wider">
        Loading Sanity Studio...
      </div>
    );
  }

  return <NextStudio config={config} />;
}
