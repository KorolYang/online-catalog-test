import Link from "next/link";

import s from "./Navigate.module.css";

type LinkItem = {
  label: string;
  href: string;
};

const links: LinkItem[] = [
  { label: "О компании", href: "/" },
  { label: "Контакты", href: "/" },
  { label: "Вакансии", href: "/" },
  { label: "Статьи", href: "/" },
  { label: "Политика обработки персональных данных", href: "/" },
];

export const Navigate = () => {
  return (
    <nav className={s.navigate}>
      <ul className={s.list}>
        {links.map((link) => (
          <li key={link.label}>
            <Link href={link.href} className={s.link}>
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
};
