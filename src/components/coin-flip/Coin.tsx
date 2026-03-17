import { CoinSide } from "@/types/coin";
import { Crown, Landmark } from "lucide-react";
import { cn } from "@/utils/tw";

const Coin = function Coin(props: TCoinProps) {
  const { side, selected, spinning, disabled, onClick } = props;

  const onCoinClick = () => {
    onClick?.(side);
  };

  return (
    <button
      className={cn(
        "flex flex-col items-center gap-3",
        disabled ? "cursor-default pointer-events-none" : "cursor-pointer",
      )}
      disabled={disabled}
      onClick={onCoinClick}
    >
      <div
        className={cn(
          "flex items-center justify-center w-24 h-24 md:w-28 md:h-28 rounded-full transition-all",
          selected
            ? "border-3 border-accent"
            : "border-2 border-white/10 bg-white/5",
          spinning && "animate-coin-spin",
        )}
        style={
          selected
            ? {
                background:
                  "linear-gradient(in oklab 145deg, oklab(83.7% 0.016 0.164) 0%, oklab(66.6% 0.083 0.134) 100%)",
              }
            : undefined
        }
      >
        {side === CoinSide.HEADS ? (
          <Crown
            className={cn(
              "w-10 h-10",
              selected ? "text-black" : "text-text-muted",
            )}
          />
        ) : (
          <Landmark
            className={cn(
              "w-10 h-10",
              selected ? "text-black" : "text-text-muted",
            )}
          />
        )}
      </div>
      <span
        className={cn(
          "text-sm font-bold uppercase tracking-wider font-display",
          selected ? "text-accent" : "text-text-muted",
        )}
      >
        {side}
      </span>
    </button>
  );
};

export default Coin;

type TCoinProps = {
  side: CoinSide;
  onClick?: (side: CoinSide) => void;
  selected?: boolean;
  spinning?: boolean;
  disabled?: boolean;
};
