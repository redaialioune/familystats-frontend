import type { ComponentPropsWithoutRef } from "react";

type InputProps = ComponentPropsWithoutRef<"input"> & {
  ref?: React.RefObject<HTMLInputElement>
};

const Input: React.FC<InputProps> = ({ className, ref, ...props }) => {
  return (
    <input ref={ref} className={`text-black focus:outline-black dark:text-white dark:focus:outline-white p-2 outline rounded-md ${className}`} {...props} />
  );
};

export default Input;