import Card from "@/ui/Card";
import { cn } from "@/utils/tw";
import { useGame } from "@/data-management/context/GameContext";
import useBetHistory from "@/hooks/useBetHistory";

const Statistics = function Statistics() {
  const { activeCurrency } = useGame();
  const { statistics, gridItems } = useBetHistory();

  const profitLoss = statistics?.profitLoss?.[activeCurrency] ?? 0;

  return (
    <Card>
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
