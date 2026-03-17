import type { NextApiRequest, NextApiResponse } from "next";
import { randomDelay } from "@/utils/delay";

const HISTORY_DISPLAY_LIMIT = 20;

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { bets, filters } = req.body;

  if (!Array.isArray(bets)) {
    return res.status(400).json({ error: "Invalid bets array" });
  }

  let filtered = [...bets];

  if (filters?.outcome) {
    filtered = filtered.filter((b: { isWin: boolean }) =>
      filters.outcome === "win" ? b.isWin : !b.isWin,
    );
  }

  if (filters?.currency) {
    filtered = filtered.filter(
      (b: { currency: string }) => b.currency === filters.currency,
    );
  }

  if (filters?.search) {
    const q = filters.search.trim().toLowerCase();
    const asNumber = Number(q);

    if (!isNaN(asNumber) && q !== "") {
      filtered = filtered.filter(
        (b: { amount: number }) => b.amount === asNumber,
      );
    } else {
      filtered = filtered.filter(
        (b: { isWin: boolean; currency: string }) =>
          (b.isWin ? "win" : "loss").includes(q) ||
          b.currency.toLowerCase().includes(q),
      );
    }
  }

  await randomDelay();

  return res.status(200).json({
    bets: filtered.slice(0, HISTORY_DISPLAY_LIMIT),
    total: filtered.length,
  });
}
