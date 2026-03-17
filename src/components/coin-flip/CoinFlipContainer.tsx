import Coin from "@/components/coin-flip/Coin";
import Card from "@/ui/Card";
import { CoinSide } from "@/types/coin";
import { cn } from "@/utils/tw";
import { TrendingUp, TrendingDown } from "lucide-react";
import { useGame } from "@/data-management/context/GameContext";

const CoinFlipContainer = function CoinFlipContainer() {
  const {
    selectedSide,
    setSelectedSide,
    isAutoBetting,
    isFlipping,
    lastResult,
  } = useGame();

  return (
    <Card>
      <div className="flex flex-col items-center gap-6 pt-4 pb-2">
        <div className="flex items-center gap-8 md:gap-12">
          {Object.values(CoinSide).map((side) => (
            <Coin
              key={side}
              side={side}
              selected={selectedSide === side}
              spinning={isFlipping && selectedSide === side}
              disabled={isFlipping || isAutoBetting}
              onClick={setSelectedSide}
            />
          ))}
        </div>

        {lastResult ? (
          <div
            className={cn(
              "flex items-center gap-3 px-5 py-1 rounded-xl font-display font-bold text-lg tracking-wide",
              lastResult.result.isWin
                ? "bg-win/10 text-win border border-win/20"
                : "bg-loss/10 text-loss border border-loss/20",
            )}
          >
            {lastResult.result.isWin ? (
              <TrendingUp className="w-5 h-5" />
            ) : (
              <TrendingDown className="w-5 h-5" />
            )}
            <span>
              {lastResult.result.isWin ? "+" : "-"}
              {lastResult.result.amount} {lastResult.result.currency}
            </span>
          </div>
        ) : (
          <p className="text-text-muted text-sm leading-[38px]">
            You picked {selectedSide}. Tap the other side to switch.
          </p>
        )}
      </div>
    </Card>
  );
};

export default CoinFlipContainer;
