import { forwardRef } from "react";
import clsx from "clsx";

import { ButtonProps } from "./Button.types";
import { Icon } from "../Icon/Icon";

import s from "./Button.module.css";

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      children,
      className,
      icon,
      iconPosition = "left",
      variant = "primary",
      disabled,
      type = "button",
      ...props
    },
    ref
  ) => {
    const hasText = Boolean(children);
    const hasIcon = Boolean(icon);

    return (
      <button
        type={type}
        disabled={disabled}
        ref={ref}
        className={clsx(
          s.button,
          s[variant],
          className,
          disabled && s.disabled,
          !hasText && hasIcon && s.iconOnly
        )}
        {...props}
      >
        {hasIcon && iconPosition === "left" && <Icon name={icon!} className={s.icon} />}

        {hasText && <span className={s.text}>{children}</span>}

        {hasIcon && iconPosition === "right" && <Icon name={icon!} className={s.icon} />}
      </button>
    );
  }
);
