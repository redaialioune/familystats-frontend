import type { ComponentPropsWithoutRef } from "react";

function Text({ children, className }: ComponentPropsWithoutRef<"span">) {
  return (
    <span className={`text-black dark:text-white ${className}`}>{children}</span>
  );
};

export default Text;