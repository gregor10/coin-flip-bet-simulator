import type { TCryptoCurrency } from "@/types/bet";

export const currencies: TCryptoCurrency[] = ["BTC", "ETH", "SOL"];

export const currencyColors: Record<TCryptoCurrency, string> = {
  BTC: "bg-btc",
  ETH: "bg-eth",
  SOL: "bg-sol",
};
