import { useState } from "react";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import {
  fetchBetHistory,
  fetchBetStats,
} from "@/data-management/apis/betHistory";
import useDebounce from "@/hooks/useDebounce";
import type { TBetHistoryFilters } from "@/types/bet";

const STALE_TIME = 5 * 60_000;

const useBetHistory = function useBetHistory() {
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounce(search);

  const filters: TBetHistoryFilters | undefined = debouncedSearch
    ? { search: debouncedSearch }
    : undefined;

  const {
    data: historyData,
    isLoading: isHistoryLoading,
    isRefetching: isHistoryRefetching,
  } = useQuery({
    queryKey: ["betHistory", filters],
    queryFn: () => fetchBetHistory(filters),
    placeholderData: keepPreviousData,
    staleTime: STALE_TIME,
  });

  const {
    data: statistics,
    isLoading: isStatsLoading,
    isRefetching: isStatsRefetching,
  } = useQuery({
    queryKey: ["betStats"],
    queryFn: fetchBetStats,
    staleTime: STALE_TIME,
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
    isHistoryLoading,
    isHistoryRefetching,
    isStatsLoading,
    isStatsRefetching,
  };
};

export default useBetHistory;
