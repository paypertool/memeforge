import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="relative">
      <div className="absolute inset-0 grid-bg" aria-hidden />

      <div className="relative mx-auto max-w-7xl px-6 pt-24 pb-16 md:pt-32 md:pb-24 text-center">
        <motion.div
          initial={{ y: 12, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 rounded-full glass px-3.5 py-1.5 text-xs text-muted-foreground"
        >
          <Sparkles className="w-3.5 h-3.5 text-fuchsia-400" />
          BNB Chain, Ethereum, Polygon — deploy in under a minute
        </motion.div>

        <motion.h1
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.05 }}
          className="font-display mt-6 text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight leading-[1.05]"
        >
          Launch your meme token
          <br />
          <span className="gradient-text">straight from your wallet.</span>
        </motion.h1>

        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mt-6 max-w-2xl mx-auto text-lg text-muted-foreground"
        >
          Pick a name, an emoji-worthy ticker, set the supply — we'll deploy an audited
          ERC20 contract directly from your wallet. No code. No middlemen. Just gas.
        </motion.p>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3"
        >
          <Link href="/create">
            <Button
              size="lg"
              className="h-12 px-6 text-base bg-gradient-to-r from-fuchsia-500 to-pink-500 hover:from-fuchsia-400 hover:to-pink-400 border-0 glow"
            >
              Launch a token
              <ArrowRight className="w-4 h-4 ml-1.5" />
            </Button>
          </Link>
          <a href="#features">
            <Button size="lg" variant="outline" className="h-12 px-6 text-base glass">
              See how it works
            </Button>
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="relative mt-20 mx-auto max-w-4xl"
        >
          <div className="absolute -inset-8 bg-gradient-to-tr from-fuchsia-500/20 via-pink-500/10 to-indigo-500/20 blur-3xl rounded-full" />
          <div className="relative glass-strong rounded-2xl p-2">
            <div className="rounded-xl bg-gradient-to-b from-zinc-950 to-zinc-900 p-8 md:p-12">
              <div className="grid md:grid-cols-3 gap-6 text-left">
                {[
                  { step: "01", title: "Connect wallet", desc: "MetaMask, Trust Wallet, or any WalletConnect-compatible wallet." },
                  { step: "02", title: "Configure token", desc: "Name, symbol, supply, decimals, and a custom logo." },
                  { step: "03", title: "Sign & deploy", desc: "Approve the transaction. Your contract is live in seconds." },
                ].map((s) => (
                  <div key={s.step} className="glass rounded-xl p-5">
                    <div className="font-mono text-xs text-fuchsia-400">{s.step}</div>
                    <div className="font-display font-semibold text-lg mt-1">{s.title}</div>
                    <div className="text-sm text-muted-foreground mt-1.5">{s.desc}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
