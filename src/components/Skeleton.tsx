import { twMerge } from "tailwind-merge";

function Skeleton({ className }: { className?: string }) {
  return (
    <div className={twMerge("skeleton bg-background rounded-md hover:cursor-wait ", className)} />
  );
}

export default Skeleton;