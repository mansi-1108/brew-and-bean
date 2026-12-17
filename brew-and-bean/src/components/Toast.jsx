import "./Toast.css";

export default function Toast({ toasts }) {
  return (
    <div className="toast-stack" aria-live="polite" aria-atomic="false">
      {toasts.map((t) => (
        <div className="toast" key={t.id} role="status">
          <span className="toast-icon">{t.icon}</span>
          <span className="toast-text">{t.message}</span>
        </div>
      ))}
    </div>
  );
}