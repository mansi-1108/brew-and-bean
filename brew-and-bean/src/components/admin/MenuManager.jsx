import { useState } from "react";
import { useAllItems, saveItem, removeItem } from "../../data/menuStore";
import { CATEGORIES } from "../../data/menu";
import resizeImage from "./resizeImage";

const CATS = CATEGORIES.filter((c) => c !== "All");

const BLANK = {
  name: "",
  cat: CATS[0],
  price: "",
  desc: "",
  veg: true,
  best: false,
  black: false,
  available: true,
};

const CHECKS = [
  ["available", "Show on the menu"],
  ["veg", "Vegetarian"],
  ["best", "Bestseller"],
  ["black", "Served without milk"],
];

export default function MenuManager() {
  const items = useAllItems();
  const [form, setForm] = useState(null); // null = form closed
  const [message, setMessage] = useState("");

  const set = (field, value) => setForm((f) => ({ ...f, [field]: value }));

  const open = (item) => {
    setForm({ ...item });
    setMessage("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const pickImage = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    try {
      const image = await resizeImage(file);
      setForm((f) => f && { ...f, image, img: image });
      setMessage("");
    } catch {
      setMessage("That file could not be read. Please choose a JPG or PNG photo.");
    }
  };

  const submit = (e) => {
    e.preventDefault();
    const price = Number(form.price);
    if (!form.name.trim()) return setMessage("Enter a name.");
    if (!(price > 0)) return setMessage("Enter a price above 0.");

    const ok = saveItem({
      ...form,
      name: form.name.trim(),
      desc: form.desc.trim(),
      price,
    });
    if (!ok) return setMessage("Could not save. Browser storage is full or blocked.");

    setForm(null);
    setMessage("Saved. The menu is updated.");
  };

  const remove = (item) => {
    const question = item.custom
      ? `Delete "${item.name}"?`
      : `Undo all your changes to "${item.name}"?`;
    if (!window.confirm(question)) return;
    removeItem(item.id);
    setForm(null);
    setMessage(item.custom ? "Item deleted." : "Item restored.");
  };

  return (
    <>
      {!form && (
        <button type="button" className="btn btn-green" onClick={() => open(BLANK)}>
          + Add menu item
        </button>
      )}
      {message && <p className="ad-message" role="status">{message}</p>}

      {form && (
        <form className="ad-card ad-form" onSubmit={submit} noValidate>
          <h2>{form.id ? "Edit item" : "New item"}</h2>

          <label>
            Name
            <input value={form.name} maxLength={60} onChange={(e) => set("name", e.target.value)} />
          </label>
          <label>
            Category
            <select value={form.cat} onChange={(e) => set("cat", e.target.value)}>
              {CATS.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </label>
          <label>
            Price
            <input
              type="number"
              min="1"
              step="0.01"
              value={form.price}
              onChange={(e) => set("price", e.target.value)}
            />
          </label>
          <label className="wide">
            Description
            <textarea
              rows={2}
              maxLength={160}
              value={form.desc}
              onChange={(e) => set("desc", e.target.value)}
            />
          </label>
          <label className="wide">
            Photo
            <input type="file" accept="image/*" onChange={pickImage} />
          </label>
          {form.img && <img className="ad-preview" src={form.img} alt="Preview" />}

          <div className="wide ad-checks">
            {CHECKS.map(([field, label]) => (
              <label key={field}>
                <input
                  type="checkbox"
                  checked={form[field]}
                  onChange={(e) => set(field, e.target.checked)}
                />
                {label}
              </label>
            ))}
          </div>

          <div className="wide ad-actions">
            <button className="btn btn-green" type="submit">Save item</button>
            <button className="btn btn-outline" type="button" onClick={() => setForm(null)}>
              Cancel
            </button>
          </div>
        </form>
      )}

      <ul className="ad-items">
        {items.map((item) => (
          <li key={item.id} className={`ad-card ${item.available ? "" : "off"}`}>
            <img src={item.img} alt="" />
            <div>
              <strong>{item.name}</strong>
              <span>
                {item.cat} · {item.price.toFixed(2)}
                {!item.available && " · Hidden"}
              </span>
            </div>
            <button type="button" className="btn btn-outline small" onClick={() => open(item)}>
              Edit
            </button>
            <button type="button" className="ad-link" onClick={() => remove(item)}>
              {item.custom ? "Delete" : "Reset"}
            </button>
          </li>
        ))}
      </ul>
    </>
  );
}
