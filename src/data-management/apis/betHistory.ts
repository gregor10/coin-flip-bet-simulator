import type {
  TBet,
  TBetHistoryFilters,
  TBetHistoryResponse,
  TBetStats,
} from "@/types/bet";

const STORAGE_KEY = "coinflipBetHistory";

function loadBets(): TBet[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) return JSON.parse(stored);
  } catch (error) {
    console.error("Error loading bets:", error);
  }
  return [];
}

function saveBets(bets: TBet[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(bets));
}

export function addBet(bet: TBet): void {
  const bets = loadBets();
  bets.unshift(bet);
  saveBets(bets);
}

export async function fetchBetHistory(
  filters?: TBetHistoryFilters,
): Promise<TBetHistoryResponse> {
  const bets = loadBets();

  const res = await fetch("/api/bets/filter", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ bets, filters }),
  });

  if (!res.ok) {
    throw new Error("Failed to fetch bet history");
  }

  return res.json();
}

export async function fetchBetStats(): Promise<TBetStats> {
  const bets = loadBets();

  const res = await fetch("/api/bets/stats", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ bets }),
  });

  if (!res.ok) {
    throw new Error("Failed to fetch bet stats");
  }

  return res.json();
}
