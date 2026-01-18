"use client";

import clsx from "clsx";
import { iconRegistry } from "@/shared/icons";
import { IconProps } from "./icon.types";

import styles from "./Icon.module.css";

export const Icon = ({
  name,
  size = "m",
  className,
  style,
  onClick,
  "aria-label": ariaLabel,
}: IconProps) => {
  const SvgIcon = iconRegistry[name];

  if (!SvgIcon) {
    if (process.env.NODE_ENV !== "production") {
      console.warn(`Icon "${name}" not found in registry`);
    }
    return null;
  }

  return (
    <SvgIcon
      className={clsx(styles.icon, styles[`size-${size}`], className)}
      style={style}
      onClick={onClick}
      aria-label={ariaLabel}
      role={ariaLabel ? "img" : "presentation"}
    />
  );
};
