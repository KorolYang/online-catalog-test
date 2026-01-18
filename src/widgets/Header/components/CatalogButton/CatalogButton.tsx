import s from "./CatalogButton.module.css";

export default function CatalogButton() {
  return (
    <button type="button" className={s.button}>
      <span className={s.icon}>
        <span></span>
        <span></span>
        <span></span>
      </span>
      <span className={s.label}>Каталог</span>
    </button>
  );
}
