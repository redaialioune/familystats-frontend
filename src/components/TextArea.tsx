import type { ComponentPropsWithRef } from "react";
import { twMerge } from "tailwind-merge";

function TextArea({ className, ...props }: ComponentPropsWithRef<"textarea">) {
  return (
    <textarea className={twMerge("transition-colors text-black dark:text-white bg-background outline-1 outline-primary placeholder-muted focus:ring-4 ring-primary-ring disabled:bg-background-disabled p-2 disabled:cursor-not-allowed rounded-md", className)} {...props} />
  );
};

export default TextArea;