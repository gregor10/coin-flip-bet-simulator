import type { TCryptoCurrency, TUserBalances } from "@/types/bet";
import type { TUserData } from "@/types/user";
import { currencies } from "@/utils/currencies";

const STORAGE_KEY = "coinFlipUserData";

const DEFAULT_USER_DATA: TUserData = {
  balances: { BTC: 1000, ETH: 1000, SOL: 1000 },
  preferredCurrency: currencies[0],
};

export function loadUserData(): TUserData {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) return JSON.parse(stored);
  } catch (error) {
    console.error("Error loading user data:", error);
  }
  return { ...DEFAULT_USER_DATA, balances: { ...DEFAULT_USER_DATA.balances } };
}

function saveUserData(data: TUserData): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export function updateBalances(balances: TUserBalances): TUserData {
  const data = loadUserData();
  data.balances = balances;
  saveUserData(data);
  return data;
}

export function updatePreferredCurrency(currency: TCryptoCurrency): TUserData {
  const data = loadUserData();
  data.preferredCurrency = currency;
  saveUserData(data);
  return data;
}

export function applyBalanceChange(
  currency: TCryptoCurrency,
  delta: number,
): TUserData {
  const data = loadUserData();
  data.balances[currency] = data.balances[currency] + delta;
  saveUserData(data);
  return data;
}
