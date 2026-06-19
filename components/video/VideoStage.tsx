"use client";

import { publicConfig } from "@/lib/publicConfig";

export function VideoStage() {
  if (!publicConfig.embedUrl) {
    return (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "var(--font-jua)",
          fontSize: 11,
          color: "rgba(255,255,255,.72)",
          textAlign: "center",
          padding: 16,
        }}
      >
        방송 준비 중이에요
      </div>
    );
  }

  return (
    <iframe
      src={publicConfig.embedUrl}
      title="오늘 하루 라이브"
      allow="autoplay; fullscreen; picture-in-picture"
      style={{ width: "100%", height: "100%", border: 0, display: "block" }}
    />
  );
}
