"use client";

import { type CSSProperties, FormEvent, useState } from "react";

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
          "radial-gradient(circle at 50% 26%, rgba(255,246,241,.92), rgba(244,225,217,.72) 36%, rgba(235,204,195,.94) 100%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "flex-start",
        padding: "132px 38px 0",
        textAlign: "center",
      }}
    >
      <Twinkle top={122} left={62} size={11} delay="0s" />
      <Twinkle top={186} right={58} size={8} delay=".5s" />

      <div
        aria-hidden
        style={{
          width: 124,
          height: 124,
          borderRadius: 36,
          background:
            "linear-gradient(145deg, rgba(255,255,255,.94), rgba(255,250,247,.66))",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow:
            "0 26px 46px -28px rgba(106,68,58,.44), inset 0 1px 0 rgba(255,255,255,.9)",
          animation: "oh-float 5s ease-in-out infinite",
          marginBottom: 44,
        }}
      >
        <AppIcon />
      </div>

      <h1
        style={{
          fontFamily: "var(--font-gowun)",
          fontSize: 45,
          fontWeight: 700,
          color: "#43373d",
          margin: "0 0 12px",
          letterSpacing: ".08em",
          whiteSpace: "nowrap",
        }}
      >
        오늘 하루
      </h1>
      <p
        style={{
          fontSize: 16,
          color: "rgba(82,70,76,.62)",
          margin: "0 0 46px",
          fontWeight: 600,
        }}
      >
        우리 둘만의 작은 방
      </p>

      <form
        onSubmit={submit}
        style={{
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "stretch",
        }}
      >
        <div
          style={{
            background:
              "linear-gradient(145deg, rgba(255,255,255,.78), rgba(255,250,248,.58))",
            borderRadius: 28,
            padding: "30px 28px 25px",
            boxShadow:
              "0 24px 48px -34px rgba(94,70,64,.44), inset 0 1px 0 rgba(255,255,255,.8)",
          }}
        >
          <div style={{ fontSize: 26, marginBottom: 16 }} aria-hidden>
            ✉
          </div>
          <label
            htmlFor="invite-token"
            style={{
              display: "block",
              fontSize: 17,
              color: "rgba(76,64,70,.72)",
              lineHeight: 1.62,
              marginBottom: 16,
              fontWeight: 600,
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
              height: 44,
              border: "1px solid rgba(126,93,86,.14)",
              borderRadius: 16,
              background: "rgba(255,255,255,.54)",
              color: "#4d3f45",
              fontFamily: "var(--font-gowun)",
              fontSize: 15,
              outline: "none",
              padding: "0 14px",
              textAlign: "center",
              boxShadow: "inset 0 1px 4px rgba(129,92,85,.07)",
            }}
          />
          <div
            aria-hidden
            style={{
              display: "flex",
              justifyContent: "center",
              gap: 12,
              marginTop: 18,
            }}
          >
            <span style={{ ...pageDot, background: "#cdb4aa" }} />
            <span style={{ ...pageDot, background: "#dfc0b7" }} />
            <span style={{ ...pageDot, background: "#edc4b3" }} />
            <span style={{ ...pageDot, background: "rgba(255,255,255,.86)" }} />
          </div>
        </div>
        <button
          disabled={checking}
          type="submit"
          style={{
            marginTop: 38,
            width: "100%",
            height: 72,
            border: "none",
            borderRadius: 24,
            background: "#c87968",
            color: "#fff",
            fontFamily: "var(--font-gowun)",
            fontWeight: 700,
            fontSize: 21,
            cursor: checking ? "default" : "pointer",
            opacity: checking ? 0.72 : 1,
            boxShadow: "0 18px 28px -20px rgba(160,83,70,.75)",
          }}
        >
          {checking ? "문 여는 중..." : "방으로 들어가기"}
        </button>
        <p
          style={{
            minHeight: 18,
            fontSize: 12,
            color: error ? "#b26455" : "rgba(112,92,98,.45)",
            margin: "22px 0 0",
          }}
        >
          {error || "비공개 링크와 초대 말이 있어야 들어올 수 있어"}
        </p>
      </form>
    </div>
  );
}

function AppIcon() {
  return (
    <div
      style={{
        position: "relative",
        width: 72,
        height: 58,
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 2,
          left: 7,
          width: 58,
          height: 58,
          background: "#d4867b",
          clipPath: "polygon(50% 0%, 100% 45%, 0% 45%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 18,
          bottom: 0,
          width: 38,
          height: 34,
          borderRadius: "0 0 10px 10px",
          background: "#ffe5ee",
          boxShadow: "0 10px 20px -16px rgba(176,80,100,.5)",
        }}
      >
        <span
          aria-hidden
          style={{
            position: "absolute",
            top: 8,
            left: 0,
            right: 0,
            color: "#ff5d9a",
            fontSize: 19,
            lineHeight: 1,
            textShadow: "0 2px 8px rgba(255,93,154,.45)",
          }}
        >
          ♥
        </span>
      </div>
    </div>
  );
}

const pageDot: CSSProperties = {
  width: 13,
  height: 13,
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
