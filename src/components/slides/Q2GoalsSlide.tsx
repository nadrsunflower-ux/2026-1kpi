const goals = [
  { id: 1, name: "인스타그램 팔로워", target: "5,000명", badge: "유지", bc: "#f1f5f9", tc: "#64748b", desc: "기존 2분기 KPI 유지" },
  { id: 2, name: "릴스 조회수", target: "평균 1만 + 최고 20만 회", badge: "추가", bc: "#eff6ff", tc: "#2563eb", desc: "기존 KPI에 추가 KPI 설정" },
  { id: 3, name: "오프라인스토어 매출", target: "4,000만원", badge: "상향", bc: "#ecfdf5", tc: "#059669", desc: "기존 KPI에 400만원 추가" },
  { id: 4, name: "온라인스토어 매출", target: "750만원", badge: "유지", bc: "#f1f5f9", tc: "#64748b", desc: "기존 2분기 KPI 유지" },
  { id: 5, name: "B2B 마케팅", target: "협업 2건 + 릴스 10만 회", badge: "신규", bc: "#fffbeb", tc: "#d97706", desc: "새로운 KPI 항목 추가" },
];

export default function Q2GoalsSlide() {
  return (
    <div style={{ width: "100%", height: "100%", background: "#f8fafc", display: "flex", flexDirection: "column", padding: "48px 64px" }}>
      <div className="a-fu d1" style={{ marginBottom: 32 }}>
        <p style={{ color: "#2563eb", fontSize: 12, fontWeight: 600, letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: 8 }}>Q2 MARKETING GOALS</p>
        <h2 style={{ fontSize: 40, fontWeight: 700, color: "#0f172a" }}>2분기 마케팅팀 KPI 목표</h2>
      </div>

      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 14, justifyContent: "center", maxWidth: 1100 }}>
        {goals.map((g) => (
          <div key={g.id} className={`a-fl d${g.id + 1}`} style={{ background: "white", borderRadius: 12, boxShadow: "0 1px 3px rgba(0,0,0,.04)", border: "1px solid #f1f5f9", padding: "20px 28px", display: "flex", alignItems: "center", gap: 24 }}>
            <div style={{ width: 44, height: 44, borderRadius: "50%", background: "#2563eb", color: "white", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 18, flexShrink: 0 }}>{g.id}</div>
            <div style={{ flex: 1 }}>
              <h3 style={{ fontSize: 17, fontWeight: 700, color: "#1e293b" }}>{g.name}</h3>
              <p style={{ fontSize: 14, color: "#94a3b8", marginTop: 2 }}>{g.desc}</p>
            </div>
            <div style={{ textAlign: "right", display: "flex", alignItems: "center", gap: 16, flexShrink: 0 }}>
              <p style={{ fontSize: 18, fontWeight: 700, color: "#1e293b" }}>{g.target}</p>
              <span style={{ fontSize: 11, fontWeight: 700, padding: "6px 12px", borderRadius: 99, background: g.bc, color: g.tc }}>{g.badge}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
