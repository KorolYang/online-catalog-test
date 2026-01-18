import { IconName } from "@/shared/icons";

export type ButtonVariant = 'primary' | 'outline' | 'outline-grey' | 'secondary';

export type ButtonProps = {
  children?: React.ReactNode;
  ref?: React.Ref<HTMLButtonElement>;
  className?: string;
  variant?: ButtonVariant;
  disabled?: boolean;
  icon?: IconName;
  iconPosition?: 'left' | 'right';
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  type?: 'button' | 'submit';
};