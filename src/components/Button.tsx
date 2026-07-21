import type { ComponentPropsWithoutRef } from "react";

type ButtonStyle = "sky" | "dotted";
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
  "sky": "bg-sky-300 dark:bg-sky-600 disabled:bg-sky-500 disabled:dark:bg-sky-800 rounded-md",
  "dotted": "rounded-md outline-dotted p-2"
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