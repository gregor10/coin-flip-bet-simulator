import { useState } from "react";
import Card from "@/ui/Card";
import Button from "@/ui/Button";
import Input from "@/ui/Input";
import Tabs from "@/ui/Tabs";
import Toast from "@/ui/Toast";
import { currencies } from "@/utils/currencies";
import { cn } from "@/utils/tw";
import { useGame } from "@/data-management/context/GameContext";
import { TCryptoCurrency } from "@/types/bet";

const BetControls = function BetControls() {
  const {
    userData,
    activeCurrency,
    setActiveCurrency,
    betAmount,
    setBetAmount,
    isAutoBetting,
    placeBet,
    isFlipping,
  } = useGame();
  const [error, setError] = useState<string | null>(null);

  const maxAmountForCurrency = userData?.balances[activeCurrency] ?? 0;
  const canBet = betAmount && !isFlipping && !isAutoBetting;

  const onBetClick = (bet: string) => {
    setBetAmount(convertBetToAmount(bet, maxAmountForCurrency));
  };

  const onAmountInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.value === "") return setBetAmount();

    const newAmount = parseInt(e.target.value, 10);
    if (Number.isNaN(newAmount)) return;

    setBetAmount(newAmount);
  };

  const onPlaceBetClick = () => {
    if (!betAmount) return;
    placeBet(betAmount).catch((err: Error) => {
      setError(err.message);
    });
  };

  const onChangeCurrency = (currency: TCryptoCurrency) => {
    setActiveCurrency(currency);
    setBetAmount(100);
  };

  const betButtonText = (
    isAutoBetting ? "Running auto bet" : "Place bet"
  ).toUpperCase();

  return (
    <Card>
      <div className="flex flex-col gap-4">
        <Tabs
          items={currencies}
          value={activeCurrency}
          onChange={onChangeCurrency}
          disabled={isAutoBetting}
          className="grid grid-cols-3 gap-2 bg-surface rounded-lg p-1"
        />

        <div>
          <label className="text-xs text-text-muted font-semibold tracking-wider uppercase mb-2 block">
            Bet Amount
          </label>
          <Input
            type="number"
            min={0}
            max={1000}
            value={betAmount}
            onChange={onAmountInputChange}
            disabled={isAutoBetting}
            className="text-lg"
          />
        </div>

        <div className="grid grid-cols-5 gap-2">
          {BETS.map((bet) => (
            <Button
              key={bet}
              variant="ghost"
              size="small"
              onClick={() => onBetClick(bet)}
              disabled={isAutoBetting}
              className={cn(
                convertBetToAmount(bet, maxAmountForCurrency) === betAmount &&
                  "border-accent/50 text-text font-semibold bg-accent/5",
              )}
            >
              {bet}
            </Button>
          ))}
        </div>

        <Button onClick={onPlaceBetClick} disabled={!canBet}>
          {betButtonText}
        </Button>
      </div>

      <Toast
        message={error ?? ""}
        open={!!error}
        onClose={() => setError(null)}
      />
    </Card>
  );
};

export default BetControls;

const BETS = ["10", "50", "100", "500", "MAX"];

const convertBetToAmount = (bet: string, maxAmount: number) => {
  return bet === "MAX" ? maxAmount : parseInt(bet, 10);
};
