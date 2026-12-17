import { REWARDS, FREE_DRINK_STARS } from "../data/rewards";
import "./Rewards.css";

export default function StarProgress({ stars }) {
  const left = Math.max(0, FREE_DRINK_STARS - stars);
  const percent = Math.min(100, (stars / FREE_DRINK_STARS) * 100);

  return (
    <div className="star-progress">
      <div className="sp-top">
        <strong>⭐ {stars} stars</strong>
        <span>
          {left > 0
            ? `${left} more ${left === 1 ? "star" : "stars"} for a free drink`
            : "Your free drink is ready! 🎉"}
        </span>
      </div>

      <div
        className="sp-track"
        role="progressbar"
        aria-label="Stars towards a free drink"
        aria-valuemin={0}
        aria-valuemax={FREE_DRINK_STARS}
        aria-valuenow={Math.min(stars, FREE_DRINK_STARS)}
      >
        <div className="sp-fill" style={{ width: `${percent}%` }} />
        {/* marks for the smaller rewards */}
        {REWARDS.filter((r) => r.stars > 0 && r.stars < FREE_DRINK_STARS).map((r) => (
          <i
            key={r.id}
            className="sp-mark"
            style={{ left: `${(r.stars / FREE_DRINK_STARS) * 100}%` }}
            title={`${r.stars} stars: ${r.label}`}
          />
        ))}
      </div>
    </div>
  );
}