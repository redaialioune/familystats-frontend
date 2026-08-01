import type React from "react";

function Subtext({ children }: { children: React.ReactNode }) {
  return (
    <span className="text-sm text-zinc-700 dark:text-zinc-500">{children}</span>
  );
};

export default Subtext;