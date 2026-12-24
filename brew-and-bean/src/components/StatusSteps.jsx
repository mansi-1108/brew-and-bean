import { STEPS } from "../data/orderStatus";
import "./OrderStatus.css";

// The three-step progress line
export default function StatusSteps({ status }) {
  const current = STEPS.findIndex((s) => s.id === status);
  if (current === -1) return null; // old orders have no status

  return (
    <ol className="os-steps" aria-label={`Order status: ${STEPS[current].label}`}>
      {STEPS.map((s, i) => (
        <li
          key={s.id}
          className={`${i <= current ? "done" : ""} ${i === current ? "now" : ""}`}
        >
          <span>{s.icon}</span>
          {s.label}
        </li>
      ))}
    </ol>
  );
}
