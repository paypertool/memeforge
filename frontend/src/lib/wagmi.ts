import { getDefaultConfig } from "@rainbow-me/rainbowkit";
import { mainnet, sepolia, bsc, bscTestnet, polygon, polygonAmoy } from "wagmi/chains";

const projectId =
  (import.meta.env.VITE_WALLETCONNECT_PROJECT_ID as string | undefined) ||
  "00000000000000000000000000000000";

export const wagmiConfig = getDefaultConfig({
  appName: "MemeForge",
  projectId,
  chains: [bscTestnet, bsc, sepolia, mainnet, polygon, polygonAmoy],
  ssr: false,
});

export const DEFAULT_CHAIN_ID = bscTestnet.id;

export const EXPLORERS: Record<number, { name: string; tx: (h: string) => string; addr: (a: string) => string }> = {
  [bscTestnet.id]: {
    name: "BscScan Testnet",
    tx: (h) => `https://testnet.bscscan.com/tx/${h}`,
    addr: (a) => `https://testnet.bscscan.com/address/${a}`,
  },
  [bsc.id]: {
    name: "BscScan",
    tx: (h) => `https://bscscan.com/tx/${h}`,
    addr: (a) => `https://bscscan.com/address/${a}`,
  },
  [mainnet.id]: {
    name: "Etherscan",
    tx: (h) => `https://etherscan.io/tx/${h}`,
    addr: (a) => `https://etherscan.io/address/${a}`,
  },
  [sepolia.id]: {
    name: "Etherscan Sepolia",
    tx: (h) => `https://sepolia.etherscan.io/tx/${h}`,
    addr: (a) => `https://sepolia.etherscan.io/address/${a}`,
  },
  [polygon.id]: {
    name: "Polygonscan",
    tx: (h) => `https://polygonscan.com/tx/${h}`,
    addr: (a) => `https://polygonscan.com/address/${a}`,
  },
  [polygonAmoy.id]: {
    name: "Polygonscan Amoy",
    tx: (h) => `https://amoy.polygonscan.com/tx/${h}`,
    addr: (a) => `https://amoy.polygonscan.com/address/${a}`,
  },
};

export function getExplorer(chainId: number) {
  return (
    EXPLORERS[chainId] ?? {
      name: "Explorer",
      tx: (h: string) => `#${h}`,
      addr: (a: string) => `#${a}`,
    }
  );
}
