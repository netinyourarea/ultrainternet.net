import { useEffect, useRef, useState } from "react";
import { Headset, Phone, X } from "lucide-react";

import { PHONE_DISPLAY, PHONE_HREF } from "@/lib/site-config";

const DELAY_MS = 12000;
const STORAGE_KEY = "ui-support-popup-dismissed";

function wasDismissed() {
  try {
    return sessionStorage.getItem(STORAGE_KEY) === "1";
  } catch {
    return false;
  }
}

export function SupportPopup() {
  const [open, setOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (wasDismissed()) return;
    const timer = window.setTimeout(() => setOpen(true), DELAY_MS);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && dismiss();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  function dismiss() {
    setOpen(false);
    try {
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      /* storage unavailable: popup simply may reappear next visit */
    }
  }

  if (!open) return null;

  return (
    <div className="ui-popup-backdrop" onClick={dismiss}>
      <div
        className="ui-popup"
        role="dialog"
        aria-modal="true"
        aria-labelledby="ui-popup-title"
        aria-describedby="ui-popup-desc"
        onClick={(e) => e.stopPropagation()}
      >
        <button ref={closeRef} type="button" className="ui-popup-close" aria-label="Close" onClick={dismiss}>
          <X aria-hidden="true" />
        </button>
        <span className="ui-popup-icon"><Headset aria-hidden="true" /></span>
        <h2 id="ui-popup-title">Internet or Cable Not Working?</h2>
        <p id="ui-popup-desc">Get instant help for slow internet, outages, setup issues, or cable problems.</p>
        <a href={PHONE_HREF} className="ui-popup-cta" onClick={dismiss}>
          <Phone aria-hidden="true" /> CALL SUPPORT NOW
        </a>
        <p className="ui-popup-number">{PHONE_DISPLAY}</p>
        <p className="ui-popup-trust">Quick assistance • No forms • Talk to a real agent</p>
      </div>
    </div>
  );
}
