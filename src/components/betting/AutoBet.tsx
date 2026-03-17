import Card from "@/ui/Card";
import Button from "@/ui/Button";
import Input from "@/ui/Input";
import Switch from "@/ui/Switch";
import Toast from "@/ui/Toast";
import useAutoBet from "@/hooks/useAutoBet";

const AutoBet = function AutoBet() {
  const {
    martingale,
    setMartingale,
    stopWin,
    setStopWin,
    stopLoss,
    setStopLoss,
    roundProfit,
    toastMessage,
    setToastMessage,
    isAutoBetting,
    isAutoBetDisabled,
    start,
    stop,
  } = useAutoBet();

  const toggleAutoBet = isAutoBetting ? stop : start;

  const autoBetButtonText = (
    isAutoBetting ? "stop auto bet" : "start auto bet"
  ).toUpperCase();

  return (
    <Card>
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold uppercase tracking-wider">
            Auto Bet
          </h3>
          <Switch
            label="Martingale"
            checked={martingale}
            onChange={setMartingale}
            disabled={isAutoBetting}
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-xs text-text-muted font-semibold tracking-wider uppercase mb-2 block">
              Stop Win
            </label>
            <Input
              type="number"
              min={0}
              placeholder="No limit"
              value={stopWin}
              onChange={(e) => setStopWin(e.target.value)}
              disabled={isAutoBetting}
            />
          </div>
          <div>
            <label className="text-xs text-text-muted font-semibold tracking-wider uppercase mb-2 block">
              Stop Loss
            </label>
            <Input
              type="number"
              min={0}
              placeholder="No limit"
              value={stopLoss}
              onChange={(e) => setStopLoss(e.target.value)}
              disabled={isAutoBetting}
            />
          </div>
        </div>

        {isAutoBetting && roundProfit !== 0 && (
          <p
            className={`text-sm font-semibold text-center ${roundProfit > 0 ? "text-win" : "text-loss"}`}
          >
            Session: {roundProfit > 0 ? "+" : ""}
            {roundProfit}
          </p>
        )}

        <Button
          variant="outline"
          onClick={toggleAutoBet}
          disabled={isAutoBetDisabled}
        >
          {autoBetButtonText}
        </Button>
      </div>

      <Toast
        message={toastMessage ?? ""}
        open={!!toastMessage}
        onClose={() => setToastMessage(null)}
      />
    </Card>
  );
};

export default AutoBet;
