export function LoadingScreen() {
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        background: "linear-gradient(170deg,#efe6dd,#f1dad1)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 22,
        padding: "0 44px",
      }}
    >
      <div style={{ width: "100%" }}>
        <p
          style={{
            fontFamily: "var(--font-serif)",
            fontSize: 18,
            color: "#3f3036",
            margin: "0 0 10px",
            whiteSpace: "nowrap",
          }}
        >
          방을 따뜻하게 데우는 중...
        </p>
        <div
          style={{
            width: "100%",
            height: 12,
            borderRadius: 999,
            background: "rgba(243,168,160,.18)",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              width: "6%",
              height: "100%",
              borderRadius: 999,
              background: "#f3a8a0",
              animation: "oh-load 2.1s cubic-bezier(.22,1,.36,1) forwards",
            }}
          />
        </div>
        <p
          style={{
            fontSize: 13,
            color: "#8a7a7d",
            margin: "12px 0 0",
            textAlign: "center",
          }}
        >
          잠깐만 기다려줘
        </p>
      </div>
    </div>
  );
}
