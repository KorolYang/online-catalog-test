import CatalogButton from "./components/CatalogButton";
import HeaderActions from "./components/HeaderActions";
import Logo from "./components/Logo";
import UserMenu from "./components/UserMenu";

import s from "./Header.module.css";

export default function Header() {
  return (
    <header className={s.header}>
      <div className="container">
        <div className={s.headerContainer}>
          <div className={s.left}>
            <Logo />
            <CatalogButton />
          </div>

          <div className={s.right}>
            <HeaderActions />
            <UserMenu />
          </div>
        </div>
      </div>
    </header>
  );
}
