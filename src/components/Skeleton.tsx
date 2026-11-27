import type React from "react";
import { twMerge } from "tailwind-merge";

function Skeleton({ className, children }: { className?: string, children?: React.ReactNode }) {
  return (
    <div className={twMerge("skeleton bg-background rounded-md hover:cursor-wait ", className)}>
      {children}
    </div>
  );
}

export default Skeleton;