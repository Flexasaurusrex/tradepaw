import "dotenv/config";
import {
  buyBNKR,
  sellBNKR,
  swapToBNKR,
  getBNKRPrice,
  getPortfolio,
  dcaBNKR,
  limitBuyBNKR,
  stopLossBNKR,
  getAutomations,
  ask,
  printResult,
} from "./trader.js";

// ============================================
// CLI entry
// ============================================

const [, , command, ...args] = process.argv;

async function main() {
  if (!process.env.BANKR_API_KEY) {
    console.error("[TradePaw] No BANKR_API_KEY. Set it in .env first.");
    process.exit(1);
  }

  switch (command) {
    case "buy": {
      // tradepaw buy 50
      const usd = parseFloat(args[0]);
      if (isNaN(usd)) return usage("buy <usd_amount>  — e.g. buy 50");
      printResult(await buyBNKR(usd));
      break;
    }

    case "sell": {
      // tradepaw sell 100 | tradepaw sell 50% | tradepaw sell 10 BNKR
      const amount = args[0];
      if (!amount) return usage("sell <amount|percent>  — e.g. sell 50% or sell 10 BNKR");
      printResult(await sellBNKR(amount));
      break;
    }

    case "swap": {
      // tradepaw swap ETH 0.1
      const [fromToken, amount] = args;
      if (!fromToken || !amount) return usage("swap <token> <amount>  — e.g. swap ETH 0.1");
      printResult(await swapToBNKR(fromToken, amount));
      break;
    }

    case "price": {
      printResult(await getBNKRPrice());
      break;
    }

    case "portfolio": {
      printResult(await getPortfolio());
      break;
    }

    case "dca": {
      // tradepaw dca 25 week [3 months]
      const usd = parseFloat(args[0]);
      const frequency = args[1];
      const duration = args.slice(2).join(" ") || undefined;
      if (isNaN(usd) || !frequency) return usage("dca <usd> <frequency> [duration]  — e.g. dca 25 week 3 months");
      printResult(await dcaBNKR(usd, frequency, duration));
      break;
    }

    case "limit": {
      // tradepaw limit 100 0.05
      const usd = parseFloat(args[0]);
      const price = parseFloat(args[1]);
      if (isNaN(usd) || isNaN(price)) return usage("limit <usd_amount> <target_price>  — e.g. limit 100 0.05");
      printResult(await limitBuyBNKR(usd, price));
      break;
    }

    case "stoploss": {
      // tradepaw stoploss 0.06
      const price = parseFloat(args[0]);
      if (isNaN(price)) return usage("stoploss <price>  — e.g. stoploss 0.06");
      printResult(await stopLossBNKR(price));
      break;
    }

    case "automations":
    case "status": {
      printResult(await getAutomations());
      break;
    }

    case "ask": {
      // tradepaw ask What are the top gainers today?
      const prompt = args.join(" ");
      if (!prompt) return usage("ask <prompt>  — e.g. ask What is the TVL on Aave?");
      printResult(await ask(prompt));
      break;
    }

    default: {
      console.log(`
TradePaw — BNKR trading cat of the OpenPaw network

Commands:
  buy <usd>                    Buy BNKR (e.g. buy 50)
  sell <amount|percent>        Sell BNKR (e.g. sell 50% or sell 10)
  swap <token> <amount>        Swap into BNKR (e.g. swap ETH 0.1)
  price                        Current BNKR price
  portfolio                    Show portfolio
  dca <usd> <freq> [dur]       Set DCA (e.g. dca 25 week 3 months)
  limit <usd> <price>          Limit buy (e.g. limit 100 0.05)
  stoploss <price>             Set stop-loss
  automations                  Show active automations
  ask <prompt>                 Ask Bankr anything

Chain: ${process.env.BNKR_CHAIN || "base"}
Max trade: $${process.env.MAX_TRADE_USD || 500}
Autonomous: ${process.env.AUTONOMOUS || "false"}
`);
    }
  }
}

function usage(hint: string) {
  console.error(`Usage: tradepaw ${hint}`);
  process.exit(1);
}

main().catch((err: unknown) => {
  console.error("[TradePaw]", err instanceof Error ? err.message : err);
  process.exit(1);
});
