import CircularProgress from "../CircularProgress";

const kpis = [
  { name: "인스타그램 팔로워", target: "3,800명", achieved: "3,700명", rate: 97.37, color: "#f59e0b", status: "근접 달성" },
  { name: "릴스 최고 조회수", target: "10만 회", achieved: "10.8만 회", rate: 108, color: "#10b981", status: "초과 달성" },
  { name: "오프라인스토어 매출", target: "4,800만원", achieved: "4,865만원", rate: 101.35, color: "#10b981", status: "달성" },
  { name: "온라인스토어 매출", target: "750만원", achieved: "68.4만원", rate: 9.12, color: "#ef4444", status: "미달성" },
];

export default function MarketingKPISlide() {
  return (
    <div style={{ width: "100%", height: "100%", background: "#f8fafc", display: "flex", flexDirection: "column", padding: "48px 64px" }}>
      {/* Header */}
      <div className="a-fu d1" style={{ marginBottom: 32 }}>
        <p style={{ color: "#2563eb", fontSize: 12, fontWeight: 600, letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: 8 }}>Q1 MARKETING TEAM</p>
        <h2 style={{ fontSize: 40, fontWeight: 700, color: "#0f172a" }}>마케팅팀 1분기 KPI 현황</h2>
      </div>

      {/* KPI Grid */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, flex: 1 }}>
        {kpis.map((kpi, i) => (
          <div key={kpi.name} className={`a-fu d${i + 2}`} style={{ background: "white", borderRadius: 16, boxShadow: "0 1px 3px rgba(0,0,0,.05)", border: "1px solid #f1f5f9", padding: "24px 32px", display: "flex", alignItems: "center", gap: 32 }}>
            <CircularProgress value={kpi.rate} color={kpi.color} delay={`${0.5 + i * 0.15}s`} />
            <div style={{ flex: 1 }}>
              <h3 style={{ fontSize: 18, fontWeight: 700, color: "#1e293b", marginBottom: 12 }}>{kpi.name}</h3>
              <div style={{ display: "flex", flexDirection: "column", gap: 6, fontSize: 14 }}>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span style={{ color: "#94a3b8" }}>목표</span>
                  <span style={{ fontWeight: 600, color: "#475569" }}>{kpi.target}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span style={{ color: "#94a3b8" }}>달성</span>
                  <span style={{ fontWeight: 600, color: "#334155" }}>{kpi.achieved}</span>
                </div>
              </div>
              <div style={{ marginTop: 12, display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{ fontSize: 11, fontWeight: 700, padding: "4px 10px", borderRadius: 99, background: `${kpi.color}15`, color: kpi.color }}>{kpi.status}</span>
                <span style={{ fontSize: 16, fontWeight: 700, color: kpi.color, marginLeft: "auto" }}>{kpi.rate}%</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
