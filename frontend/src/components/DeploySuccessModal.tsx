import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Copy, ExternalLink, PartyPopper, Wallet, ArrowRight } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { getExplorer } from "@/lib/wagmi";
import { generateAvatarDataUrl } from "@/lib/avatar";

interface DeploySuccessModalProps {
  open: boolean;
  onClose: () => void;
  chainId: number;
  txHash: string;
  contractAddress: string;
  tokenName: string;
  tokenSymbol: string;
  tokenDecimals: number;
  tokenLogo: string | null;
  onAddToWallet: () => Promise<void>;
}

function short(value: string, head = 6, tail = 4) {
  if (value.length <= head + tail + 1) return value;
  return `${value.slice(0, head)}…${value.slice(-tail)}`;
}

function CopyField({ label, value }: { label: string; value: string }) {
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      toast({ title: "Couldn't copy", description: "Copy manually instead.", variant: "destructive" });
    }
  }

  return (
    <div className="glass rounded-xl p-3.5">
      <div className="text-[10px] uppercase tracking-[0.15em] text-muted-foreground">{label}</div>
      <div className="mt-1.5 flex items-center justify-between gap-2">
        <code className="font-mono text-sm truncate">{short(value, 10, 8)}</code>
        <Button
          type="button"
          size="sm"
          variant="ghost"
          className="h-7 w-7 p-0 shrink-0"
          onClick={copy}
          aria-label={`Copy ${label}`}
        >
          {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
        </Button>
      </div>
    </div>
  );
}

export function DeploySuccessModal(props: DeploySuccessModalProps) {
  const {
    open, onClose, chainId, txHash, contractAddress, tokenName, tokenSymbol,
    tokenDecimals, tokenLogo, onAddToWallet,
  } = props;
  const explorer = getExplorer(chainId);
  const avatar = tokenLogo || generateAvatarDataUrl(tokenSymbol || tokenName || "MEME");
  const [adding, setAdding] = useState(false);
  const { toast } = useToast();

  async function add() {
    try {
      setAdding(true);
      await onAddToWallet();
      toast({ title: "Added to wallet", description: `${tokenSymbol} is now visible in your wallet.` });
    } catch (e) {
      toast({
        title: "Couldn't add to wallet",
        description: e instanceof Error ? e.message : "Wallet rejected the request.",
        variant: "destructive",
      });
    } finally {
      setAdding(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-w-md p-0 overflow-hidden glass-strong border-white/10">
        <div className="relative px-6 pt-8 pb-6 text-center">
          <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-72 h-72 bg-gradient-to-tr from-fuchsia-500/40 to-pink-500/30 blur-3xl rounded-full pointer-events-none" />

          <motion.div
            initial={{ scale: 0.4, opacity: 0, rotate: -20 }}
            animate={{ scale: 1, opacity: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 18 }}
            className="relative inline-flex items-center justify-center"
          >
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-fuchsia-500 to-pink-500 grid place-items-center glow">
              <PartyPopper className="w-7 h-7 text-white" strokeWidth={2.5} />
            </div>
          </motion.div>

          <h2 className="font-display text-2xl font-bold mt-5">Your token is live</h2>
          <p className="text-sm text-muted-foreground mt-1.5">
            Deployed to <span className="text-foreground">{explorer.name.replace(" Testnet", "")}</span>. The entire supply is in your wallet.
          </p>

          <div className="mt-6 flex items-center gap-3 glass rounded-2xl p-3 text-left">
            <img src={avatar} alt="" className="w-12 h-12 rounded-xl ring-1 ring-white/10" />
            <div className="flex-1 min-w-0">
              <div className="font-display font-semibold truncate">{tokenName}</div>
              <div className="font-mono text-xs text-fuchsia-300">${tokenSymbol.toUpperCase()}</div>
            </div>
            <div className="text-right">
              <div className="text-[10px] uppercase tracking-[0.15em] text-muted-foreground">decimals</div>
              <div className="font-mono text-sm">{tokenDecimals}</div>
            </div>
          </div>
        </div>

        <div className="px-6 pb-6 space-y-3">
          <CopyField label="Contract address" value={contractAddress} />
          <CopyField label="Transaction hash" value={txHash} />

          <div className="grid grid-cols-2 gap-2 pt-2">
            <Button
              type="button"
              variant="outline"
              className="glass h-11"
              onClick={() => window.open(explorer.tx(txHash), "_blank", "noopener")}
            >
              <ExternalLink className="w-4 h-4 mr-1.5" />
              View tx
            </Button>
            <Button
              type="button"
              className="h-11 bg-gradient-to-r from-fuchsia-500 to-pink-500 hover:from-fuchsia-400 hover:to-pink-400 border-0"
              onClick={add}
              disabled={adding}
            >
              <Wallet className="w-4 h-4 mr-1.5" />
              {adding ? "Adding…" : "Add to wallet"}
            </Button>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-full text-sm text-muted-foreground hover:text-foreground mt-2 inline-flex items-center justify-center gap-1.5"
          >
            Launch another token
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
