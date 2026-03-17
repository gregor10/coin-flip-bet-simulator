import { useCallback, useRef, useState } from "react";
import { useGame } from "@/data-management/context/GameContext";

const useAutoBet = function useAutoBet() {
  const {
    userData,
    betAmount,
    setBetAmount,
    activeCurrency,
    isAutoBetting,
    setIsAutoBetting,
    placeBet,
    isFlipping,
  } = useGame();

  const [martingale, setMartingale] = useState(false);
  const [stopWin, setStopWin] = useState("");
  const [stopLoss, setStopLoss] = useState("");
  const [roundProfit, setRoundProfit] = useState(0);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const abortRef = useRef(false);

  const stop = useCallback(() => {
    abortRef.current = true;
    setIsAutoBetting(false);
    setToastMessage("Auto bet stopped");
  }, [setIsAutoBetting]);

  const start = useCallback(async () => {
    if (!betAmount || betAmount <= 0) return;

    abortRef.current = false;
    setIsAutoBetting(true);
    setRoundProfit(0);
    setToastMessage(null);

    let currentBet = betAmount;
    let profit = 0;
    let stopReason = "";
    const stopWinAmount = stopWin ? Number(stopWin) : null;
    const stopLossAmount = stopLoss ? Number(stopLoss) : null;

    while (!abortRef.current) {
      if (!userData) {
        stopReason = "User data not found";
        break;
      }

      if (userData.balances[activeCurrency] < currentBet) {
        stopReason = "Stopped due to insufficient balance";
        break;
      }

      setBetAmount(currentBet);

      try {
        await new Promise((resolve) => setTimeout(resolve, 1000));
        const result = await placeBet(currentBet);
        const delta = result.result.payout - result.result.amount;
        profit += delta;
        setRoundProfit(profit);

        // Martingale: double after loss, reset after win
        if (martingale) {
          currentBet = result.result.isWin ? betAmount : currentBet * 2;
        }

        // Check stop conditions
        if (stopWinAmount !== null && profit >= stopWinAmount) {
          stopReason = `Stop win reached (+${profit})`;
          break;
        }
        if (stopLossAmount !== null && profit <= -stopLossAmount) {
          stopReason = `Stop loss reached (${profit})`;
          break;
        }
      } catch (error) {
        console.error(error);
        stopReason = `Bet failed: ${error}`;
        break;
      }
    }

    if (!abortRef.current && stopReason) {
      setToastMessage(stopReason);
    }

    setIsAutoBetting(false);
  }, [
    userData,
    betAmount,
    setBetAmount,
    placeBet,
    martingale,
    stopWin,
    stopLoss,
    activeCurrency,
    setIsAutoBetting,
  ]);

  return {
    martingale,
    setMartingale,
    stopWin,
    setStopWin,
    stopLoss,
    setStopLoss,
    roundProfit,
    toastMessage,
    setToastMessage,
    isAutoBetting,
    isAutoBetDisabled: !betAmount || (isFlipping && !isAutoBetting),
    start,
    stop,
  };
};

export default useAutoBet;
