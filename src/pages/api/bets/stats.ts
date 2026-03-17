import type { NextApiRequest, NextApiResponse } from "next";
import type { TBet, TCryptoCurrency } from "@/types/bet";
import { randomDelay } from "@/utils/delay";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { bets }: { bets: TBet[] } = req.body;

  if (!Array.isArray(bets)) {
    return res.status(400).json({ error: "Invalid bets array" });
  }

  const wins = bets.filter((b: { isWin: boolean }) => b.isWin).length;
  const losses = bets.length - wins;

  const profitLoss: Record<TCryptoCurrency, number> = {
    BTC: 0,
    ETH: 0,
    SOL: 0,
  };
  let biggestWin = 0;
  let biggestLoss = 0;

  for (const bet of bets) {
    const net = bet.isWin ? bet.amount : -bet.amount;
    profitLoss[bet.currency] += net;
    if (net > biggestWin) biggestWin = net;
    if (net < biggestLoss) biggestLoss = net;
  }

  await randomDelay();

  return res.status(200).json({
    totalBets: bets.length,
    wins,
    losses,
    biggestWin,
    biggestLoss,
    profitLoss,
  });
}
