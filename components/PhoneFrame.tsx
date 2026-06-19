import type { CSSProperties, ReactNode } from "react";

const ink = "#4e4348";
const frameInk = "#1d192d";

export function PhoneFrame({ children }: { children: ReactNode }) {
  return (
    <div
      style={{
        position: "relative",
        width:
          "min(390px, calc(100vw - 30px), calc((100dvh - 58px) * 390 / 844))",
        aspectRatio: "390 / 844",
        background: frameInk,
        borderRadius: 58,
        padding: 12,
        boxShadow:
          "0 34px 90px -28px rgba(48,43,36,.55), 0 18px 54px -40px rgba(0,0,0,.8)",
      }}
    >
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          borderRadius: 45,
          overflow: "hidden",
          background: "#f3ddd4",
        }}
      >
        {children}

        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 64,
            zIndex: 60,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "20px 34px 0",
            pointerEvents: "none",
          }}
        >
          <span
            style={{
              fontFamily: "var(--font-quicksand)",
              fontWeight: 700,
              fontSize: 15,
              color: ink,
            }}
          >
            9:41
          </span>
          <div style={{ display: "flex", gap: 7, alignItems: "center", color: ink }}>
            <span style={{ display: "flex", gap: 4 }} aria-hidden>
              <span style={statusDot} />
              <span style={statusDot} />
              <span style={statusDot} />
            </span>
            <span style={signalBars} aria-hidden>
              <span style={{ ...signalBar, height: 6 }} />
              <span style={{ ...signalBar, height: 9 }} />
              <span style={{ ...signalBar, height: 12 }} />
            </span>
            <span style={batteryShell}>
              <span style={batteryFill} />
            </span>
          </div>
        </div>

        <div
          style={{
            position: "absolute",
            top: 18,
            left: "50%",
            transform: "translateX(-50%)",
            width: 118,
            height: 31,
            background: frameInk,
            borderRadius: 20,
            zIndex: 61,
            pointerEvents: "none",
          }}
        />

        <div
          style={{
            position: "absolute",
            bottom: 13,
            left: "50%",
            transform: "translateX(-50%)",
            width: 118,
            height: 5,
            borderRadius: 3,
            background: "rgba(78,67,72,.28)",
            zIndex: 70,
            pointerEvents: "none",
          }}
        />
      </div>
    </div>
  );
}

const statusDot: CSSProperties = {
  width: 9,
  height: 9,
  borderRadius: "50%",
  background: "#5f5057",
  opacity: 0.95,
};

const signalBars: CSSProperties = {
  display: "grid",
  gridTemplateColumns: "repeat(3, 3px)",
  alignItems: "end",
  gap: 2,
  width: 14,
  height: 14,
  color: "#5a9af5",
};

const signalBar: CSSProperties = {
  display: "block",
  width: 3,
  borderRadius: 1,
  background: "#5a9af5",
};

const batteryShell: CSSProperties = {
  display: "inline-block",
  width: 24,
  height: 12,
  border: `1.7px solid ${ink}`,
  borderRadius: 4,
  position: "relative",
};

const batteryFill: CSSProperties = {
  position: "absolute",
  inset: "2px 5px 2px 2px",
  background: "#7c6e72",
  borderRadius: 2,
};
