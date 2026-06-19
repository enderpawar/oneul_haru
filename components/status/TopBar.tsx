export function TopBar({
  online,
  studyLabel,
  awayLabel,
}: {
  online: boolean;
  studyLabel: string;
  awayLabel: string;
}) {
  return (
    <div
      style={{
        position: "absolute",
        top: 56,
        left: 0,
        right: 0,
        zIndex: 30,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 18px",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 8, flex: "none" }}>
        <div
          aria-hidden
          style={{
            width: 30,
            height: 30,
            borderRadius: 11,
            background: "rgba(255,255,255,.7)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 4px 10px -4px rgba(120,90,160,.4)",
            flex: "none",
            fontSize: 15,
          }}
        >
          ⌂
        </div>
        <span
          style={{
            fontFamily: "var(--font-jua)",
            fontSize: 15,
            color: "#5a4a78",
            whiteSpace: "nowrap",
          }}
        >
          오늘 하루
        </span>
      </div>

      {online ? (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 5,
            background: "rgba(255,255,255,.7)",
            padding: "5px 11px",
            borderRadius: 999,
            boxShadow: "0 4px 10px -5px rgba(120,90,160,.4)",
            whiteSpace: "nowrap",
            flex: "none",
          }}
        >
          <span
            style={{
              width: 6,
              height: 6,
              borderRadius: "50%",
              background: "#ff5d7a",
              animation: "oh-pulse 1.4s ease-in-out infinite",
            }}
          />
          <span
            style={{
              fontFamily: "var(--font-quicksand)",
              fontWeight: 700,
              fontSize: 11,
              color: "#5a4a78",
            }}
          >
            {studyLabel}
          </span>
        </div>
      ) : (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 5,
            background: "rgba(91,75,128,.14)",
            padding: "5px 11px",
            borderRadius: 999,
          }}
        >
          <span style={{ fontSize: 11 }} aria-hidden>
            ☾
          </span>
          <span style={{ fontSize: 11, color: "#5a4a78" }}>{awayLabel}</span>
        </div>
      )}
    </div>
  );
}
