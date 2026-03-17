import { CoinSide } from "./coin";

export type TCryptoCurrency = "BTC" | "ETH" | "SOL";

export type TBet = {
  id: string;
  amount: number;
  currency: TCryptoCurrency;
  side: CoinSide;
  result: CoinSide;
  isWin: boolean;
  payout: number;
  timestamp: string;
};

export type TUserBalances = {
  BTC: number;
  ETH: number;
  SOL: number;
};

export type TFlipResult = {
  success: boolean;
  result: {
    isWin: boolean;
    resultSide: CoinSide;
    payout: number;
    currency: TCryptoCurrency;
    amount: number;
    timestamp: string;
  };
};

export type TBetHistoryResponse = {
  bets: TBet[];
  total: number;
};

export type TBetHistoryFilters = {
  outcome?: "win" | "loss";
  currency?: TCryptoCurrency;
  search?: string;
};

export type TBetStats = {
  totalBets: number;
  wins: number;
  losses: number;
  biggestWin: number;
  biggestLoss: number;
  profitLoss: Record<TCryptoCurrency, number>;
};
