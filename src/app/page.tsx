"use client";

import { useState, useEffect } from "react";
import CoverSlide from "@/components/slides/CoverSlide";
import MarketingKPISlide from "@/components/slides/MarketingKPISlide";
import ExtraSlide from "@/components/slides/ExtraSlide";
import EventTeamSlide from "@/components/slides/EventTeamSlide";
import Q2GoalsSlide from "@/components/slides/Q2GoalsSlide";
import SummarySlide from "@/components/slides/SummarySlide";
import EndSlide from "@/components/slides/EndSlide";

const SLIDES = [
  CoverSlide,
  MarketingKPISlide,
  ExtraSlide,
  EventTeamSlide,
  Q2GoalsSlide,
  SummarySlide,
  EndSlide,
];

export default function Home() {
  const [cur, setCur] = useState(0);
  const [scale, setScale] = useState(0.8);

  function goNext() {
    setCur(function (p) { return Math.min(p + 1, SLIDES.length - 1); });
  }
  function goPrev() {
    setCur(function (p) { return Math.max(p - 1, 0); });
  }

  useEffect(function () {
    function resize() {
      setScale(Math.min(window.innerWidth / 1600, window.innerHeight / 900));
    }
    resize();
    window.addEventListener("resize", resize);
    return function () { window.removeEventListener("resize", resize); };
  }, []);

  useEffect(function () {
    function onKey(e: KeyboardEvent) {
      if (e.key === "ArrowRight" || e.key === " ") {
        e.preventDefault();
        goNext();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        goPrev();
      }
    }
    window.addEventListener("keydown", onKey);
    return function () { window.removeEventListener("keydown", onKey); };
  });

  const Slide = SLIDES[cur];

  return (
    <div style={{ width: "100vw", height: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "#0a0a0a", overflow: "hidden" }}>
      <div style={{ width: 1600, height: 900, transform: "scale(" + scale + ")", transformOrigin: "center", position: "relative", borderRadius: 8, overflow: "hidden", boxShadow: "0 25px 50px rgba(0,0,0,.5)" }}>

        {/* Slide content */}
        <div key={cur} style={{ position: "absolute", inset: 0, animation: "fadeIn .3s ease-out" }}>
          <Slide />
        </div>

        {/* Left arrow button */}
        <button
          onClick={goPrev}
          style={{ position: "absolute", left: 16, top: "50%", transform: "translateY(-50%)", zIndex: 60, width: 48, height: 48, borderRadius: "50%", border: "none", background: "rgba(0,0,0,.4)", color: "white", fontSize: 20, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", backdropFilter: "blur(4px)" }}
        >
          &#8249;
        </button>

        {/* Right arrow button */}
        <button
          onClick={goNext}
          style={{ position: "absolute", right: 16, top: "50%", transform: "translateY(-50%)", zIndex: 60, width: 48, height: 48, borderRadius: "50%", border: "none", background: "rgba(0,0,0,.4)", color: "white", fontSize: 20, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", backdropFilter: "blur(4px)" }}
        >
          &#8250;
        </button>

        {/* Nav dots */}
        <div style={{ position: "absolute", bottom: 20, left: "50%", transform: "translateX(-50%)", display: "flex", gap: 10, zIndex: 60 }}>
          {SLIDES.map(function (_, i) {
            return (
              <button
                key={i}
                onClick={function () { setCur(i); }}
                style={{
                  width: i === cur ? 28 : 10,
                  height: 10,
                  borderRadius: 5,
                  border: "none",
                  background: i === cur ? "#3b82f6" : "rgba(255,255,255,.3)",
                  cursor: "pointer",
                  transition: "all .3s",
                }}
              />
            );
          })}
        </div>

        {/* Counter */}
        <div style={{ position: "absolute", bottom: 22, right: 28, color: "rgba(255,255,255,.35)", fontSize: 12, fontFamily: "monospace", zIndex: 60 }}>
          {String(cur + 1).padStart(2, "0")} / {String(SLIDES.length).padStart(2, "0")}
        </div>
      </div>
    </div>
  );
}
