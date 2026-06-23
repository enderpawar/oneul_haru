import Image from "next/image";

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
        <Image
          src="/sprout.png"
          alt=""
          width={26}
          height={20}
          style={{ width: 26, height: "auto", display: "block", flex: "none" }}
        />
        <span
          style={{
            fontFamily: "var(--font-serif)",
            fontSize: 15,
            color: "#3f3036",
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
            background: "rgba(255,255,255,.78)",
            border: "1px solid rgba(60,45,48,.05)",
            padding: "5px 11px",
            borderRadius: 999,
            whiteSpace: "nowrap",
            flex: "none",
          }}
        >
          <span
            style={{
              width: 6,
              height: 6,
              borderRadius: "50%",
              background: "#d86a72",
              animation: "oh-pulse 1.4s ease-in-out infinite",
            }}
          />
          <span
            style={{
              fontFamily: "var(--font-sans)",
              fontWeight: 700,
              fontSize: 11,
              color: "#3f3036",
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
            background: "rgba(60,45,48,.1)",
            padding: "5px 11px",
            borderRadius: 999,
          }}
        >
          <span style={{ fontSize: 11 }} aria-hidden>
            🌙
          </span>
          <span style={{ fontSize: 11, color: "#3f3036" }}>{awayLabel}</span>
        </div>
      )}
    </div>
  );
}
