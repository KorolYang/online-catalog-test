import { Fragment } from "react/jsx-runtime";
import Link from "next/link";

import { Breadcrumb } from "./Breadcrumbs.types";
import Icon from "@/shared/ui/Icon";

import s from "./Breadcrumbs.module.css";

type Props = {
  items: Breadcrumb[];
};

export const Breadcrumbs = ({ items }: Props) => {
  return (
    <nav aria-label="Breadcrumb" className={s.breadcrumb}>
      <ul className={s.list}>
        {items.map((item, index) => (
          <Fragment key={index}>
            <li className={s.item}>
              {item.href ? (
                <Link href={item.href} className={s.link}>
                  {item.label}
                </Link>
              ) : (
                <span className={s.current}>{item.label}</span>
              )}
            </li>

            {index < items.length - 1 && (
              <li aria-hidden className={s.separator}>
                <Icon name="arrowRight"  />
              </li>
            )}
          </Fragment>
        ))}
      </ul>
    </nav>
  );
};
