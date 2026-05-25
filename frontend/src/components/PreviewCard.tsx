import { motion } from "framer-motion";
import { Coins } from "lucide-react";
import { generateAvatarDataUrl } from "@/lib/avatar";

interface PreviewCardProps {
  name: string;
  symbol: string;
  supply: string;
  decimals: number;
  logo: string | null;
}

function formatSupply(supply: string) {
  if (!supply) return "—";
  const n = Number(supply.replace(/,/g, ""));
  if (!Number.isFinite(n) || n <= 0) return "—";
  if (n >= 1e12) return `${(n / 1e12).toFixed(2)}T`;
  if (n >= 1e9) return `${(n / 1e9).toFixed(2)}B`;
  if (n >= 1e6) return `${(n / 1e6).toFixed(2)}M`;
  if (n >= 1e3) return `${(n / 1e3).toFixed(2)}K`;
  return n.toLocaleString();
}

export function PreviewCard({ name, symbol, supply, decimals, logo }: PreviewCardProps) {
  const avatar = logo || generateAvatarDataUrl(symbol || name || "MEME");
  const displayName = name || "Your Token";
  const displaySymbol = symbol ? `$${symbol.toUpperCase()}` : "$TOKEN";

  return (
    <div className="sticky top-28">
      <div className="text-xs uppercase tracking-[0.18em] text-muted-foreground mb-3 flex items-center gap-2">
        <span className="inline-block w-1.5 h-1.5 rounded-full bg-fuchsia-400 animate-pulse" />
        Live preview
      </div>

      <motion.div
        layout
        className="gradient-border rounded-3xl p-6 md:p-7 overflow-hidden"
      >
        <div className="absolute -top-32 -right-24 w-64 h-64 bg-gradient-to-tr from-fuchsia-500/30 to-pink-500/20 blur-3xl rounded-full pointer-events-none" />
        <div className="absolute -bottom-24 -left-16 w-56 h-56 bg-gradient-to-tr from-indigo-500/20 to-fuchsia-500/10 blur-3xl rounded-full pointer-events-none" />

        <div className="relative">
          <div className="flex items-start gap-5">
            <motion.div
              key={avatar}
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 260, damping: 22 }}
              className="relative animate-float-slow"
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-fuchsia-500 to-pink-500 blur-2xl opacity-50 rounded-full" />
              <img
                src={avatar}
                alt={displayName}
                className="relative w-20 h-20 rounded-2xl object-cover ring-1 ring-white/10"
              />
            </motion.div>

            <div className="flex-1 min-w-0">
              <div className="text-xs text-muted-foreground flex items-center gap-1.5">
                <Coins className="w-3 h-3" />
                ERC20 Token
              </div>
              <motion.div
                key={displayName}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                className="font-display text-2xl font-bold mt-1 truncate"
              >
                {displayName}
              </motion.div>
              <motion.div
                key={displaySymbol}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="font-mono text-sm text-fuchsia-300 mt-0.5"
              >
                {displaySymbol}
              </motion.div>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3">
            <div className="glass rounded-xl p-4">
              <div className="text-[10px] uppercase tracking-[0.15em] text-muted-foreground">
                Total supply
              </div>
              <div className="font-display text-xl font-semibold mt-1">{formatSupply(supply)}</div>
            </div>
            <div className="glass rounded-xl p-4">
              <div className="text-[10px] uppercase tracking-[0.15em] text-muted-foreground">
                Decimals
              </div>
              <div className="font-display text-xl font-semibold mt-1">{decimals}</div>
            </div>
          </div>

          <div className="mt-4 glass rounded-xl p-4">
            <div className="text-[10px] uppercase tracking-[0.15em] text-muted-foreground">
              Contract
            </div>
            <div className="font-mono text-xs text-muted-foreground mt-1 truncate">
              0x… <span className="opacity-50">— will appear after deploy</span>
            </div>
          </div>
        </div>
      </motion.div>

      <p className="text-xs text-muted-foreground mt-4 leading-relaxed">
        Preview only. Your token is created on-chain when you sign the deployment
        transaction. All supply is minted to your wallet.
      </p>
    </div>
  );
}
