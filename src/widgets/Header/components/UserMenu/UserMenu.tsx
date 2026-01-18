import Icon from "@/shared/ui/Icon";

import s from "./UserMenu.module.css";

export default function UserMenu() {
  return (
    <button type="button" className={s.menuButton}>
      <img src="/avatar.png" alt="Аватар" className={s.avatar} />
      <span className={s.name}>Алексей</span>
      <Icon name="arrowDown" className={s.arrow} />
    </button>
  );
}
