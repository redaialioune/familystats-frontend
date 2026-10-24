import type { ComponentPropsWithoutRef } from "react";
import { twMerge } from "tailwind-merge";

function Text({ children, className }: ComponentPropsWithoutRef<"p">) {
  return (
    <span className={twMerge("text-black dark:text-white", className)}>{children}</span>
  );
};

export default Text;