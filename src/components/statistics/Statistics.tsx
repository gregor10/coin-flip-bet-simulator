import Card from "@/ui/Card";
import Skeleton from "@/ui/Skeleton";
import { cn } from "@/utils/tw";
import { useGame } from "@/data-management/context/GameContext";
import useBetHistory from "@/hooks/useBetHistory";

const Statistics = function Statistics() {
  const { isAutoBetting, activeCurrency } = useGame();
  const { statistics, gridItems, isStatsLoading, isStatsRefetching } =
    useBetHistory();

  if (isStatsLoading) return <StatisticsSkeleton />;

  const profitLoss = statistics?.profitLoss?.[activeCurrency] ?? 0;

  return (
    <Card refetching={isStatsRefetching || isAutoBetting}>
      <div className="flex flex-col gap-4">
        <h3 className="text-sm font-bold uppercase tracking-wider">
          Statistics
        </h3>

        <div className="grid grid-cols-2 gap-3">
          {gridItems.map((item) => (
            <div key={item.label} className="bg-surface rounded-lg p-3">
              <p className="text-xs text-text-muted mb-1">{item.label}</p>
              <p className={cn("text-xl font-bold", item.color)}>
                {item.value}
              </p>
            </div>
          ))}
        </div>

        <div className="bg-surface rounded-lg p-4">
          <p className="text-xs text-text-muted mb-1">Current Profit / Loss</p>
          <p
            className={cn(
              "text-3xl font-bold",
              profitLoss > 0 && "text-win",
              profitLoss < 0 && "text-loss",
            )}
          >
            {profitLoss > 0 ? "+" : ""}
            {profitLoss} <span className="text-lg">{activeCurrency}</span>
          </p>
        </div>
      </div>
    </Card>
  );
};

export default Statistics;

export const StatisticsSkeleton = function StatisticsSkeleton() {
  return (
    <Card>
      <div className="flex flex-col gap-4">
        <Skeleton className="h-5 w-20" />
        <div className="grid grid-cols-2 gap-3">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-16 w-full" />
          ))}
        </div>
        <Skeleton className="h-20 w-full" />
      </div>
    </Card>
  );
};
