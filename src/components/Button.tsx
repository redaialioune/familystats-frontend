import type { ComponentPropsWithoutRef } from "react";

type ButtonStyle = "accent" | "dotted";
type ButtonProps = ComponentPropsWithoutRef<"button"> & {
  href?: string,
  style?: ButtonStyle;
}

function buttonHrefClick(href?: string) {
  if (href == undefined) return;
  window.location.href = href;
}

// STYLES //
const defaultStyle = "text-black cursor-pointer disabled:cursor-not-allowed dark:text-white";
const styles: Record<ButtonStyle, string> = {
  "accent": "bg-accent disabled:opacity-50 rounded-md",
  "dotted": "rounded-md outline-dotted"
};

function getStyle(style?: ButtonStyle): string {
  if (style == null) {
    return defaultStyle;
  }

  return `${defaultStyle} ${styles[style]}`;
}
//        //

const Button: React.FC<ButtonProps> = ({ children, className, href, style, ...props }) => {
  const styleClass = getStyle(style);
  return (
    <button onClick={(e) => props.onClick?.(e) ?? buttonHrefClick(href)} className={`${styleClass} ${className}`} {...props}>{children}</button>
  );
};

export default Button;