export default function SummarySlide() {
  return (
    <div style={{ width: "100%", height: "100%", background: "#f8fafc", display: "flex", flexDirection: "column", padding: "48px 64px" }}>
      <div className="a-fu d1" style={{ marginBottom: 32 }}>
        <p style={{ color: "#2563eb", fontSize: 12, fontWeight: 600, letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: 8 }}>SUMMARY</p>
        <h2 style={{ fontSize: 40, fontWeight: 700, color: "#0f172a" }}>종합 정리</h2>
      </div>

      <div style={{ flex: 1, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40 }}>
        {/* Left column */}
        <div className="a-fu d2" style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <h3 style={{ fontSize: 18, fontWeight: 700, color: "#1e293b", display: "flex", alignItems: "center", gap: 10, marginBottom: 4 }}>
            <span style={{ width: 6, height: 24, background: "#2563eb", borderRadius: 4 }} />
            1분기 핵심 성과
          </h3>
          {[
            { bg: "#ecfdf5", bc: "#d1fae5", icon: "\u2713", ic: "#10b981", tc: "#065f46", t: "오프라인스토어 매출 달성", d: "4,865만원 달성 (101.35%)", dc: "#059669" },
            { bg: "#ecfdf5", bc: "#d1fae5", icon: "\u2713", ic: "#10b981", tc: "#065f46", t: "릴스 조회수 초과 달성", d: "10.8만 회 달성 (108%)", dc: "#059669" },
            { bg: "#fffbeb", bc: "#fef3c7", icon: "\u25CF", ic: "#f59e0b", tc: "#92400e", t: "팔로워 근접 달성", d: "3,700명 달성 (97.37%)", dc: "#d97706" },
            { bg: "#eff6ff", bc: "#dbeafe", icon: "\u2605", ic: "#3b82f6", tc: "#1e3a8a", t: "인플루언서 네트워크 확대", d: "45건 협업 + 18건 자체 릴스 제작", dc: "#2563eb" },
          ].map((item, i) => (
            <div key={i} className={`a-fu d${i + 3}`} style={{ background: item.bg, borderRadius: 12, padding: 20, border: `1px solid ${item.bc}` }}>
              <div style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
                <span style={{ color: item.ic, fontSize: 18, marginTop: 2 }}>{item.icon}</span>
                <div>
                  <p style={{ color: item.tc, fontWeight: 600 }}>{item.t}</p>
                  <p style={{ fontSize: 14, color: item.dc, marginTop: 4 }}>{item.d}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Right column */}
        <div className="a-fu d3" style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <h3 style={{ fontSize: 18, fontWeight: 700, color: "#1e293b", display: "flex", alignItems: "center", gap: 10, marginBottom: 4 }}>
            <span style={{ width: 6, height: 24, background: "#2563eb", borderRadius: 4 }} />
            2분기 개선 방향
          </h3>
          {[
            { bg: "#fef2f2", bc: "#fecaca", icon: "\u26A0", ic: "#ef4444", tc: "#991b1b", t: "온라인스토어 매출 전략 재수립", d: "68.4만원 / 750만원 (9.12%) — 핵심 개선 영역", dc: "#dc2626" },
            { bg: "#fef2f2", bc: "#fecaca", icon: "\u26A0", ic: "#ef4444", tc: "#991b1b", t: "생일이벤트 매출 전략 보완", d: "3,785만원 / 6,100만원 (62.05%)", dc: "#dc2626" },
            { bg: "#eff6ff", bc: "#dbeafe", icon: "\u2794", ic: "#3b82f6", tc: "#1e3a8a", t: "B2B 마케팅 신규 KPI 추진", d: "협업 2건 확정 + 릴스 10만 회 목표", dc: "#2563eb" },
            { bg: "#eff6ff", bc: "#dbeafe", icon: "\u2794", ic: "#3b82f6", tc: "#1e3a8a", t: "릴스 평균 조회수 KPI 신설", d: "평균 1만 회 + 최고 20만 회 1건 목표", dc: "#2563eb" },
          ].map((item, i) => (
            <div key={i} className={`a-fu d${i + 4}`} style={{ background: item.bg, borderRadius: 12, padding: 20, border: `1px solid ${item.bc}` }}>
              <div style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
                <span style={{ color: item.ic, fontSize: 18, marginTop: 2 }}>{item.icon}</span>
                <div>
                  <p style={{ color: item.tc, fontWeight: 600 }}>{item.t}</p>
                  <p style={{ fontSize: 14, color: item.dc, marginTop: 4 }}>{item.d}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
