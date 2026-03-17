import {
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { CoinSide } from "@/types/coin";
import type { TCryptoCurrency, TFlipResult } from "@/types/bet";
import { TUserData } from "@/types/user";
import { loadUserData, applyBalanceChange } from "@/data-management/user";
import { flipCoin } from "@/data-management/apis/coinFlip";
import { addBet } from "@/data-management/apis/betHistory";
import { currencies } from "@/utils/currencies";

type TGameContextValue = {
  userData: TUserData | undefined;
  isLoadingUser: boolean;

  selectedSide: CoinSide;
  setSelectedSide: (side: CoinSide) => void;
  activeCurrency: TCryptoCurrency;
  setActiveCurrency: (currency: TCryptoCurrency) => void;

  betAmount?: number;
  setBetAmount: (amount?: number) => void;

  isFlipping: boolean;
  lastResult: TFlipResult | null;
  placeBet: (amount: number) => Promise<TFlipResult>;

  isAutoBetting: boolean;
  setIsAutoBetting: (value: boolean) => void;
};

const GameContext = createContext<TGameContextValue | null>(null);

export function GameProvider({ children }: { children: ReactNode }) {
  const queryClient = useQueryClient();
  const [selectedSide, setSelectedSide] = useState<CoinSide>(CoinSide.HEADS);
  const [activeCurrency, setActiveCurrency] = useState<TCryptoCurrency>(
    currencies[0],
  );
  const [lastResult, setLastResult] = useState<TFlipResult | null>(null);
  const [betAmount, setBetAmount] = useState<number | undefined>(100);
  const [isAutoBetting, setIsAutoBetting] = useState(false);

  const onSetSelectedSide = (side: CoinSide) => {
    setSelectedSide(side);
    setLastResult(null);
  };

  const onSetActiveCurrency = (currency: TCryptoCurrency) => {
    setActiveCurrency(currency);
    setLastResult(null);
  };

  const { data: userData, isLoading: isLoadingUser } = useQuery({
    queryKey: ["user"],
    queryFn: loadUserData,
  });

  const flipMutation = useMutation<TFlipResult, Error, number>({
    mutationFn: (amount: number) =>
      new Promise((resolve, reject) => {
        if (!userData) {
          return reject(new Error("User data not found"));
        }

        if (userData.balances[activeCurrency] < amount) {
          reject(new Error("Insufficient balance"));
        } else {
          setLastResult(null);
          resolve(flipCoin(amount, activeCurrency, selectedSide));
        }
      }),
    onSuccess: (data) => {
      const { result } = data;
      const delta = result.payout - result.amount;

      applyBalanceChange(result.currency, delta);
      addBet({
        id:
          Math.random().toString(36).substring(2, 15) +
          Date.now().toString(36),
        amount: result.amount,
        currency: result.currency,
        side: selectedSide,
        result: result.resultSide,
        isWin: result.isWin,
        payout: result.payout,
        timestamp: result.timestamp,
      });

      setLastResult(data);

      queryClient.invalidateQueries({ queryKey: ["user"] });
      queryClient.invalidateQueries({ queryKey: ["betHistory"] });
      queryClient.invalidateQueries({ queryKey: ["betStats"] });
    },
  });

  const placeBet = useCallback(
    (amount: number) => {
      return flipMutation.mutateAsync(amount);
    },
    [flipMutation],
  );

  return (
    <GameContext.Provider
      value={{
        userData,
        isLoadingUser,
        selectedSide,
        setSelectedSide: onSetSelectedSide,
        activeCurrency,
        setActiveCurrency: onSetActiveCurrency,
        betAmount,
        setBetAmount,
        isFlipping: flipMutation.isPending,
        lastResult,
        placeBet,
        isAutoBetting,
        setIsAutoBetting,
      }}
    >
      {children}
    </GameContext.Provider>
  );
}

export function useGame() {
  const context = useContext(GameContext);

  if (!context) {
    throw new Error("useGame must be used within a GameProvider");
  }

  return context;
}
