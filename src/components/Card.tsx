import type { ComponentPropsWithRef } from "react";
import { twMerge } from "tailwind-merge";

type CardProps = ComponentPropsWithRef<"div">;
function Card({ children, className, ...props }: CardProps) {
  return (
    <div className={twMerge("bg-neutral shadow-lg h-43 outline-primary outline-1 rounded-lg", className)} {...props}>
      {children}
    </div>
  );
};

export default Card;