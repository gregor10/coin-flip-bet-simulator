import Card from "@/ui/Card";
import Input from "@/ui/Input";
import Skeleton from "@/ui/Skeleton";
import Table, { type TColumn } from "@/ui/Table";
import { currencyColors } from "@/utils/currencies";
import { CheckCircle2, XCircle } from "lucide-react";
import { cn } from "@/utils/tw";
import useBetHistory from "@/hooks/useBetHistory";
import { useGame } from "@/data-management/context/GameContext";
import type { TBet } from "@/types/bet";

const BetHistory = function BetHistory() {
  const { isAutoBetting } = useGame();
  const { bets, search, setSearch, isHistoryLoading, isHistoryRefetching } =
    useBetHistory();

  if (isHistoryLoading) return <BetHistorySkeleton />;

  return (
    <Card refetching={isHistoryRefetching || isAutoBetting}>
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between gap-3">
          <h3 className="text-sm font-bold uppercase tracking-wider shrink-0">
            Bet History
          </h3>
          <div className="max-w-48">
            <Input
              type="text"
              size="small"
              placeholder="Search..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {bets.length === 0 ? (
          <p className="text-text-muted text-sm text-center py-6">
            No bets placed yet
          </p>
        ) : (
          <>
            <div className="hidden md:block">
              <Table columns={columns} data={bets} />
            </div>

            <div className="flex flex-col gap-2 md:hidden">
              {bets.map((bet) => (
                <HistoryRow key={bet.id} bet={bet} />
              ))}
            </div>
          </>
        )}
      </div>
    </Card>
  );
};

export default BetHistory;

export const BetHistorySkeleton = function BetHistorySkeleton() {
  return (
    <Card>
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between gap-3">
          <Skeleton className="h-5 w-24" />
          <Skeleton className="h-8 w-48" />
        </div>
        <div className="flex flex-col gap-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <Skeleton key={i} className="h-10 w-full" />
          ))}
        </div>
      </div>
    </Card>
  );
};

function formatTime(timestamp: string) {
  return new Date(timestamp).toLocaleString([], {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

const columns: TColumn<TBet>[] = [
  {
    key: "timestamp",
    header: "Time",
    width: "1.5fr",
    cellClassName: "text-text-muted",
    render: (value) => formatTime(String(value)),
  },
  {
    key: "currency",
    header: "Coin",
    render: (_, row) => (
      <span
        className={cn(
          "inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-xs font-bold text-white",
          currencyColors[row.currency],
        )}
      >
        {row.currency}
      </span>
    ),
  },
  {
    key: "amount",
    header: "Bet amount",
  },
  {
    key: "isWin",
    header: "Result",
    align: "right",
    render: (_, row) => (
      <span
        className={cn(
          "text-xs font-bold px-2 py-0.5 rounded",
          row.isWin
            ? "text-win border border-win/30"
            : "text-loss border border-loss/30",
        )}
      >
        {row.isWin ? "WIN" : "LOSS"}
      </span>
    ),
  },
  {
    key: "payout",
    header: "Payout",
    align: "right",
    cellClassName: (row: TBet) =>
      cn("font-semibold", row.payout > 0 && "text-win"),
    render: (_, row) => (row.payout > 0 ? `+${row.payout}` : row.payout),
  },
];

const HistoryRow = function HistoryRow({ bet }: { bet: TBet }) {
  return (
    <div className="flex items-center gap-3 bg-surface rounded-lg px-3 py-3">
      {bet.isWin ? (
        <CheckCircle2 className="w-5 h-5 text-win shrink-0" />
      ) : (
        <XCircle className="w-5 h-5 text-loss shrink-0" />
      )}
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold">
          {bet.amount} {bet.currency}
        </p>
        <p className="text-xs text-text-muted">{formatTime(bet.timestamp)}</p>
      </div>
      <div className="text-right">
        <p
          className={cn(
            "text-sm font-semibold",
            bet.isWin ? "text-win" : "text-loss",
          )}
        >
          {bet.payout > 0 ? `+${bet.payout}` : bet.payout}
        </p>
        <p className="text-xs text-text-muted">{bet.isWin ? "Win" : "Loss"}</p>
      </div>
    </div>
  );
};
