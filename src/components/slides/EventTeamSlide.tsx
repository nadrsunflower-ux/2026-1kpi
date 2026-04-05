export default function EventTeamSlide() {
  return (
    <div style={{ width: "100%", height: "100%", background: "#f8fafc", display: "flex", flexDirection: "column", padding: "48px 64px" }}>
      {/* Header */}
      <div className="a-fu d1" style={{ marginBottom: 32 }}>
        <p style={{ color: "#2563eb", fontSize: 12, fontWeight: 600, letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: 8 }}>Q1 BIRTHDAY EVENT TEAM</p>
        <h2 style={{ fontSize: 40, fontWeight: 700, color: "#0f172a" }}>생일이벤트팀 1분기 KPI 현황</h2>
      </div>

      {/* Main card */}
      <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div className="a-fu d2" style={{ background: "white", borderRadius: 24, boxShadow: "0 4px 12px rgba(0,0,0,.05)", border: "1px solid #f1f5f9", padding: 48, width: "100%", maxWidth: 900 }}>
          <h3 style={{ fontSize: 24, fontWeight: 700, color: "#1e293b", marginBottom: 40 }}>이벤트 합산 매출</h3>

          {/* Target vs Achieved */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48, marginBottom: 40 }}>
            <div className="a-fu d3" style={{ textAlign: "center" }}>
              <p style={{ fontSize: 14, color: "#94a3b8", marginBottom: 12, textTransform: "uppercase", letterSpacing: "0.1em" }}>목표</p>
              <p style={{ fontSize: 44, fontWeight: 700, color: "#1e293b", lineHeight: 1 }}>6,100<span style={{ fontSize: 20, fontWeight: 600, color: "#94a3b8", marginLeft: 4 }}>만원</span></p>
            </div>
            <div className="a-fu d4" style={{ textAlign: "center" }}>
              <p style={{ fontSize: 14, color: "#94a3b8", marginBottom: 12, textTransform: "uppercase", letterSpacing: "0.1em" }}>달성</p>
              <p style={{ fontSize: 44, fontWeight: 700, color: "#ef4444", lineHeight: 1 }}>3,785<span style={{ fontSize: 20, fontWeight: 600, color: "#fca5a5", marginLeft: 4 }}>만원</span></p>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="a-fi d5" style={{ marginBottom: 32 }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 14, marginBottom: 12 }}>
              <span style={{ color: "#64748b", fontWeight: 500 }}>달성률</span>
              <span style={{ fontWeight: 700, color: "#ef4444", fontSize: 18 }}>62.05%</span>
            </div>
            <div style={{ width: "100%", height: 20, background: "#f1f5f9", borderRadius: 99, overflow: "hidden" }}>
              <div style={{ "--bar-w": "62.05%", height: "100%", background: "linear-gradient(90deg,#f87171,#ef4444)", borderRadius: 99, animation: "growBar 1.5s ease-out both", animationDelay: "0.8s", width: 0 } as React.CSSProperties} />
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8, fontSize: 12, color: "#94a3b8" }}>
              <span>0</span><span>6,100만원</span>
            </div>
          </div>

          {/* Q2 */}
          <div className="a-fu d7" style={{ paddingTop: 32, borderTop: "1px solid #f1f5f9", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div>
              <p style={{ fontSize: 14, color: "#94a3b8", marginBottom: 6 }}>2분기 KPI</p>
              <p style={{ fontSize: 30, fontWeight: 700, color: "#1e293b" }}>4,200<span style={{ fontSize: 16, fontWeight: 600, color: "#94a3b8", marginLeft: 4 }}>만원</span></p>
            </div>
            <span style={{ fontSize: 12, fontWeight: 700, padding: "8px 16px", borderRadius: 99, background: "#eff6ff", color: "#2563eb" }}>기존 KPI 유지</span>
          </div>
        </div>
      </div>
    </div>
  );
}
