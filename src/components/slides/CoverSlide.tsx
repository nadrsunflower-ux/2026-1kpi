export default function CoverSlide() {
  return (
    <div style={{ width: "100%", height: "100%", background: "linear-gradient(135deg, #0f172a 0%, #172554 50%, #0f172a 100%)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", color: "white", position: "relative", overflow: "hidden" }}>
      {/* Decorative blurs */}
      <div style={{ position: "absolute", top: -100, right: -50, width: 500, height: 500, background: "rgba(59,130,246,0.06)", borderRadius: "50%", filter: "blur(80px)" }} />
      <div style={{ position: "absolute", bottom: -80, left: -60, width: 400, height: 400, background: "rgba(96,165,250,0.06)", borderRadius: "50%", filter: "blur(80px)" }} />

      {/* Content */}
      <div style={{ position: "relative", zIndex: 10, textAlign: "center" }}>
        <p className="a-fu d1" style={{ color: "rgba(96,165,250,0.8)", fontSize: 16, letterSpacing: "0.35em", textTransform: "uppercase", marginBottom: 32, fontWeight: 300 }}>
          NEANDER
        </p>
        <h1 className="a-fu d2" style={{ fontSize: 56, fontWeight: 700, marginBottom: 20, letterSpacing: "-0.02em", lineHeight: 1.2 }}>
          1분기 KPI 현황 보고
        </h1>
        <div className="a-wx d4" style={{ width: 80, height: 3, background: "#3b82f6", margin: "0 auto 24px", borderRadius: 4 }} />
        <p className="a-fu d5" style={{ color: "#94a3b8", fontSize: 20, fontWeight: 300 }}>
          악센트 아이디 · 마케팅팀 & 생일이벤트팀
        </p>
      </div>
    </div>
  );
}
