import type { NextApiRequest, NextApiResponse } from "next";
import { CoinSide } from "@/types/coin";

const VALID_SIDES = Object.values(CoinSide) as string[];

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse,
) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { amount, currency, side } = req.body;

  if (typeof amount !== "number" || amount <= 0) {
    return res.status(400).json({ error: "Invalid bet amount" });
  }

  if (!["BTC", "ETH", "SOL"].includes(currency)) {
    return res.status(400).json({ error: "Invalid currency" });
  }

  if (!VALID_SIDES.includes(side)) {
    return res.status(400).json({ error: "Invalid coin side" });
  }

  const responseTime = Math.floor(Math.random() * 2700) + 300;
  await new Promise((resolve) => setTimeout(resolve, responseTime));

  const resultSide = Math.random() >= 0.5 ? CoinSide.HEADS : CoinSide.TAILS;
  const isWin = resultSide === side;
  const payout = isWin ? amount * 2 : 0;

  return res.status(200).json({
    success: true,
    result: {
      isWin,
      resultSide,
      payout,
      currency,
      amount,
      timestamp: new Date().toISOString(),
    },
  });
}
