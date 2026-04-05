"use client";

import { useEffect, useState } from "react";

function Counter({ target, delayMs = 500 }: { target: number; delayMs?: number }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    const timer = setTimeout(() => {
      const dur = 1500;
      const start = performance.now();
      function step(now: number) {
        const p = Math.min((now - start) / dur, 1);
        setCount(Math.round(p * target));
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    }, delayMs);
    return () => clearTimeout(timer);
  }, [target, delayMs]);
  return <>{count}</>;
}

export default function ExtraSlide() {
  return (
    <div style={{ width: "100%", height: "100%", background: "linear-gradient(135deg, #2563eb 0%, #1d4ed8 50%, #1e40af 100%)", display: "flex", flexDirection: "column", padding: "48px 64px", color: "white", position: "relative", overflow: "hidden" }}>
      {/* Decorative circles */}
      <div style={{ position: "absolute", top: -120, right: -80, width: 350, height: 350, border: "1px solid rgba(255,255,255,0.05)", borderRadius: "50%" }} />
      <div style={{ position: "absolute", bottom: -60, left: -40, width: 250, height: 250, border: "1px solid rgba(255,255,255,0.05)", borderRadius: "50%" }} />

      <div style={{ position: "relative", zIndex: 10, display: "flex", flexDirection: "column", height: "100%" }}>
        <div className="a-fu d1" style={{ marginBottom: 40 }}>
          <p style={{ color: "rgba(191,219,254,0.7)", fontSize: 12, fontWeight: 600, letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: 8 }}>ADDITIONAL RESULTS</p>
          <h2 style={{ fontSize: 40, fontWeight: 700 }}>마케팅팀 추가 성과</h2>
        </div>

        <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 48 }}>
          <div className="a-pi d3" style={{ background: "rgba(255,255,255,0.1)", backdropFilter: "blur(8px)", borderRadius: 24, padding: "56px 48px", textAlign: "center", flex: 1, maxWidth: 480, border: "1px solid rgba(255,255,255,0.12)" }}>
            <div style={{ marginBottom: 20 }}>
              <span style={{ fontSize: 88, fontWeight: 900, lineHeight: 1 }}><Counter target={45} delayMs={500} /></span>
              <span style={{ fontSize: 30, fontWeight: 700, marginLeft: 8, color: "#bfdbfe" }}>건</span>
            </div>
            <div style={{ width: 48, height: 2, background: "rgba(147,197,253,0.4)", margin: "0 auto 16px", borderRadius: 4 }} />
            <p style={{ fontSize: 20, color: "#dbeafe", fontWeight: 500 }}>인플루언서 협업 진행</p>
          </div>

          <div className="a-pi d5" style={{ background: "rgba(255,255,255,0.1)", backdropFilter: "blur(8px)", borderRadius: 24, padding: "56px 48px", textAlign: "center", flex: 1, maxWidth: 480, border: "1px solid rgba(255,255,255,0.12)" }}>
            <div style={{ marginBottom: 20 }}>
              <span style={{ fontSize: 88, fontWeight: 900, lineHeight: 1 }}><Counter target={18} delayMs={800} /></span>
              <span style={{ fontSize: 30, fontWeight: 700, marginLeft: 8, color: "#bfdbfe" }}>건</span>
            </div>
            <div style={{ width: 48, height: 2, background: "rgba(147,197,253,0.4)", margin: "0 auto 16px", borderRadius: 4 }} />
            <p style={{ fontSize: 20, color: "#dbeafe", fontWeight: 500 }}>자체 릴스 제작</p>
          </div>
        </div>
      </div>
    </div>
  );
}
