export type RoomPhase = "online" | "tap" | "offline";

const COPY: Record<
  RoomPhase,
  { icon: string; bg: string; title: string; sub: string }
> = {
  online: {
    icon: "♥",
    bg: "linear-gradient(135deg,#cdb8f2,#ffd0c2)",
    title: "지금 공부하고 있어요",
    sub: "같이 있는 기분이면 충분해요",
  },
  tap: {
    icon: "▶",
    bg: "linear-gradient(135deg,#cdb8f2,#ffd0c2)",
    title: "화면을 한 번 눌러줘",
    sub: "소리 없이 조용히 시작할게요",
  },
  offline: {
    icon: "☾",
    bg: "linear-gradient(135deg,#b6a8e0,#d9b8e8)",
    title: "잠시 자리 비웠어요",
    sub: "곧 돌아올게요. 조금만 기다려줘",
  },
};

export function StatusCard({ phase }: { phase: RoomPhase }) {
  const { icon, bg, title, sub } = COPY[phase];
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 30,
        background: "#fffaf6",
        borderRadius: "26px 26px 0 0",
        padding: "20px 22px 30px",
        boxShadow: "0 -8px 22px -12px rgba(120,90,160,.3)",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <div
          aria-hidden
          style={{
            width: 42,
            height: 42,
            borderRadius: 14,
            background: bg,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 20,
            flex: "none",
          }}
        >
          {icon}
        </div>
        <div style={{ flex: 1 }}>
          <p
            style={{
              fontFamily: "var(--font-jua)",
              fontSize: 16,
              color: "#5a4a78",
              margin: "0 0 2px",
            }}
          >
            {title}
          </p>
          <p style={{ fontSize: 12, color: "#8b7aab", margin: 0 }}>{sub}</p>
        </div>
      </div>

      {phase === "online" && (
        <div
          style={{
            marginTop: 14,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 7,
            background: "#f6eefc",
            borderRadius: 14,
            padding: 9,
          }}
        >
          <span style={{ fontSize: 12 }} aria-hidden>
            ♥
          </span>
          <span style={{ fontSize: 12, color: "#7a6a96" }}>
            지금 우리 둘이 같이 있어요
          </span>
        </div>
      )}
    </div>
  );
}
