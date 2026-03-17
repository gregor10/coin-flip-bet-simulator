import type { CoinSide } from "@/types/coin";
import type { TCryptoCurrency, TFlipResult } from "@/types/bet";

export async function flipCoin(
  amount: number,
  currency: TCryptoCurrency,
  side: CoinSide,
): Promise<TFlipResult> {
  const res = await fetch("/api/flip", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ amount, currency, side }),
  });

  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.error ?? "Flip request failed");
  }

  return res.json();
}
