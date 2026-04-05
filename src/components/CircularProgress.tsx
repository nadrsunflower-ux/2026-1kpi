interface CircularProgressProps {
  value: number;
  size?: number;
  strokeWidth?: number;
  color?: string;
  trackColor?: string;
  delay?: string;
}

export default function CircularProgress({
  value,
  size = 110,
  strokeWidth = 10,
  color = "#3b82f6",
  trackColor = "#e2e8f0",
  delay = "0.5s",
}: CircularProgressProps) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const fillValue = Math.min(value, 100);
  const offset = circumference - (fillValue / 100) * circumference;
  const center = size / 2;

  return (
    <div style={{ position: "relative", display: "inline-flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <circle cx={center} cy={center} r={radius} fill="none" stroke={trackColor} strokeWidth={strokeWidth} />
        <circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          transform={`rotate(-90 ${center} ${center})`}
          style={{
            "--ring-full": `${circumference}`,
            "--ring-target": `${offset}`,
            animation: `ringDraw 1.2s ease-out both`,
            animationDelay: delay,
            strokeDashoffset: circumference,
          } as React.CSSProperties}
        />
      </svg>
      <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <span className="a-fi" style={{ fontSize: 20, fontWeight: 700, color, animationDelay: `calc(${delay} + 0.4s)` }}>
          {Math.round(value)}%
        </span>
      </div>
    </div>
  );
}
