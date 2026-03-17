import { cn } from "@/utils/tw";

const Skeleton = function Skeleton({
  className,
}: {
  className?: string;
}) {
  return (
    <div
      className={cn(
        "animate-pulse rounded-lg bg-surface-border",
        className,
      )}
    />
  );
};

export default Skeleton;
