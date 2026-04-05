export default function EndSlide() {
  return (
    <div style={{ width: "100%", height: "100%", background: "linear-gradient(135deg, #0f172a 0%, #172554 50%, #0f172a 100%)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", color: "white", position: "relative", overflow: "hidden" }}>
      {/* Decorative rings */}
      <div className="a-fi d1" style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: 420, height: 420, border: "1px solid rgba(59,130,246,0.1)", borderRadius: "50%" }} />
      <div className="a-fi d3" style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: 300, height: 300, border: "1px solid rgba(59,130,246,0.05)", borderRadius: "50%" }} />

      <div style={{ position: "relative", zIndex: 10, textAlign: "center" }}>
        <h1 className="a-pi d2" style={{ fontSize: 72, fontWeight: 700, marginBottom: 24, lineHeight: 1 }}>감사합니다</h1>
        <div className="a-wx d4" style={{ width: 56, height: 3, background: "#3b82f6", margin: "0 auto 24px", borderRadius: 4 }} />
        <p className="a-fu d5" style={{ color: "#64748b", fontSize: 16, letterSpacing: "0.3em", textTransform: "uppercase", fontWeight: 300 }}>NEANDER</p>
      </div>
    </div>
  );
}
