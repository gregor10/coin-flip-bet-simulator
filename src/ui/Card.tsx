import { cn } from "@/utils/tw";

const Card = function Card(props: TCardProps) {
  const { children, refetching } = props;

  return (
    <div
      className={cn(
        "bg-surface-card rounded-2xl p-4 transition-opacity",
        refetching && "bg-surface-card animate-pulse",
      )}
    >
      {children}
    </div>
  );
};

export default Card;

type TCardProps = {
  children?: React.ReactNode;
  refetching?: boolean;
};
