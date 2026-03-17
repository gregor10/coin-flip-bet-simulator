import { TCryptoCurrency, TUserBalances } from "@/types/bet";

export type TUserData = {
  balances: TUserBalances;
  preferredCurrency: TCryptoCurrency;
};
