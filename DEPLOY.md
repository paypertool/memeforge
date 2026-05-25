# Deploying MemeForge

A full path from "I just unzipped this folder" to "the app is live on my own
domain and people are launching tokens on it."

---

## 0. What you'll need

- **Node.js 20+** and **pnpm 9+** ([install pnpm](https://pnpm.io/installation))
  — or use npm/yarn if you prefer
- A **GitHub account** (to host the code + auto-deploy)
- **MetaMask** browser extension
- A **WalletConnect Cloud project ID** — free at <https://cloud.reown.com>
- A small amount of **testnet BNB** (free from the
  [BNB testnet faucet](https://www.bnbchain.org/en/testnet-faucet))
- A **hosting account** — Vercel is the simplest (free tier works);
  Netlify / Cloudflare Pages work identically

---

## 1. Push to GitHub

```bash
cd memeforge
git init
git add .
git commit -m "initial commit"

# Create a new empty repo at https://github.com/new, then:
git remote add origin git@github.com:YOUR_USER/memeforge.git
git branch -M main
git push -u origin main
```

---

## 2. Run it locally

```bash
cd frontend
pnpm install
cp .env.example .env.local
# edit .env.local and paste in your WalletConnect Project ID
pnpm dev
```

Open <http://localhost:5173>. Connect MetaMask, switch to **BNB Smart Chain
Testnet**, click **Launch token**, fill out the form, and deploy. The full
flow should work end-to-end against the testnet.

---

## 3. Deploy the frontend to Vercel

1. Sign in to <https://vercel.com> with GitHub.
2. **Add New → Project**, pick your repo.
3. **Framework preset:** Vite.
4. **Root directory:** `frontend`.
5. **Build command:** `pnpm run build` (auto-detected).
6. **Output directory:** `dist` (auto-detected).
7. **Environment variables:** add `VITE_WALLETCONNECT_PROJECT_ID`.
8. Click **Deploy**.

You'll get a `your-app.vercel.app` URL in ~60 seconds. Add a custom domain
in **Vercel → Settings → Domains**.

**Other hosts** — the build output is plain static files (`frontend/dist/`),
so Netlify, Cloudflare Pages, GitHub Pages, S3+CloudFront, etc. work the
same way. Build with `pnpm run build`, deploy the `dist/` folder.

---

## 4. Lock down the WalletConnect project

In <https://cloud.reown.com>, open your project and add your production
domain (e.g. `https://memeforge.app`) to the **Allowlist**. This stops
others from spending your WC quota.

---

## 5. (Optional) Use your own contract via Hardhat

The frontend ships with a precompiled self-contained ERC20. For production
launches you'll probably want OpenZeppelin's audited ERC20 + source
verification on the block explorer. That's what `contracts/` is for.

```bash
cd contracts
pnpm install
cp .env.example .env
# Fill in:
#   PRIVATE_KEY           – deployer wallet's private key
#   BSCSCAN_API_KEY       – https://bscscan.com/myapikey
#   ETHERSCAN_API_KEY     – https://etherscan.io/myapikey
#   POLYGONSCAN_API_KEY   – https://polygonscan.com/myapikey
```

Deploy one token manually (uses `MyToken.sol`, the OpenZeppelin one):

```bash
TOKEN_NAME="Doge Inu" \
TOKEN_SYMBOL="DOGE" \
TOKEN_DECIMALS=18 \
TOKEN_SUPPLY=1000000000 \
pnpm deploy:bscTestnet
```

Verify source on the explorer:

```bash
npx hardhat verify --network bscTestnet <ADDRESS> \
  "Doge Inu" "DOGE" 18 "1000000000000000000000000000"
```

**To make the frontend deploy the OZ version instead of the bundled
standalone one:** run `pnpm hardhat:compile`, then copy the `abi` and
`bytecode` from `contracts/artifacts/contracts/MyToken.sol/MyToken.json`
into `frontend/src/contracts/MemeToken.ts` (replace `MEME_TOKEN_ABI` and
`MEME_TOKEN_BYTECODE`). The constructor signature matches — no other code
change needed.

---

## 6. Mainnet checklist

Before flipping from testnet to **real money** networks:

- ☐ Test the full flow on BNB Testnet and Sepolia until it's boring.
- ☐ Change the default chain in `frontend/src/lib/wagmi.ts` from
  `bscTestnet.id` to `bsc.id` (or whatever mainnet you want as default).
- ☐ Get a contract audit if you're going to charge users a fee or hold
  funds. The current design is non-custodial (you never touch user
  tokens) — keep it that way.
- ☐ Add a legal disclaimer / ToS. Make clear users are the issuer and the
  contract is owned by their wallet from block one.
- ☐ Add basic analytics (Plausible, Vercel Analytics).

---

## 7. (Optional) Convert to Next.js

The frontend is plain React + Vite. To move to Next.js:

1. `npx create-next-app@latest memeforge --typescript --app --tailwind`
2. Copy `frontend/src/{components,pages,lib,contracts,hooks}` and
   `frontend/src/index.css` into the new project's `src/`.
3. Replace `wouter` with Next routing:
   - `wouter`'s `<Link>` → `next/link`'s `<Link>`
   - `useLocation()` → `usePathname()` from `next/navigation`
   - `pages/Landing.tsx` → `src/app/page.tsx`
   - `pages/Creator.tsx` → `src/app/create/page.tsx`
4. In `src/app/layout.tsx`, copy the providers from `App.tsx` into a
   `'use client'` provider component and wrap `{children}` with it.
5. Add `'use client'` to components that use `useAccount`,
   `useDeployContract`, `useWalletClient`, etc.
6. Rename `VITE_WALLETCONNECT_PROJECT_ID` →
   `NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID` and update the one reference in
   `src/lib/wagmi.ts`.

The on-chain logic doesn't change — it's the same wagmi v2 API.

---

## Troubleshooting

| Symptom | Fix |
|---|---|
| WC modal blank | `VITE_WALLETCONNECT_PROJECT_ID` missing / wrong. Set it and restart. |
| "Internal JSON-RPC error" on deploy | Out of gas — fund the wallet on the network you're deploying to. |
| Token doesn't show in MetaMask | Click **Add to wallet** in the success modal, or add it manually with the contract address. |
| `chain mismatch` | The wallet is on a different chain — use MetaMask's network switcher or the app's "Switch network" prompt. |
