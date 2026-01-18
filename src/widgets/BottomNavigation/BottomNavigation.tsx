import clsx from "clsx";

import HeaderActionItem from "../Header/components/HeaderActionItem";
import UserMenu from "../Header/components/UserMenu";

import s from "./BottomNavigation.module.css";

export const BottomNavigation = () => {
  return (
    <div className={clsx(s.bottomNavigationWrapper, "container")}>
      <div className={s.bottomNavigation}>
        <HeaderActionItem link="/" icon="burger" label="Каталог" color="orange" />
        <HeaderActionItem link="/" icon="heart" label="Избранное" color="grey" />
        <HeaderActionItem link="/" icon="box" label="Заказы" color="grey" />
        <HeaderActionItem link="/" icon="cart" label="Корзина" badge={1} color="grey" />
        <UserMenu />
      </div>
    </div>
  );
};
