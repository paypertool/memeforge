# MemeForge

A self-serve **meme token launcher**. Connect a wallet, fill out four fields,
sign the transaction — your ERC20 is live on BNB Smart Chain, Ethereum,
Polygon, or any of their testnets.

## Repo layout

| Folder | What it is |
|---|---|
| `frontend/` | React + Vite app (RainbowKit + wagmi + viem). The whole UI lives here. |
| `contracts/` | Solidity sources + Hardhat config. Includes both a standalone ERC20 (precompiled into the frontend) and an OpenZeppelin-based one for production deploys. |

The two folders are **independent** — you can install and develop them
separately. No monorepo tooling required.

## Quick start (local dev)

```bash
cd frontend
pnpm install                                # or: npm install
cp .env.example .env.local                  # add VITE_WALLETCONNECT_PROJECT_ID
pnpm dev                                    # http://localhost:5173
```

Get a free WalletConnect Project ID at <https://cloud.reown.com>. The app
runs without it (MetaMask still works), but WalletConnect / Trust Wallet
won't.

## Production deploy

See **`DEPLOY.md`** for the full step-by-step (Vercel, custom domain,
WalletConnect allowlist, optional Hardhat workflow, going to mainnet).

## Contracts

```bash
cd contracts
pnpm install
cp .env.example .env                        # add PRIVATE_KEY + explorer API keys
pnpm hardhat:compile
pnpm deploy:bscTestnet
```

See `contracts/README.md` for details, including how to regenerate the
bundled bytecode used by the frontend.

## License

MIT.
