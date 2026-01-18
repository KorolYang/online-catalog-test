import HeaderActionItem from "../HeaderActionItem/HeaderActionItem";

import s from "./HeaderActions.module.css";

export default function HeaderActions() {
  return (
    <nav className={s.actions}>
      <HeaderActionItem link="/" icon="heart" label="Избранное" color="grey" />
      <HeaderActionItem link="/" icon="box" label="Заказы" color="grey" />
      <HeaderActionItem link="/" icon="cart" label="Корзина" badge={1} color="grey" />
    </nav>
  );
}
