import Icon from "@/shared/ui/Icon";

import s from "./Contacts.module.css";

export const Contacts = () => {
  return (
    <a href="tel:+79007773333" className={s.link}>
      <Icon name="phone" />
      <span className={s.number}>8 800 777 33 33</span>
    </a>
  );
};
