import type { ComponentPropsWithoutRef } from "react";

type CardProps = ComponentPropsWithoutRef<"div">;
const Card: React.FC<CardProps> = ({ children, className, ...props }) => {
  return (
    <div className={`bg-black/20 shadow-lg w-52 md:w-80 h-43 outline-black/30 dark:outline-white/5 outline-1 rounded-lg ${className}`} {...props}>
      {children}
    </div>
  );
};

export default Card;