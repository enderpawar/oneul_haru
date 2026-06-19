export function Pet({ awake }: { awake: boolean }) {
  return awake ? <AwakePet /> : <SleepingPet />;
}

function AwakePet() {
  return (
    <div style={{ position: "relative", animation: "oh-float-sm 3.2s ease-in-out infinite" }}>
      <div style={{ position: "absolute", top: -26, right: -10, fontSize: 14, animation: "oh-heart 3s ease-in-out infinite" }}>
        ♥
      </div>
      <div style={{ ...ear, top: -18, left: 6, transform: "rotate(-18deg)" }}>
        <div style={earInner} />
      </div>
      <div style={{ ...ear, top: -18, right: 6, transform: "rotate(18deg)" }}>
        <div style={earInner} />
      </div>
      <div style={{ ...arm, left: -7, transform: "rotate(22deg)" }} />
      <div style={{ ...arm, right: -7, transform: "rotate(-22deg)" }} />
      <div style={{ ...foot, left: 11 }} />
      <div style={{ ...foot, right: 11 }} />
      <div
        style={{
          width: 56,
          height: 52,
          background: "linear-gradient(160deg,#fff,#f4e7ff)",
          borderRadius: "50% 50% 46% 46%",
          position: "relative",
          zIndex: 2,
          boxShadow: "0 6px 12px -5px rgba(140,110,180,.5)",
        }}
      >
        <div style={{ ...eye, top: 20, left: 14 }}>
          <div style={eyeShine} />
        </div>
        <div style={{ ...eye, top: 20, right: 14 }}>
          <div style={eyeShine} />
        </div>
        <div style={{ ...blush, top: 30, left: 7 }} />
        <div style={{ ...blush, top: 30, right: 7 }} />
        <div style={smile} />
      </div>
    </div>
  );
}

function SleepingPet() {
  return (
    <div style={{ position: "relative" }}>
      <div style={{ position: "absolute", top: -22, right: -4, fontFamily: "var(--font-jua)", fontSize: 14, color: "#b9a9d6", animation: "oh-zzz 3s ease-in-out infinite" }}>
        z
      </div>
      <div style={{ position: "absolute", top: -14, right: 6, fontFamily: "var(--font-jua)", fontSize: 10, color: "#cabbe2", animation: "oh-zzz 3s ease-in-out 1.2s infinite" }}>
        z
      </div>
      <div style={{ ...droopyEar, left: -9, transform: "rotate(-58deg)" }} />
      <div style={{ ...droopyEar, right: -9, transform: "rotate(58deg)" }} />
      <div
        style={{
          width: 60,
          height: 40,
          background: "linear-gradient(160deg,#fff,#ece2f6)",
          borderRadius: "46% 46% 50% 50%",
          position: "relative",
          zIndex: 2,
          boxShadow: "0 6px 12px -5px rgba(140,110,180,.5)",
        }}
      >
        <div style={{ ...closedEye, left: 15 }} />
        <div style={{ ...closedEye, right: 15 }} />
        <div style={{ ...sleepBlush, left: 9 }} />
        <div style={{ ...sleepBlush, right: 9 }} />
        <div style={{ position: "absolute", bottom: 5, left: "50%", transform: "translateX(-50%)", display: "flex", gap: 6 }}>
          <div style={pawTuck} />
          <div style={pawTuck} />
        </div>
      </div>
    </div>
  );
}

const ear: React.CSSProperties = {
  position: "absolute",
  width: 15,
  height: 30,
  background: "linear-gradient(180deg,#fff,#efe1fb)",
  borderRadius: "50% 50% 48% 48%",
  zIndex: 1,
  boxShadow: "0 4px 8px -4px rgba(140,110,180,.4)",
};

const earInner: React.CSSProperties = {
  position: "absolute",
  bottom: 5,
  left: "50%",
  transform: "translateX(-50%)",
  width: 6,
  height: 15,
  background: "#ffc4d4",
  borderRadius: "50%",
  opacity: 0.8,
};

const arm: React.CSSProperties = {
  position: "absolute",
  bottom: 16,
  width: 15,
  height: 11,
  background: "linear-gradient(180deg,#fff,#f0e3fb)",
  borderRadius: "50%",
  zIndex: 3,
};

const foot: React.CSSProperties = {
  position: "absolute",
  bottom: -4,
  width: 16,
  height: 10,
  background: "linear-gradient(180deg,#f6ebff,#e7d6f7)",
  borderRadius: "50%",
  zIndex: 1,
};

const eye: React.CSSProperties = {
  position: "absolute",
  width: 8,
  height: 11,
  background: "#5a4a78",
  borderRadius: "50%",
};

const eyeShine: React.CSSProperties = {
  position: "absolute",
  top: 2,
  right: 1,
  width: 3,
  height: 3,
  background: "#fff",
  borderRadius: "50%",
};

const blush: React.CSSProperties = {
  position: "absolute",
  width: 9,
  height: 6,
  background: "#ffb9c8",
  borderRadius: "50%",
  opacity: 0.85,
};

const smile: React.CSSProperties = {
  position: "absolute",
  top: 31,
  left: "50%",
  transform: "translateX(-50%)",
  width: 9,
  height: 6,
  border: "2px solid #5a4a78",
  borderTop: "none",
  borderRadius: "0 0 9px 9px",
};

const droopyEar: React.CSSProperties = {
  position: "absolute",
  top: 4,
  width: 13,
  height: 26,
  background: "linear-gradient(180deg,#fff,#e9ddf6)",
  borderRadius: "50%",
  zIndex: 1,
};

const closedEye: React.CSSProperties = {
  position: "absolute",
  top: 16,
  width: 9,
  height: 4,
  borderBottom: "2px solid #8b7aab",
  borderRadius: "0 0 8px 8px",
};

const sleepBlush: React.CSSProperties = {
  position: "absolute",
  top: 21,
  width: 7,
  height: 4,
  background: "#ffc6d2",
  borderRadius: "50%",
  opacity: 0.7,
};

const pawTuck: React.CSSProperties = {
  width: 9,
  height: 7,
  background: "#f0e3fb",
  borderRadius: "50%",
};
