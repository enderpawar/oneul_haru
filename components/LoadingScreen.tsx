export function LoadingScreen() {
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        background:
          "radial-gradient(circle at 50% 30%, rgba(255,246,241,.92), rgba(244,225,217,.72) 38%, rgba(235,204,195,.94) 100%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 24,
      }}
    >
      <div style={{ position: "relative", animation: "oh-float 3.5s ease-in-out infinite" }}>
        <div style={{ ...ear, top: -26, left: 20, transform: "rotate(-17deg)" }}>
          <div style={earInner} />
        </div>
        <div style={{ ...ear, top: -26, right: 20, transform: "rotate(17deg)" }}>
          <div style={earInner} />
        </div>
        <div style={{ ...arm, left: -9, transform: "rotate(22deg)" }} />
        <div style={{ ...arm, right: -9, transform: "rotate(-22deg)" }} />
        <div
          style={{
            width: 84,
            height: 80,
            background: "linear-gradient(160deg,#fff,#f3e6ff)",
            borderRadius: "50% 50% 46% 46%",
            boxShadow: "0 14px 28px -10px rgba(140,110,180,.5)",
            position: "relative",
            zIndex: 2,
          }}
        >
          <div style={{ ...eye, top: 34, left: 22 }}>
            <div style={eyeShine} />
          </div>
          <div style={{ ...eye, top: 34, right: 22 }}>
            <div style={eyeShine} />
          </div>
          <div style={{ ...blush, top: 46, left: 14 }} />
          <div style={{ ...blush, top: 46, right: 14 }} />
          <div style={mouth} />
        </div>
      </div>

      <div style={{ display: "flex", gap: 8 }}>
        <span style={{ ...dot, background: "#a98fe0" }} />
        <span style={{ ...dot, background: "#d49ad0", animationDelay: ".2s" }} />
        <span style={{ ...dot, background: "#ff9eb1", animationDelay: ".4s" }} />
      </div>

      <div style={{ textAlign: "center" }}>
        <p
          style={{
            fontFamily: "var(--font-jua)",
            fontSize: 18,
            color: "#5a4a78",
            margin: "0 0 4px",
            whiteSpace: "nowrap",
          }}
        >
          방을 따뜻하게 데우는 중...
        </p>
        <p style={{ fontSize: 13, color: "#7a6a96", margin: 0 }}>
          조금만 기다려줘
        </p>
      </div>
    </div>
  );
}

const ear: React.CSSProperties = {
  position: "absolute",
  width: 22,
  height: 46,
  background: "linear-gradient(180deg,#fff,#efe1fb)",
  borderRadius: "50% 50% 48% 48%",
  zIndex: 1,
  boxShadow: "0 5px 10px -5px rgba(140,110,180,.4)",
};

const earInner: React.CSSProperties = {
  position: "absolute",
  bottom: 8,
  left: "50%",
  transform: "translateX(-50%)",
  width: 9,
  height: 24,
  background: "#ffc4d4",
  borderRadius: "50%",
  opacity: 0.8,
};

const arm: React.CSSProperties = {
  position: "absolute",
  bottom: 22,
  width: 22,
  height: 16,
  background: "linear-gradient(180deg,#fff,#f0e3fb)",
  borderRadius: "50%",
  zIndex: 3,
};

const eye: React.CSSProperties = {
  position: "absolute",
  width: 9,
  height: 13,
  background: "#5a4a78",
  borderRadius: "50%",
};

const eyeShine: React.CSSProperties = {
  position: "absolute",
  top: 2,
  right: 1,
  width: 3.5,
  height: 3.5,
  background: "#fff",
  borderRadius: "50%",
};

const blush: React.CSSProperties = {
  position: "absolute",
  width: 11,
  height: 7,
  background: "#ffb9c8",
  borderRadius: "50%",
  opacity: 0.8,
};

const mouth: React.CSSProperties = {
  position: "absolute",
  top: 48,
  left: "50%",
  transform: "translateX(-50%)",
  width: 11,
  height: 7,
  border: "2px solid #5a4a78",
  borderTop: "none",
  borderRadius: "0 0 11px 11px",
};

const dot: React.CSSProperties = {
  width: 10,
  height: 10,
  borderRadius: "50%",
  animation: "oh-bounce 1.2s ease-in-out infinite",
};
