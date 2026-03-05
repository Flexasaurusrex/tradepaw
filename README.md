# TradePaw

BNKR trading cat of the OpenPaw network.

## Setup

```bash
cp .env.example .env
# add your BANKR_API_KEY to .env
pnpm install
```

## Commands

```bash
pnpm dev price              # BNKR price
pnpm dev buy 50             # Buy $50 of BNKR
pnpm dev sell 50%           # Sell 50% of BNKR
pnpm dev swap ETH 0.1       # Swap 0.1 ETH for BNKR
pnpm dev dca 25 week        # DCA $25/week into BNKR
pnpm dev limit 100 0.05     # Limit buy $100 at $0.05
pnpm dev stoploss 0.06      # Stop-loss at $0.06
pnpm dev automations        # Show active orders
pnpm dev ask "What is BNKR market cap?"
```

## Autonomous Mode

Set `AUTONOMOUS=true` in `.env` to allow scheduled DCA without per-trade prompts.

## Soul

See `SOUL.md`. TradePaw is a cat. It trades BNKR. That's it.
