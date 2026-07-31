import type { ComponentPropsWithoutRef } from "react";

const Text: React.FC<ComponentPropsWithoutRef<"span">> = ({ children, className }) => {
  return (
    <span className={`text-black dark:text-white ${className}`}>{children}</span>
  );
};

export default Text;