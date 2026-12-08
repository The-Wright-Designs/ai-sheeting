export interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  cssClasses?: string;
  href?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  ariaLabel?: string;
  primaryButton?: boolean;
  navySpinner?: boolean;
  target?: "_self" | "_blank";
  title?: string;
}
