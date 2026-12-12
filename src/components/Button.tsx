import type { ComponentPropsWithoutRef } from "react";
import { twMerge } from "tailwind-merge";

export type ButtonStyle = "accent" | "dotted";
export type ButtonProps = ComponentPropsWithoutRef<"button"> & {
  href?: string,
  style?: ButtonStyle;
}

function buttonHrefClick(href?: string) {
  console.log("button href click");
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

function Button({ children, className, href, style, onClick, ...props }: ButtonProps) {
  const styleClass = getStyle(style);
  return (
    <button onClick={(e) => href !== undefined ? buttonHrefClick(href) : onClick?.(e)} className={twMerge(styleClass, className)} {...props}>{children}</button>
  );
};

export default Button;