import Link from "next/link";

import Icon from "@/shared/ui/Icon";
import { IconName } from "@/shared/icons";

import s from "./Social.module.css";

type SocialItem = {
  label: string;
  href: string;
  icon: IconName;
};

const social: SocialItem[] = [
  { label: "Instagram", href: "#", icon: "instagram" },
  { label: "VK", href: "#", icon: "vk" },
  { label: "Facebook", href: "#", icon: "facebook" },
  { label: "OK", href: "#", icon: "ok" },
];

export const Social = () => {
  return (
    <ul className={s.social}>
      {social.map((item) => (
        <li key={item.label}>
          <Link href={item.href} className={s.link}>
            <Icon name={item.icon} />
          </Link>
        </li>
      ))}
    </ul>
  );
};
