import clsx from "clsx";

import Contacts from "./components/Contacts";
import Navigate from "./components/Navigate";
import Logo from "./components/Logo/Logo";
import Social from "./components/Social";

import s from "./Footer.module.css";

export const Footer = () => {
  return (
    <footer className={s.footer}>
      <div className={clsx("container", s.footerContainer)}>
        <div className={s.left}>
          <Logo />
          <Navigate />
        </div>
        <div className={s.right}>
          <Social />
          <Contacts />
        </div>
      </div>
    </footer>
  );
};
