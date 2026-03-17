import Head from "next/head";
import { useRouter } from "next/router";
import Header from "@/components/header/Header";
import CoinFlipContainer from "@/components/coin-flip/CoinFlipContainer";
import BetControls from "@/components/betting/BetControls";
import AutoBet from "@/components/betting/AutoBet";
import Statistics from "@/components/statistics/Statistics";
import BetHistory from "@/components/history/BetHistory";
import BottomNav, { MobileTabEnum } from "@/components/navigation/BottomNav";

const CoinFlipBetSimulatorPage = function CoinFlipBetSimulatorPage() {
  const router = useRouter();
  const rawTab = router.query.tab;

  const mobileTab: MobileTabEnum = Object.values(MobileTabEnum).includes(
    rawTab as MobileTabEnum,
  )
    ? (rawTab as MobileTabEnum)
    : MobileTabEnum.BET;

  const setMobileTab = (tab: MobileTabEnum) => {
    router.replace(
      { query: tab === MobileTabEnum.BET ? {} : { tab } },
      undefined,
      {
        shallow: true,
      },
    );
  };

  return (
    <div className="min-h-screen pb-16 md:pb-0">
      <Head>
        <title>Coin Flip Bet Simulator</title>
      </Head>
      <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-4">
        <Header />

        {/* Desktop: two columns */}
        <div className="hidden md:grid md:grid-cols-1 lg:grid-cols-[1fr_500px] gap-6">
          <div className="flex flex-col gap-6">
            <CoinFlipContainer />
            <BetControls />
            <AutoBet />
          </div>

          <div className="flex flex-col gap-6">
            <Statistics />
            <BetHistory />
          </div>
        </div>

        {/* Mobile: tab-based */}
        <div className="md:hidden">
          {mobileTab === MobileTabEnum.BET && (
            <div className="flex flex-col gap-4">
              <CoinFlipContainer />
              <BetControls />
              <AutoBet />
            </div>
          )}

          {mobileTab === MobileTabEnum.HISTORY && (
            <div className="flex flex-col gap-4">
              <BetHistory />
            </div>
          )}

          {mobileTab === MobileTabEnum.STATS && <Statistics />}
        </div>
      </div>

      <BottomNav activeTab={mobileTab} onTabChange={setMobileTab} />
    </div>
  );
};

export default CoinFlipBetSimulatorPage;
