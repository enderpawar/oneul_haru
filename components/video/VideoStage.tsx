"use client";

import { useState } from "react";
import { publicConfig } from "@/lib/publicConfig";

export function VideoStage() {
  const [failed, setFailed] = useState(false);
  const [retryKey, setRetryKey] = useState(0);

  if (!publicConfig.embedUrl) {
    return <VideoFallback message="방송 화면을 준비 중이에요" />;
  }

  if (failed) {
    return (
      <VideoFallback
        message="방송 화면을 다시 불러올게요"
        onRetry={() => {
          setFailed(false);
          setRetryKey((value) => value + 1);
        }}
      />
    );
  }

  return (
    <iframe
      key={retryKey}
      src={publicConfig.embedUrl}
      title="오늘 하루 라이브"
      allow="autoplay; fullscreen; picture-in-picture"
      onError={() => setFailed(true)}
      style={{ width: "100%", height: "100%", border: 0, display: "block" }}
    />
  );
}

function VideoFallback({
  message,
  onRetry,
}: {
  message: string;
  onRetry?: () => void;
}) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 10,
        fontFamily: "var(--font-jua)",
        fontSize: 11,
        color: "rgba(255,255,255,.72)",
        textAlign: "center",
        padding: 16,
      }}
    >
      <span>{message}</span>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          style={{
            border: "1px solid rgba(255,255,255,.42)",
            borderRadius: 999,
            background: "rgba(255,255,255,.12)",
            color: "#fff",
            cursor: "pointer",
            fontFamily: "var(--font-gowun)",
            fontSize: 11,
            fontWeight: 700,
            padding: "6px 12px",
          }}
        >
          다시 시도
        </button>
      )}
    </div>
  );
}
