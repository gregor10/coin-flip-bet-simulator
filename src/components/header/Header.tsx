import { useState } from "react";
import { currencies, currencyColors } from "@/utils/currencies";
import { cn } from "@/utils/tw";
import Dialog from "@/ui/Dialog";
import { useGame } from "@/data-management/context/GameContext";
import { TCryptoCurrency } from "@/types/bet";

const Header = function Header() {
  const [balancesOpen, setBalancesOpen] = useState(false);
  const { userData, activeCurrency, setActiveCurrency } = useGame();
  const balances = userData?.balances;

  const onCurrencyClick = (currency: TCryptoCurrency) => {
    setActiveCurrency(currency);
    setBalancesOpen(false);
  };

  return (
    <header className="flex items-center justify-between">
      <div className="flex items-center gap-2">
        <span className="font-bold text-lg tracking-tight font-display">
          CoinFlip
        </span>
      </div>

      <div className="hidden md:flex items-center gap-4 bg-surface rounded-lg px-4 py-2">
        {currencies.map((currency) => (
          <div key={currency} className="flex items-center gap-2 text-sm">
            <span
              className={cn(
                "w-4 h-4 rounded-full text-xs font-bold flex items-center justify-center",
                currencyColors[currency],
              )}
            >
              {currency.charAt(0)}
            </span>
            <span className="font-semibold">{balances?.[currency] ?? "—"}</span>
            <span className="text-text-muted text-xs">{currency}</span>
          </div>
        ))}
      </div>

      <button
        type="button"
        className="flex md:hidden bg-surface-card items-center gap-2 text-sm p-1 rounded-md"
        onClick={() => setBalancesOpen(true)}
      >
        <span
          className={cn(
            "w-4 h-4 rounded-full text-xs font-bold flex items-center justify-center",
            currencyColors[activeCurrency],
          )}
        >
          {activeCurrency.charAt(0)}
        </span>
        <span className="font-semibold">
          {balances?.[activeCurrency] ?? "—"}
        </span>
      </button>

      <Dialog
        open={balancesOpen}
        onClose={() => setBalancesOpen(false)}
        className="w-64"
      >
        <div className="flex flex-col gap-1 p-4">
          {currencies.map((currency) => (
            <div
              key={currency}
              className="flex items-center gap-3 text-sm hover:bg-surface rounded-lg p-2"
              onClick={() => onCurrencyClick(currency)}
            >
              <span
                className={cn(
                  "w-5 h-5 rounded-full text-xs font-bold flex items-center justify-center shrink-0",
                  currencyColors[currency],
                )}
              >
                {currency.charAt(0)}
              </span>
              <span className="font-semibold text-text">
                {balances?.[currency] ?? "—"}
              </span>
              <span className="text-text-muted text-xs">{currency}</span>
            </div>
          ))}
        </div>
      </Dialog>
    </header>
  );
};

export default Header;
