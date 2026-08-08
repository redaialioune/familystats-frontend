import type { ComponentPropsWithoutRef } from "react";

type CardProps = ComponentPropsWithoutRef<"div">;
function Card({ children, className, ...props }: CardProps) {
  return (
    <div className={`bg-neutral shadow-lg w-52 md:w-80 h-43 outline-primary outline-1 rounded-lg ${className}`} {...props}>
      {children}
    </div>
  );
};

export default Card;