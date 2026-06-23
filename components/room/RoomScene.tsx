import { VideoStage } from "@/components/video/VideoStage";
import { TopBar } from "@/components/status/TopBar";
import { StatusCard, type RoomPhase } from "@/components/status/StatusCard";
import type { ConnectionState } from "@/hooks/useBroadcastStatus";
import { Pet } from "./Pet";

export function RoomScene({
  online,
  connectionState,
  playing,
  onPlay,
  studyLabel,
  awayLabel,
}: {
  online: boolean;
  connectionState: ConnectionState;
  playing: boolean;
  onPlay: () => void;
  studyLabel: string;
  awayLabel: string;
}) {
  const reconnecting = connectionState === "reconnecting";
  const phase: RoomPhase = reconnecting
    ? "reconnecting"
    : !online
      ? "offline"
      : playing
        ? "online"
        : "tap";

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        overflow: "hidden",
        background:
          "linear-gradient(180deg,#f8f2eb 0%,#f3ebe2 55%,#eee5db 100%)",
      }}
    >
      <TopBar online={online} studyLabel={studyLabel} awayLabel={awayLabel} />
      <Window online={online} />
      <SillPlant />
      <Shelf />
      <Desk />
      <Lamp online={online} />
      <Mug />
      <Monitor online={online} playing={playing} onPlay={onPlay} />
      {reconnecting && <ReconnectingBadge />}

      <div style={{ position: "absolute", bottom: 140, right: 6, zIndex: 10 }}>
        <Pet awake={online} />
      </div>

      {!online && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            zIndex: 9,
            pointerEvents: "none",
            background:
              "linear-gradient(180deg,rgba(43,37,82,.34),rgba(43,37,82,.5))",
          }}
        />
      )}

      <StatusCard phase={phase} />
    </div>
  );
}

function ReconnectingBadge() {
  return (
    <div
      style={{
        position: "absolute",
        top: 278,
        left: "50%",
        transform: "translateX(-50%)",
        zIndex: 28,
        display: "flex",
        alignItems: "center",
        gap: 7,
        padding: "7px 12px",
        borderRadius: 999,
        background: "rgba(253,251,249,.9)",
        border: "1px solid rgba(60,45,48,.05)",
        boxShadow: "0 8px 18px -12px rgba(60,45,48,.3)",
        color: "#8a7a7d",
        fontSize: 12,
        fontWeight: 700,
        whiteSpace: "nowrap",
      }}
    >
      <span
        aria-hidden
        style={{
          width: 10,
          height: 10,
          border: "2px solid #d6b9b1",
          borderTopColor: "transparent",
          borderRadius: "50%",
          animation: "oh-spin 1.1s linear infinite",
        }}
      />
      연결 확인 중
    </div>
  );
}

function Window({ online }: { online: boolean }) {
  return (
    <div
      style={{
        position: "absolute",
        top: 96,
        left: 24,
        width: 150,
        height: 158,
        border: "9px solid #ffffff",
        borderRadius: 20,
        overflow: "hidden",
        boxShadow: "0 8px 22px -18px rgba(60,45,48,.16)",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: online
            ? "linear-gradient(180deg,#cdbce6 0%,#f2cabf 100%)"
            : "linear-gradient(180deg,#2b2552 0%,#473b6e 70%,#6a5790 100%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: online ? 16 : 18,
          right: online ? 20 : 22,
          width: 36,
          height: 36,
          borderRadius: "50%",
          background: online
            ? "radial-gradient(circle at 40% 38%,#fff3c4,#ffcf8a)"
            : "radial-gradient(circle at 38% 38%,#fdf6e3,#f3e2b0)",
          boxShadow: online
            ? "0 0 20px rgba(255,210,140,.7)"
            : "0 0 18px rgba(253,246,227,.7)",
        }}
      />
      {online ? (
        <>
          <Cloud top={60} left={12} width={48} delay="0s" />
          <Cloud top={96} left={40} width={36} delay=".6s" />
        </>
      ) : (
        <>
          <Star top={40} left={20} />
          <Star top={70} left={48} delay=".6s" />
          <Star top={96} left={28} delay="1s" />
        </>
      )}
      <div style={verticalMuntin} />
      <div style={horizontalMuntin} />
    </div>
  );
}

function Cloud({
  top,
  left,
  width,
  delay,
}: {
  top: number;
  left: number;
  width: number;
  delay: string;
}) {
  return (
    <div
      style={{
        position: "absolute",
        top,
        left,
        width,
        height: Math.round(width / 3),
        background: "#fff",
        borderRadius: 12,
        opacity: 0.8,
        animation: `oh-drift 8s ease-in-out ${delay} infinite alternate`,
      }}
    />
  );
}

function Star({ top, left, delay = "0s" }: { top: number; left: number; delay?: string }) {
  return (
    <div
      style={{
        position: "absolute",
        top,
        left,
        width: 5,
        height: 5,
        borderRadius: "50%",
        background: "#fff",
        animation: `oh-twinkle 2.6s ease-in-out ${delay} infinite`,
      }}
    />
  );
}

function SillPlant() {
  return (
    <div style={{ position: "absolute", top: 236, left: 36, zIndex: 3 }}>
      <div
        style={{
          width: 26,
          height: 20,
          background: "linear-gradient(180deg,#cd9686,#bd8474)",
          borderRadius: "4px 4px 9px 9px",
          position: "relative",
        }}
      >
        <div style={{ position: "absolute", bottom: 16, left: 3, width: 9, height: 20, background: "#9aae93", borderRadius: "50%", transform: "rotate(-18deg)", transformOrigin: "bottom" }} />
        <div style={{ position: "absolute", bottom: 16, left: 11, width: 9, height: 24, background: "#8aa183", borderRadius: "50%", transform: "rotate(4deg)", transformOrigin: "bottom" }} />
        <div style={{ position: "absolute", bottom: 16, right: 2, width: 9, height: 19, background: "#9aae93", borderRadius: "50%", transform: "rotate(20deg)", transformOrigin: "bottom" }} />
      </div>
    </div>
  );
}

function Shelf() {
  return (
    <div style={{ position: "absolute", top: 150, right: 22, width: 114, zIndex: 2 }}>
      <div style={{ display: "flex", alignItems: "flex-end", gap: 5, justifyContent: "flex-end", paddingBottom: 5 }}>
        <Book color="#b3a3bd" height={34} />
        <Book color="#c89a90" height={42} />
        <Book color="#9fb29a" height={30} />
        <Book color="#d4bd8a" height={38} />
        <Plant />
      </div>
      <div
        style={{
          height: 9,
          background: "linear-gradient(180deg,#e9c8a2,#d9b48c)",
          borderRadius: 4,
          boxShadow: "0 3px 8px -6px rgba(80,60,45,.28)",
        }}
      />
    </div>
  );
}

function Book({ color, height }: { color: string; height: number }) {
  return <div style={{ width: 11, height, background: color, borderRadius: 2 }} />;
}

function Plant() {
  return (
    <div
      style={{
        width: 22,
        height: 24,
        marginLeft: 4,
        background: "linear-gradient(180deg,#cd9686,#bd8474)",
        borderRadius: "3px 3px 8px 8px",
        position: "relative",
      }}
    >
      <Leaf left={4} rotate={-14} color="#9aae93" />
      <Leaf right={4} rotate={14} color="#8aa183" />
    </div>
  );
}

function Leaf({
  left,
  right,
  rotate,
  color,
}: {
  left?: number;
  right?: number;
  rotate: number;
  color: string;
}) {
  return (
    <div
      style={{
        position: "absolute",
        bottom: 18,
        left,
        right,
        width: 7,
        height: 16,
        background: color,
        borderRadius: "50%",
        transform: `rotate(${rotate}deg)`,
      }}
    />
  );
}

function Desk() {
  return (
    <div style={{ position: "absolute", left: 0, right: 0, bottom: 124, height: 170, zIndex: 4 }}>
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 16, background: "linear-gradient(180deg,#eccba4,#e0bd92)" }} />
      <div style={{ position: "absolute", top: 16, left: 0, right: 0, bottom: 0, background: "linear-gradient(180deg,#dcb88e,#d2ab80)" }} />
    </div>
  );
}

function Lamp({ online }: { online: boolean }) {
  return (
    <div style={{ position: "absolute", bottom: 140, left: 22, zIndex: 5 }}>
      <div style={{ width: 30, height: 7, background: "#b3a190", borderRadius: 6 }} />
      <div style={{ position: "absolute", bottom: 5, left: 13, width: 5, height: 46, background: "#b3a190", borderRadius: 3, transformOrigin: "bottom", transform: "rotate(14deg)" }} />
      <div style={{ position: "absolute", bottom: 46, left: 8, width: 30, height: 18, background: "linear-gradient(180deg,#c4b3a1,#b3a190)", borderRadius: "14px 14px 4px 4px", transform: "rotate(28deg)" }} />
      {online && (
        <div
          style={{
            position: "absolute",
            bottom: 30,
            left: 14,
            width: 60,
            height: 60,
            background:
              "radial-gradient(circle,rgba(255,224,150,.7),rgba(255,224,150,0) 70%)",
            borderRadius: "50%",
            animation: "oh-glow 4s ease-in-out infinite",
          }}
        />
      )}
    </div>
  );
}

function Mug() {
  return (
    <div style={{ position: "absolute", bottom: 140, left: 92, zIndex: 10 }}>
      <div
        style={{
          width: 24,
          height: 22,
          background: "linear-gradient(180deg,#fff,#f3e7e1)",
          borderRadius: "5px 5px 9px 9px",
          position: "relative",
        }}
      >
        <div style={{ position: "absolute", right: -7, top: 4, width: 9, height: 11, border: "3px solid #fff", borderLeft: "none", borderRadius: "0 8px 8px 0" }} />
        <div style={{ position: "absolute", top: 4, left: 7, fontSize: 8, opacity: 0.6 }}>♨</div>
      </div>
    </div>
  );
}

function Monitor({
  online,
  playing,
  onPlay,
}: {
  online: boolean;
  playing: boolean;
  onPlay: () => void;
}) {
  const showTap = online && !playing;
  return (
    <div style={{ position: "absolute", bottom: 150, left: "50%", transform: "translateX(-50%)", width: 256, zIndex: 7 }}>
      <div
        style={{
          position: "relative",
          width: 256,
          height: 178,
          background: "#ffffff",
          borderRadius: 20,
          padding: 8,
          border: "1px solid rgba(60,45,48,.05)",
          boxShadow: "0 10px 28px -20px rgba(45,35,38,.28)",
        }}
      >
        <div style={{ position: "relative", width: "100%", height: "100%", borderRadius: 11, overflow: "hidden", background: "#241f38" }}>
          {playing && <VideoStage />}
          <div style={{ position: "absolute", left: 0, right: 0, height: "30%", background: "linear-gradient(180deg,rgba(255,255,255,.18),rgba(255,255,255,0))", animation: "oh-scan 5s linear infinite", pointerEvents: "none" }} />

          {online && playing && (
            <div style={{ position: "absolute", top: 6, left: 6, display: "flex", alignItems: "center", gap: 4, background: "rgba(31,27,46,.6)", padding: "3px 7px", borderRadius: 8 }}>
              <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#d86a72", animation: "oh-pulse 1.4s ease-in-out infinite" }} />
              <span style={{ fontFamily: "var(--font-sans)", fontWeight: 700, fontSize: 9, color: "#fff", letterSpacing: ".5px" }}>LIVE</span>
            </div>
          )}

          {showTap && (
            <button
              onClick={onPlay}
              style={{
                position: "absolute",
                inset: 0,
                border: "none",
                background: "rgba(36,31,56,.55)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 7,
                cursor: "pointer",
              }}
            >
              <div style={{ width: 42, height: 42, borderRadius: "50%", background: "rgba(255,255,255,.92)", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 3px 12px rgba(0,0,0,.2)", animation: "oh-breathe 2.2s ease-in-out infinite" }}>
                <div style={{ width: 0, height: 0, borderLeft: "15px solid #c17b6c", borderTop: "9px solid transparent", borderBottom: "9px solid transparent", marginLeft: 4 }} />
              </div>
              <span style={{ fontFamily: "var(--font-serif)", fontSize: 10, color: "#fff", textAlign: "center", lineHeight: 1.4 }}>
                탭하면
                <br />
                같이 있을 수 있어
              </span>
            </button>
          )}
        </div>
      </div>

      <div style={{ width: 48, height: 11, background: "#c9bbab", borderRadius: "0 0 7px 7px", margin: "0 auto" }} />
      <div style={{ width: 84, height: 8, background: "#b3a190", borderRadius: 7, margin: "0 auto" }} />
    </div>
  );
}

const verticalMuntin: React.CSSProperties = {
  position: "absolute",
  top: 0,
  bottom: 0,
  left: "50%",
  width: 7,
  transform: "translateX(-50%)",
  background: "#fff",
};

const horizontalMuntin: React.CSSProperties = {
  position: "absolute",
  left: 0,
  right: 0,
  top: "50%",
  height: 7,
  transform: "translateY(-50%)",
  background: "#fff",
};
