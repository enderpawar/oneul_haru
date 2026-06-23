import Image from "next/image";

export function Pet({ awake }: { awake: boolean }) {
  return (
    <div style={{ position: "relative" }}>
      {awake ? (
        <span
          aria-hidden
          style={{
            position: "absolute",
            top: -12,
            right: -4,
            fontSize: 14,
            zIndex: 2,
            animation: "oh-heart 3.2s ease-in-out infinite",
          }}
        >
          🤍
        </span>
      ) : (
        <>
          <span
            aria-hidden
            style={{
              position: "absolute",
              top: -10,
              right: -2,
              fontFamily: "var(--font-serif)",
              fontSize: 15,
              color: "#bcaeb0",
              zIndex: 2,
              animation: "oh-zzz 3s ease-in-out infinite",
            }}
          >
            z
          </span>
          <span
            aria-hidden
            style={{
              position: "absolute",
              top: -1,
              right: 8,
              fontFamily: "var(--font-serif)",
              fontSize: 11,
              color: "#cfc4c5",
              zIndex: 2,
              animation: "oh-zzz 3s ease-in-out 1.2s infinite",
            }}
          >
            z
          </span>
        </>
      )}
      <Image
        src="/pot.png"
        alt=""
        width={58}
        height={74}
        style={{
          width: 58,
          height: "auto",
          display: "block",
          filter: "drop-shadow(0 8px 12px rgba(60,45,48,.14))",
          animation: awake ? "oh-float-sm 3.2s ease-in-out infinite" : "none",
        }}
      />
    </div>
  );
}
