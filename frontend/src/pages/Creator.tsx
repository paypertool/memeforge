import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  useAccount,
  useChainId,
  useDeployContract,
  usePublicClient,
  useSwitchChain,
  useWalletClient,
} from "wagmi";
import { ConnectButton } from "@rainbow-me/rainbowkit";
import { parseUnits, type Hash } from "viem";
import { AlertCircle, Loader2, Rocket, ShieldAlert } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PreviewCard } from "@/components/PreviewCard";
import { TokenForm, type TokenFormState } from "@/components/TokenForm";
import { DeploySuccessModal } from "@/components/DeploySuccessModal";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { useToast } from "@/hooks/use-toast";
import { MEME_TOKEN_ABI, MEME_TOKEN_BYTECODE } from "@/contracts/MemeToken";
import { DEFAULT_CHAIN_ID, getExplorer } from "@/lib/wagmi";

type Step = "idle" | "signing" | "broadcasting" | "confirming" | "done" | "error";

const STEP_LABEL: Record<Step, string> = {
  idle: "Ready when you are",
  signing: "Waiting for wallet signature…",
  broadcasting: "Broadcasting transaction…",
  confirming: "Waiting for confirmation…",
  done: "Token deployed",
  error: "Deployment failed",
};

const STEP_PROGRESS: Record<Step, number> = {
  idle: 0, signing: 25, broadcasting: 55, confirming: 80, done: 100, error: 100,
};

export default function Creator() {
  const { isConnected, address } = useAccount();
  const chainId = useChainId();
  const { switchChain, isPending: isSwitching } = useSwitchChain();
  const { data: walletClient } = useWalletClient();
  const publicClient = usePublicClient();
  const { deployContractAsync } = useDeployContract();
  const { toast } = useToast();

  const [form, setForm] = useState<TokenFormState>({
    name: "",
    symbol: "",
    supply: "1000000000",
    decimals: 18,
    logo: null,
  });

  const [step, setStep] = useState<Step>("idle");
  const [errorMsg, setErrorMsg] = useState<string>("");
  const [result, setResult] = useState<{ tx: Hash; address: `0x${string}`; chainId: number } | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const explorer = getExplorer(chainId);

  const supplyNum = Number(form.supply || "0");
  const validation = useMemo(() => {
    if (!form.name.trim()) return "Add a token name.";
    if (form.name.length > 32) return "Name must be 32 characters or fewer.";
    if (!form.symbol.trim()) return "Add a ticker symbol.";
    if (form.symbol.length > 11) return "Symbol must be 11 characters or fewer.";
    if (!Number.isFinite(supplyNum) || supplyNum <= 0) return "Total supply must be greater than zero.";
    if (form.decimals < 0 || form.decimals > 18) return "Decimals must be between 0 and 18.";
    return null;
  }, [form, supplyNum]);

  const disabled = step === "signing" || step === "broadcasting" || step === "confirming";

  async function handleDeploy() {
    if (!isConnected || !address) {
      toast({ title: "Connect your wallet", description: "Connect to deploy a token." });
      return;
    }
    if (validation) {
      toast({ title: "Almost there", description: validation, variant: "destructive" });
      return;
    }
    if (!walletClient || !publicClient) {
      toast({ title: "Wallet not ready", description: "Try reconnecting your wallet." });
      return;
    }

    setStep("signing");
    setErrorMsg("");
    setResult(null);

    try {
      const initialSupply = parseUnits(form.supply, form.decimals);

      const hash = await deployContractAsync({
        abi: MEME_TOKEN_ABI,
        bytecode: MEME_TOKEN_BYTECODE,
        args: [form.name.trim(), form.symbol.trim().toUpperCase(), form.decimals, initialSupply],
      });

      setStep("broadcasting");
      toast({ title: "Transaction sent", description: "Waiting for the network to include it…" });

      const receiptPromise = publicClient.waitForTransactionReceipt({ hash });
      // Let the "broadcasting" state render for a beat before flipping to "confirming".
      await new Promise((r) => setTimeout(r, 600));
      setStep("confirming");
      const receipt = await receiptPromise;

      if (!receipt.contractAddress) throw new Error("Transaction succeeded but no contract address returned.");

      setResult({ tx: hash, address: receipt.contractAddress, chainId });
      setStep("done");
      setModalOpen(true);
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : "Deployment failed.";
      const friendly = /user rejected|denied/i.test(msg)
        ? "You declined the transaction in your wallet."
        : msg.split("\n")[0]!.slice(0, 200);
      setErrorMsg(friendly);
      setStep("error");
      toast({ title: "Deployment failed", description: friendly, variant: "destructive" });
    }
  }

  async function addToWallet() {
    if (!result || !walletClient) throw new Error("No deployment in scope.");
    await walletClient.watchAsset({
      type: "ERC20",
      options: {
        address: result.address,
        symbol: form.symbol.trim().toUpperCase().slice(0, 11),
        decimals: form.decimals,
        image: form.logo || undefined,
      },
    });
  }

  useEffect(() => {
    if (step !== "error") return;
    const t = setTimeout(() => setStep("idle"), 6000);
    return () => clearTimeout(t);
  }, [step]);

  const wrongDefault = isConnected && chainId !== DEFAULT_CHAIN_ID;

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <div className="mx-auto max-w-7xl px-6 py-12">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 rounded-full glass px-3 py-1 text-xs text-muted-foreground">
              Token creator
            </div>
            <h1 className="font-display text-4xl md:text-5xl font-bold tracking-tight mt-3">
              Configure your <span className="gradient-text">token</span>.
            </h1>
            <p className="text-muted-foreground mt-3">
              Currently building on{" "}
              <span className="text-foreground font-medium">{explorer.name}</span>. Switch networks anytime from the wallet menu.
            </p>
          </motion.div>

          <div className="mt-10 grid lg:grid-cols-[1fr_380px] gap-10">
            <div className="space-y-8">
              {!isConnected && (
                <div className="glass rounded-2xl p-5 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-fuchsia-500/15 grid place-items-center border border-fuchsia-500/30">
                      <ShieldAlert className="w-5 h-5 text-fuchsia-300" />
                    </div>
                    <div>
                      <div className="font-medium">Connect a wallet to deploy</div>
                      <div className="text-sm text-muted-foreground">
                        You'll sign the transaction. The contract is owned by your wallet.
                      </div>
                    </div>
                  </div>
                  <ConnectButton chainStatus="none" showBalance={false} />
                </div>
              )}

              {wrongDefault && (
                <div className="glass rounded-2xl p-5 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-amber-500/15 grid place-items-center border border-amber-500/30">
                      <AlertCircle className="w-5 h-5 text-amber-300" />
                    </div>
                    <div>
                      <div className="font-medium">Switch to BNB Smart Chain Testnet?</div>
                      <div className="text-sm text-muted-foreground">
                        Best for first launches — testnet BNB is free and gas is negligible.
                      </div>
                    </div>
                  </div>
                  <Button
                    variant="outline"
                    className="glass"
                    disabled={isSwitching}
                    onClick={() => switchChain({ chainId: DEFAULT_CHAIN_ID })}
                  >
                    {isSwitching ? "Switching…" : "Switch network"}
                  </Button>
                </div>
              )}

              <div className="gradient-border rounded-3xl p-7 md:p-9 relative">
                <TokenForm value={form} onChange={setForm} disabled={disabled} />

                <div className="mt-8 pt-6 border-t border-white/5">
                  {step !== "idle" && (
                    <div className="mb-5">
                      <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center gap-2">
                          {disabled && <Loader2 className="w-3.5 h-3.5 animate-spin text-fuchsia-300" />}
                          <span className={step === "error" ? "text-destructive" : "text-foreground"}>
                            {STEP_LABEL[step]}
                          </span>
                        </div>
                        <span className="font-mono text-xs text-muted-foreground">{STEP_PROGRESS[step]}%</span>
                      </div>
                      <Progress value={STEP_PROGRESS[step]} className="h-1.5 mt-2 bg-white/5" />
                      {step === "error" && errorMsg && (
                        <p className="text-xs text-destructive mt-2">{errorMsg}</p>
                      )}
                    </div>
                  )}

                  <div className="flex items-center justify-between gap-4 flex-wrap">
                    <p className="text-xs text-muted-foreground max-w-sm">
                      By deploying you confirm you're the issuer and accept responsibility for this token.
                      Deployment is final.
                    </p>
                    <Button
                      size="lg"
                      className="h-12 px-7 bg-gradient-to-r from-fuchsia-500 to-pink-500 hover:from-fuchsia-400 hover:to-pink-400 border-0 glow disabled:opacity-50 disabled:cursor-not-allowed"
                      onClick={handleDeploy}
                      disabled={disabled || !isConnected || !!validation}
                      data-testid="button-deploy"
                    >
                      {disabled ? (
                        <>
                          <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                          Deploying…
                        </>
                      ) : (
                        <>
                          <Rocket className="w-4 h-4 mr-2" />
                          Deploy token
                        </>
                      )}
                    </Button>
                  </div>
                </div>
              </div>
            </div>

            <PreviewCard
              name={form.name}
              symbol={form.symbol}
              supply={form.supply}
              decimals={form.decimals}
              logo={form.logo}
            />
          </div>
        </div>
      </main>
      <Footer />

      {result && (
        <DeploySuccessModal
          open={modalOpen}
          onClose={() => setModalOpen(false)}
          chainId={result.chainId}
          txHash={result.tx}
          contractAddress={result.address}
          tokenName={form.name}
          tokenSymbol={form.symbol}
          tokenDecimals={form.decimals}
          tokenLogo={form.logo}
          onAddToWallet={addToWallet}
        />
      )}
    </div>
  );
}
