import { CSSProperties } from "react";
import { IconName } from "@/shared/icons";

export type IconSize = "xs" | "s" | "m" | "l" | "xl";

export type IconProps = {
  name: IconName;
  size?: IconSize;
  className?: string;
  style?: CSSProperties;
  onClick?: () => void;
  "aria-label"?: string;
};