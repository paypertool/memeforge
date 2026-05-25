# MemeForge Contracts

Two Solidity sources live here:

| File | Purpose |
|---|---|
| `contracts/MyToken.sol` | Production-grade ERC20 using OpenZeppelin (`ERC20` + `Ownable`). Compile with Hardhat. |
| `contracts/MemeTokenStandalone.sol` | Self-contained ERC20 with the same semantics. Compiled into the frontend so users can deploy from the browser without a Hardhat install. |

## Compile the browser-deploy bytecode

The frontend imports a precompiled ABI + bytecode from
`artifacts/token-launcher/src/contracts/MemeToken.ts`. Regenerate it after
editing `MemeTokenStandalone.sol`:

```bash
pnpm --filter @workspace/contracts compile
```

This uses `solc` directly (no Hardhat needed).

## Hardhat workflow (manual deploys + verification)

```bash
cd contracts
pnpm install
cp .env.example .env       # fill in PRIVATE_KEY + API keys
pnpm hardhat:compile
pnpm deploy:bscTestnet     # or :bsc, :sepolia, :polygon
```

The deploy script reads token parameters from env vars (`TOKEN_NAME`,
`TOKEN_SYMBOL`, `TOKEN_DECIMALS`, `TOKEN_SUPPLY`) and falls back to sane
defaults. After deploy, verify on the explorer with:

```bash
npx hardhat verify --network bscTestnet <address> "Name" "SYMBOL" 18 "1000000000000000000000000000"
```
