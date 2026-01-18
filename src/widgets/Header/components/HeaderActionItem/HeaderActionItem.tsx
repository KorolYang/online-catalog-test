"use client";

import { IconName } from "@/shared/icons";
import Icon from "@/shared/ui/Icon";

import s from "./HeaderActionItem.module.css";
import Link from "next/link";
import clsx from "clsx";

interface Props {
  link: string;
  icon: IconName;
  label: string;
  badge?: number;
  color: 'orange' | 'grey';
}

export default function HeaderActionItem({ link, icon, label, badge, color }: Props) {
  if (!Icon) throw new Error("Icon component is undefined!");
  return (
    <Link href={link} className={clsx(s.link, color && s[color])}>
      <Icon name={icon} />
      <span className={s.label}>{label}</span>
      {badge && <span className={s.badge}>{badge}</span>}
    </Link>
  );
}
