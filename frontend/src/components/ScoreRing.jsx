import { useId } from "react";

/**
 * Animated circular SVG match-score gauge using the locked pink gradient stroke.
 */
export default function ScoreRing({
  score = 0,
  size = 120,
  strokeWidth = 9,
  label = "MATCH",
  compact = false,
}) {
  const gradientId = useId();
  const clamped = Math.max(0, Math.min(100, Number(score) || 0));
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (clamped / 100) * circumference;

  return (
    <div
      className={`score-ring ${compact ? "score-ring--compact" : ""}`}
      style={{ width: size, height: size }}
      role="img"
      aria-label={`Match score ${Math.round(clamped)} out of 100`}
    >
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="score-ring__svg">
        <defs>
          <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ff2d78" />
            <stop offset="100%" stopColor="#ff5b97" />
          </linearGradient>
        </defs>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="rgba(255, 255, 255, 0.08)"
          strokeWidth={strokeWidth}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={`url(#${gradientId})`}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="score-ring__progress"
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
        />
      </svg>
      <div className="score-ring__center">
        <span className="score-ring__value">{Math.round(clamped)}</span>
        {label ? <span className="score-ring__label">{label}</span> : null}
      </div>
    </div>
  );
}
