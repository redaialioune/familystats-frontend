import type { ComponentPropsWithRef } from "react";

function Input({ className, ...props }: ComponentPropsWithRef<"input">) {
  return (
    <input className={`transition-colors text-black dark:text-white bg-background outline-1 outline-primary placeholder-muted focus:ring-4 ring-primary-ring disabled:bg-background-disabled p-2 disabled:cursor-not-allowed rounded-md ${className}`} {...props} />
  );
};

export default Input;