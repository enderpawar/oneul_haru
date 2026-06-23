export type RoomPhase = "online" | "tap" | "offline" | "reconnecting";

const COPY: Record<
  RoomPhase,
  { icon: string; bg: string; title: string; sub: string }
> = {
  online: {
    icon: "✏️",
    bg: "linear-gradient(135deg,#e6d6ce,#f0ddd2)",
    title: "지금 공부하고 있어요",
    sub: "같이 있는 기분이면 좋겠어 🤍",
  },
  tap: {
    icon: "👆",
    bg: "linear-gradient(135deg,#e6d6ce,#f0ddd2)",
    title: "화면을 한 번 눌러줘",
    sub: "소리 없이 살며시 시작돼요",
  },
  offline: {
    icon: "🌙",
    bg: "linear-gradient(135deg,#d0c4d2,#e2d4dc)",
    title: "잠시 자리 비웠어요",
    sub: "금방 돌아올게, 조금만 기다려줘",
  },
  reconnecting: {
    icon: "🔄",
    bg: "linear-gradient(135deg,#e0d2cc,#ecd9d2)",
    title: "연결을 다시 확인하고 있어요",
    sub: "방송이 끊긴 건지 잠깐 살펴볼게요",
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
        background: "#fdfbf9",
        borderRadius: "26px 26px 0 0",
        padding: "20px 22px 30px",
        borderTop: "1px solid rgba(60,45,48,.05)",
        boxShadow: "0 -1px 0 rgba(60,45,48,.06)",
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
              fontFamily: "var(--font-serif)",
              fontSize: 16,
              color: "#3f3036",
              margin: "0 0 2px",
            }}
          >
            {title}
          </p>
          <p style={{ fontSize: 12, color: "#9a8a8d", margin: 0 }}>{sub}</p>
        </div>
      </div>

      {(phase === "online" || phase === "reconnecting") && (
        <div
          style={{
            marginTop: 14,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 7,
            background: "#f4ede6",
            borderRadius: 14,
            padding: 9,
          }}
        >
          <span style={{ fontSize: 12 }} aria-hidden>
            {phase === "online" ? "🫶" : "↻"}
          </span>
          <span
            style={{ fontSize: 12, color: "#8a7a7d", whiteSpace: "nowrap" }}
          >
            {phase === "online"
              ? "지금, 우리 둘이 같이 있어요"
              : "잠깐만 기다려줘. 곧 다시 확인할게요"}
          </span>
        </div>
      )}
    </div>
  );
}
