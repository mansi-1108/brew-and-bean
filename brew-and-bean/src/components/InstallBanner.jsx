import { useEffect, useState } from "react";
import "./InstallBanner.css";

const isIos = () =>
  /iphone|ipad|ipod/i.test(navigator.userAgent) ||
  (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);

const isStandalone = () =>
  window.matchMedia("(display-mode: standalone)").matches ||
  window.navigator.standalone === true;

const wasDismissed = () => {
  try {
    return localStorage.getItem("installDismissed") === "1";
  } catch {
    return false;
  }
};

export default function InstallBanner() {
  const [deferred, setDeferred] = useState(null); // Android install prompt
  const [ios, setIos] = useState(false);
  const [hidden, setHidden] = useState(wasDismissed());

  useEffect(() => {
    if (isStandalone()) return;

    if (isIos()) setIos(true);

    const onPrompt = (e) => {
      e.preventDefault();
      setDeferred(e);
    };
    const onInstalled = () => {
      setDeferred(null);
      setHidden(true);
    };

    window.addEventListener("beforeinstallprompt", onPrompt);
    window.addEventListener("appinstalled", onInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", onPrompt);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  const dismiss = () => {
    setHidden(true);
    try {
      localStorage.setItem("installDismissed", "1");
    } catch {}
  };

  const install = async () => {
    if (!deferred) return;
    deferred.prompt();
    await deferred.userChoice;
    setDeferred(null);
  };

  if (hidden || isStandalone()) return null;
  if (!deferred && !ios) return null;

  return (
    <div className="install-banner">
      <div className="ib-icon">☕</div>

      <div className="ib-text">
        <strong>Get the Brew & Bean app</strong>
        {deferred ? (
          <span>Install it for faster ordering.</span>
        ) : (
          <span>
            Tap the <b>Share</b> button below, then <b>Add to Home Screen</b>.
          </span>
        )}
      </div>

      {deferred && (
        <button className="ib-btn" onClick={install}>
          Install
        </button>
      )}
      <button className="ib-close" onClick={dismiss} aria-label="Close">
        ✕
      </button>
    </div>
  );
}