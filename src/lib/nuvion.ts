import "server-only";
import { Nuvion, type Account, type FxQuote as Quote, type Transfer } from "@umohpyro/nuvion";
import { getConfig } from "@/lib/config";

/** The Nuvion SDK for one key. `sandbox` is fixed here, so this app can't be pointed at real money. */
export const nuvionFor = (apiKey: string) => new Nuvion({ apiKey, environment: "sandbox" });

/** The SDK with the visitor's own key. Server-only: the key never reaches the browser. */
export const nuvion = async () => nuvionFor((await getConfig()).apiKey);

/* ---------- The SDK's records, plus the fields this app reads that it doesn't type ---------- */

export type ApiAccount = Account & { display_name: string; nuvion_ban: string };

export type TransferStatus = "new" | "pending" | "successful" | "failed";

export type ApiTransfer = Transfer & {
  status: TransferStatus;
  counterparty_id?: string;
  applicable_fee: number;
  meta?: { fx_quote_id?: string; provider_reference?: string | null };
};

export type FxQuote = Quote & { created: number };

export interface PaymentDetail {
  id: string;
  payment_method: string;
  currency: string;
}
