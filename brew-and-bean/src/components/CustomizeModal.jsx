import { useState, useEffect } from "react";
import {
  SIZES,
  SYRUPS,
  SHOT_PRICE,
  milksFor,
  defaultOptions,
  unitPrice,
} from "../data/options";
import "./CustomizeModal.css";

const extra = (price) => (price > 0 ? `+${price.toFixed(2)}` : "Included");

// One group of "pick one" buttons (size, milk, syrup)
function ChoiceGroup({ title, name, choices, value, onChange }) {
  return (
    <fieldset className="cz-group">
      <legend>{title}</legend>
      <div className="cz-options">
        {choices.map((c) => (
          <label key={c.id} className={`cz-option ${value === c.id ? "on" : ""}`}>
            <input
              type="radio"
              name={name}
              value={c.id}
              checked={value === c.id}
              onChange={() => onChange(c.id)}
            />
            <strong>{c.label}</strong>
            {c.note && <small>{c.note}</small>}
            <small>{extra(c.price)}</small>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export default function CustomizeModal({ item, onClose, onConfirm }) {
  const [options, setOptions] = useState(() => defaultOptions(item));

  const set = (field) => (value) =>
    setOptions((prev) => ({ ...prev, [field]: value }));

  // Close with the Escape key, and stop the page behind from scrolling
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    const oldOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = oldOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return (
    <div className="cz-overlay" onClick={onClose}>
      <div
        className="cz-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cz-title"
        onClick={(e) => e.stopPropagation()} // clicks inside don't close it
      >
        <div className="cz-head">
          <img src={item.img} alt="" />
          <div>
            <h3 id="cz-title">{item.name}</h3>
            <p>{item.desc}</p>
          </div>
          <button type="button" className="cz-close" onClick={onClose} aria-label="Close">
            ✕
          </button>
        </div>

        <div className="cz-body">
          <ChoiceGroup
            title="Size"
            name="size"
            choices={SIZES}
            value={options.size}
            onChange={set("size")}
          />
          <ChoiceGroup
            title="Milk"
            name="milk"
            choices={milksFor(item)}
            value={options.milk}
            onChange={set("milk")}
          />

          <fieldset className="cz-group">
            <legend>Espresso</legend>
            <label className={`cz-shot ${options.shot ? "on" : ""}`}>
              <input
                type="checkbox"
                checked={options.shot}
                onChange={(e) => set("shot")(e.target.checked)}
              />
              <span>Add an extra shot</span>
              <small>{extra(SHOT_PRICE)}</small>
            </label>
          </fieldset>

          <ChoiceGroup
            title="Syrup"
            name="syrup"
            choices={SYRUPS}
            value={options.syrup}
            onChange={set("syrup")}
          />
        </div>

        <div className="cz-foot">
          <button
            type="button"
            className="btn btn-green full"
            onClick={() => onConfirm(item, options)}
          >
            Add to cart · {unitPrice(item, options).toFixed(2)}
          </button>
        </div>
      </div>
    </div>
  );
}