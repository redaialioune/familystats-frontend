import type { ComponentPropsWithoutRef } from "react";
import { twMerge } from "tailwind-merge";

function Text({ children, className }: ComponentPropsWithoutRef<"p">) {
  return (
    <p className={twMerge("text-black dark:text-white", className)}>{children}</p>
  );
};

export default Text;