import { VideoStage } from "@/components/video/VideoStage";
import { TopBar } from "@/components/status/TopBar";
import { StatusCard, type RoomPhase } from "@/components/status/StatusCard";
import { Pet } from "./Pet";

export function RoomScene({
  online,
  playing,
  onPlay,
  studyLabel,
  awayLabel,
}: {
  online: boolean;
  playing: boolean;
  onPlay: () => void;
  studyLabel: string;
  awayLabel: string;
}) {
  const phase: RoomPhase = !online ? "offline" : playing ? "online" : "tap";

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        overflow: "hidden",
        background: online
          ? "linear-gradient(180deg,#fbeef9 0%,#f3e6ff 55%,#efe0fb 100%)"
          : "linear-gradient(180deg,#d7cff0 0%,#b8a8dd 58%,#9583c5 100%)",
      }}
    >
      <TopBar online={online} studyLabel={studyLabel} awayLabel={awayLabel} />
      <Window online={online} />
      <Shelf />
      <Desk />
      <Lamp online={online} />
      <Mug />
      <Monitor online={online} playing={playing} onPlay={onPlay} />

      <div style={{ position: "absolute", bottom: 138, right: 18, zIndex: 10 }}>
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
              "linear-gradient(180deg,rgba(43,37,82,.28),rgba(43,37,82,.46))",
          }}
        />
      )}

      <StatusCard phase={phase} />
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
        boxShadow: "0 12px 26px -14px rgba(140,110,180,.5)",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: online
            ? "linear-gradient(180deg,#bda4ee 0%,#f6c9bf 100%)"
            : "linear-gradient(180deg,#2b2552 0%,#473b6e 70%,#6a5790 100%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: 18,
          right: 22,
          width: 34,
          height: 34,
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
          <Cloud top={62} left={12} width={48} delay="0s" />
          <Cloud top={96} left={40} width={36} delay=".6s" />
        </>
      ) : (
        <>
          <Star top={42} left={20} />
          <Star top={72} left={48} delay=".6s" />
          <Star top={98} left={28} delay="1s" />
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

function Shelf() {
  return (
    <div style={{ position: "absolute", top: 150, right: 22, width: 114, zIndex: 2 }}>
      <div style={{ display: "flex", alignItems: "flex-end", gap: 5, justifyContent: "flex-end", paddingBottom: 5 }}>
        <Book color="#c9a8e8" height={34} />
        <Book color="#ff9eb1" height={42} />
        <Book color="#9ed6a8" height={30} />
        <Book color="#ffcf8a" height={38} />
        <Plant />
      </div>
      <div
        style={{
          height: 9,
          background: "linear-gradient(180deg,#e9c8a2,#d9b48c)",
          borderRadius: 4,
          boxShadow: "0 4px 8px -3px rgba(140,110,80,.4)",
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
        background: "linear-gradient(180deg,#e9a6c4,#d98ab0)",
        borderRadius: "3px 3px 8px 8px",
        position: "relative",
      }}
    >
      <Leaf left={4} rotate={-14} color="#9ed6a8" />
      <Leaf right={4} rotate={14} color="#88ca96" />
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
      <div style={{ width: 30, height: 7, background: "#b98fd4", borderRadius: 6 }} />
      <div style={{ position: "absolute", bottom: 5, left: 13, width: 5, height: 46, background: "#b98fd4", borderRadius: 3, transformOrigin: "bottom", transform: "rotate(14deg)" }} />
      <div style={{ position: "absolute", bottom: 46, left: 8, width: 30, height: 18, background: "linear-gradient(180deg,#caa6ea,#b98fd4)", borderRadius: "14px 14px 4px 4px", transform: "rotate(28deg)" }} />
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
          background: "linear-gradient(180deg,#fff,#ffe6ef)",
          borderRadius: "5px 5px 9px 9px",
          position: "relative",
          boxShadow: "0 3px 6px -2px rgba(140,110,80,.4)",
        }}
      >
        <div style={{ position: "absolute", right: -7, top: 4, width: 9, height: 11, border: "3px solid #fff", borderLeft: "none", borderRadius: "0 8px 8px 0" }} />
        <div style={{ position: "absolute", top: 4, left: 7, fontSize: 8, opacity: 0.6 }}>♥</div>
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
          boxShadow: "0 14px 26px -12px rgba(120,90,160,.55)",
        }}
      >
        <div style={{ position: "relative", width: "100%", height: "100%", borderRadius: 11, overflow: "hidden", background: "#241f38" }}>
          {playing && <VideoStage />}
          <div style={{ position: "absolute", left: 0, right: 0, height: "30%", background: "linear-gradient(180deg,rgba(255,255,255,.18),rgba(255,255,255,0))", animation: "oh-scan 5s linear infinite", pointerEvents: "none" }} />

          {online && playing && (
            <div style={{ position: "absolute", top: 6, left: 6, display: "flex", alignItems: "center", gap: 4, background: "rgba(31,27,46,.6)", padding: "3px 7px", borderRadius: 8 }}>
              <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#ff5d7a", animation: "oh-pulse 1.4s ease-in-out infinite" }} />
              <span style={{ fontFamily: "var(--font-quicksand)", fontWeight: 700, fontSize: 9, color: "#fff", letterSpacing: ".5px" }}>LIVE</span>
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
              <div style={{ width: 42, height: 42, borderRadius: "50%", background: "rgba(255,255,255,.92)", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 4px 14px rgba(0,0,0,.3)", animation: "oh-breathe 2.2s ease-in-out infinite" }}>
                <div style={{ width: 0, height: 0, borderLeft: "15px solid #a98fe0", borderTop: "9px solid transparent", borderBottom: "9px solid transparent", marginLeft: 4 }} />
              </div>
              <span style={{ fontFamily: "var(--font-jua)", fontSize: 10, color: "#fff", textAlign: "center", lineHeight: 1.4 }}>
                눌러주면
                <br />
                같이 있을 수 있어
              </span>
            </button>
          )}
        </div>
      </div>

      <div style={{ width: 48, height: 11, background: "#cdb0e4", borderRadius: "0 0 7px 7px", margin: "0 auto" }} />
      <div style={{ width: 84, height: 8, background: "#b98fd4", borderRadius: 7, margin: "0 auto" }} />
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
