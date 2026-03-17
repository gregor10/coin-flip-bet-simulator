import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  fetchBetHistory,
  fetchBetStats,
} from "@/data-management/apis/betHistory";
import useDebounce from "@/hooks/useDebounce";
import type { TBetHistoryFilters } from "@/types/bet";

const useBetHistory = function useBetHistory() {
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounce(search);

  const filters: TBetHistoryFilters | undefined = debouncedSearch
    ? { search: debouncedSearch }
    : undefined;

  const { data: historyData } = useQuery({
    queryKey: ["betHistory", filters],
    queryFn: () => fetchBetHistory(filters),
  });

  const { data: statistics } = useQuery({
    queryKey: ["betStats"],
    queryFn: fetchBetStats,
  });

  const bets = historyData?.bets ?? [];

  const gridItems = [
    {
      label: "Win/Loss Ratio",
      value:
        statistics && (statistics.wins || statistics.losses)
          ? `${statistics.wins}/${statistics.losses}`
          : "—",
      color: "text-text",
    },
    {
      label: "Total Bets",
      value: statistics ? `${statistics.totalBets}` : "0",
      color: "text-text",
    },
    {
      label: "Biggest Win",
      value:
        statistics && statistics.biggestWin > 0
          ? `+${statistics.biggestWin}`
          : "0",
      color: "text-win",
    },
    {
      label: "Biggest Loss",
      value:
        statistics && statistics.biggestLoss < 0
          ? `${statistics.biggestLoss}`
          : "0",
      color: "text-loss",
    },
  ];

  return {
    bets,
    search,
    setSearch,
    statistics,
    gridItems,
  };
};

export default useBetHistory;
