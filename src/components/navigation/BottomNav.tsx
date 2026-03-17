import { CircleDollarSign, History, BarChart3 } from "lucide-react";
import { cn } from "@/utils/tw";

const BottomNav = function BottomNav(props: TBottomNavProps) {
  const { activeTab, onTabChange } = props;

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-surface-card border-t border-surface-border md:hidden">
      <div className="flex items-center justify-around py-2">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={cn(
                "flex flex-col items-center gap-1 px-4 py-1.5 cursor-pointer transition-colors",
                active ? "text-accent" : "text-text-muted",
              )}
            >
              <Icon className="w-5 h-5" />
              <span className="text-xs font-medium">{tab.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};

export default BottomNav;

export enum MobileTabEnum {
  BET = "bet",
  HISTORY = "history",
  STATS = "stats",
}

const tabs = [
  { id: MobileTabEnum.BET, label: "Bet", icon: CircleDollarSign },
  { id: MobileTabEnum.HISTORY, label: "History", icon: History },
  { id: MobileTabEnum.STATS, label: "Stats", icon: BarChart3 },
];

type TBottomNavProps = {
  activeTab: MobileTabEnum;
  onTabChange: (tab: MobileTabEnum) => void;
};
