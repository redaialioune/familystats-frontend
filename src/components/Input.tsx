import type { ComponentPropsWithoutRef } from "react";

type InputProps = ComponentPropsWithoutRef<"input"> & {
  ref?: React.RefObject<HTMLInputElement>
};

const Input: React.FC<InputProps> = ({ className, ref, ...props }) => {
  return (
    <input ref={ref} className={`transition-all text-black dark:text-white bg-background outline-1 outline-primary placeholder-muted focus:ring-4 ring-primary-ring disabled:bg-background-disabled p-2 disabled:cursor-not-allowed rounded-md ${className}`} {...props} />
  );
};

export default Input;