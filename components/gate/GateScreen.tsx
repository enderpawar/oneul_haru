"use client";

import { type CSSProperties, FormEvent, useState } from "react";
import Image from "next/image";

export function GateScreen({ onEnter }: { onEnter: () => void }) {
  const [token, setToken] = useState("");
  const [checking, setChecking] = useState(false);
  const [error, setError] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setChecking(true);
    setError("");

    try {
      const res = await fetch("/api/invite", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token }),
      });

      if (!res.ok) {
        setError("초대 말이 맞지 않아요");
        return;
      }

      onEnter();
    } catch {
      setError("잠시만요. 문이 잘 안 열려요.");
    } finally {
      setChecking(false);
    }
  }

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        background:
          "linear-gradient(168deg,#f1e8df 0%,#eedcd5 55%,#ecd2cd 100%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "0 30px",
        textAlign: "center",
      }}
    >
      <Twinkle top={108} left={42} size={14} delay="0s" />
      <Twinkle top={168} right={50} size={9} delay=".5s" />

      <div
        style={{
          height: 88,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          animation: "oh-float 5s ease-in-out infinite",
        }}
      >
        <Image
          src="/sprout.png"
          alt=""
          width={80}
          height={62}
          priority
          style={{ width: 80, height: "auto", display: "block" }}
        />
      </div>

      <h1
        style={{
          fontFamily: "var(--font-serif)",
          fontSize: 38,
          fontWeight: 700,
          color: "#3f3036",
          margin: "26px 0 4px",
          letterSpacing: "1px",
          whiteSpace: "nowrap",
        }}
      >
        오늘 하루
      </h1>
      <p
        style={{
          fontSize: 14,
          color: "#8a7a7d",
          margin: "0 0 26px",
          whiteSpace: "nowrap",
        }}
      >
        우리 둘만의 작은 방
      </p>

      <form onSubmit={submit} style={{ width: "100%" }}>
        <div
          style={{
            background: "rgba(255,255,255,.7)",
            border: "1px solid rgba(60,45,48,.05)",
            borderRadius: 20,
            padding: "18px 22px",
            width: "100%",
            boxShadow: "0 8px 26px -20px rgba(60,45,48,.18)",
          }}
        >
          <div style={{ fontSize: 24, marginBottom: 6 }} aria-hidden>
            🔒
          </div>
          <label
            htmlFor="invite-token"
            style={{
              display: "block",
              fontSize: 13,
              color: "#6b5a5e",
              margin: 0,
              lineHeight: 1.6,
            }}
          >
            초대받은 사람만
            <br />
            들어올 수 있는 방이에요
          </label>
          <input
            id="invite-token"
            value={token}
            onChange={(event) => setToken(event.target.value)}
            placeholder="초대 말"
            autoComplete="one-time-code"
            style={{
              width: "100%",
              height: 42,
              marginTop: 14,
              border: "1px solid rgba(60,45,48,.08)",
              borderRadius: 14,
              background: "rgba(255,255,255,.6)",
              color: "#4d3f45",
              fontFamily: "var(--font-sans)",
              fontSize: 14,
              outline: "none",
              padding: "0 14px",
              textAlign: "center",
            }}
          />
          <div
            aria-hidden
            style={{
              display: "flex",
              justifyContent: "center",
              gap: 10,
              marginTop: 14,
            }}
          >
            <span style={{ ...pageDot, background: "#c9b0a8" }} />
            <span style={{ ...pageDot, background: "#dcc1bb" }} />
            <span style={{ ...pageDot, background: "#e8c2b4" }} />
            <span style={{ ...pageDot, background: "rgba(255,255,255,.7)" }} />
          </div>
        </div>

        <button
          disabled={checking}
          type="submit"
          style={{
            marginTop: 24,
            width: "100%",
            padding: 16,
            border: "none",
            borderRadius: 20,
            background: "#c17b6c",
            color: "#fff",
            fontFamily: "var(--font-serif)",
            fontSize: 17,
            cursor: checking ? "default" : "pointer",
            opacity: checking ? 0.72 : 1,
            boxShadow: "0 10px 22px -16px rgba(150,85,72,.4)",
          }}
        >
          {checking ? "문 여는 중..." : "내 방으로 들어가기 →"}
        </button>

        <p
          style={{
            minHeight: 16,
            fontSize: 11,
            color: error ? "#b26455" : "#9a8a8d",
            margin: "18px 0 0",
          }}
        >
          {error || "🤍 비공개 링크 · 너만 들어올 수 있어"}
        </p>
      </form>
    </div>
  );
}

const pageDot: CSSProperties = {
  width: 11,
  height: 11,
  borderRadius: "50%",
};

function Twinkle({
  top,
  left,
  right,
  size,
  delay,
}: {
  top: number;
  left?: number;
  right?: number;
  size: number;
  delay: string;
}) {
  return (
    <div
      style={{
        position: "absolute",
        top,
        left,
        right,
        width: size,
        height: size,
        borderRadius: "50%",
        background: "#fff",
        opacity: 0.6,
        animation: `oh-twinkle 3s ease-in-out ${delay} infinite`,
      }}
    />
  );
}
