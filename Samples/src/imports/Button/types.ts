export type ButtonProps = {
  className?: string;
  icon?: React.ReactNode | null;
  iconOnly?: boolean;
  label?: string;
  leftIcon?: boolean;
  leftIcon1?: React.ReactNode | null;
  rightIcon?: boolean;
  rightIcon1?: React.ReactNode | null;
  size?: "Small" | "Medium" | "Large";
  state?: "Default" | "Loading" | "Disable" | "Pressed";
  type?: "Primary" | "Secondary" | "Tertiary" | "Outline" | "Utility" | "Destructive" | "Link" | "Ghost";
};
