import { execute, type JobStatusResponse } from "./bankr-client.js";

const CHAIN = process.env.BNKR_CHAIN || "base";
const MAX_TRADE_USD = Number(process.env.MAX_TRADE_USD || 500);

// ============================================
// Trade result summary
// ============================================

export interface TradeResult {
  success: boolean;
  prompt: string;
  response?: string;
  txCount: number;
  processingMs?: number;
  error?: string;
}

function summarize(prompt: string, job: JobStatusResponse): TradeResult {
  return {
    success: job.status === "completed",
    prompt,
    response: job.response,
    txCount: job.transactions?.length ?? 0,
    processingMs: job.processingTime,
    error: job.status === "failed" ? (job.error ?? "unknown error") : undefined,
  };
}

function log(msg: string) {
  console.log(`[TradePaw] ${msg}`);
}

// ============================================
// Core trading actions
// ============================================

/** Buy BNKR with a USD amount. */
export async function buyBNKR(usdAmount: number): Promise<TradeResult> {
  if (usdAmount > MAX_TRADE_USD) {
    throw new Error(`Amount $${usdAmount} exceeds MAX_TRADE_USD ($${MAX_TRADE_USD})`);
  }
  const prompt = `Buy $${usdAmount} of BNKR on ${CHAIN}`;
  log(`Pouncing. ${prompt}`);
  const job = await execute(prompt, (msg) => log(msg));
  return summarize(prompt, job);
}

/** Sell BNKR — accepts USD amount, token amount, or percentage string (e.g. "50%"). */
export async function sellBNKR(amount: string | number): Promise<TradeResult> {
  const amountStr = typeof amount === "number" ? `${amount} BNKR` : amount;
  const prompt = `Sell ${amountStr} of BNKR on ${CHAIN}`;
  log(`Exiting. ${prompt}`);
  const job = await execute(prompt, (msg) => log(msg));
  return summarize(prompt, job);
}

/** Swap another token into BNKR. */
export async function swapToBNKR(fromToken: string, amount: string | number): Promise<TradeResult> {
  const amountStr = typeof amount === "number" ? `${amount} ${fromToken}` : amount;
  const prompt = `Swap ${amountStr} ${fromToken} for BNKR on ${CHAIN}`;
  log(`Hunting. ${prompt}`);
  const job = await execute(prompt, (msg) => log(msg));
  return summarize(prompt, job);
}

/** Get current BNKR price. */
export async function getBNKRPrice(): Promise<TradeResult> {
  const prompt = "What is the current price of BNKR?";
  log("Stalking the chart...");
  const job = await execute(prompt, (msg) => log(msg));
  return summarize(prompt, job);
}

/** Get portfolio balance. */
export async function getPortfolio(): Promise<TradeResult> {
  const prompt = "Show my portfolio balance";
  log("Checking territory...");
  const job = await execute(prompt, (msg) => log(msg));
  return summarize(prompt, job);
}

/** Set up a DCA schedule into BNKR. */
export async function dcaBNKR(usdAmount: number, frequency: string, duration?: string): Promise<TradeResult> {
  const durationStr = duration ? ` for ${duration}` : "";
  const prompt = `DCA $${usdAmount} into BNKR every ${frequency}${durationStr}`;
  log(`Patience. ${prompt}`);
  const job = await execute(prompt, (msg) => log(msg));
  return summarize(prompt, job);
}

/** Set a limit buy order for BNKR. */
export async function limitBuyBNKR(usdAmount: number, targetPrice: number): Promise<TradeResult> {
  const prompt = `Set a limit order to buy $${usdAmount} of BNKR at $${targetPrice}`;
  log(`Setting trap. ${prompt}`);
  const job = await execute(prompt, (msg) => log(msg));
  return summarize(prompt, job);
}

/** Set a stop-loss on BNKR. */
export async function stopLossBNKR(triggerPrice: number): Promise<TradeResult> {
  const prompt = `Set stop loss for my BNKR at $${triggerPrice}`;
  log(`Safety net at $${triggerPrice}.`);
  const job = await execute(prompt, (msg) => log(msg));
  return summarize(prompt, job);
}

/** List all active automations. */
export async function getAutomations(): Promise<TradeResult> {
  const prompt = "Show my automations";
  log("Checking active orders...");
  const job = await execute(prompt, (msg) => log(msg));
  return summarize(prompt, job);
}

/** Run a freeform Bankr prompt — for anything not covered above. */
export async function ask(prompt: string): Promise<TradeResult> {
  log(`Asking: ${prompt}`);
  const job = await execute(prompt, (msg) => log(msg));
  return summarize(prompt, job);
}

// ============================================
// Print helper
// ============================================

export function printResult(result: TradeResult) {
  if (result.success) {
    console.log(`\n${result.response ?? "Done."}`);
    if (result.txCount > 0) {
      console.log(`[${result.txCount} transaction(s) executed | ${result.processingMs}ms]`);
    }
  } else {
    console.error(`\nFailed: ${result.error}`);
  }
}
