import { motion } from "framer-motion";
import { Zap, ShieldCheck, Wallet, Code2, Coins, Sparkles } from "lucide-react";

const FEATURES = [
  { icon: Zap, title: "Deploy in 30 seconds", desc: "From wallet connect to live contract address — no waiting, no review queues." },
  { icon: ShieldCheck, title: "Audited ERC20 standard", desc: "Built on the OpenZeppelin ERC20 standard. Battle-tested by thousands of projects." },
  { icon: Wallet, title: "Self-custody first", desc: "You sign every transaction. The contract is owned by your wallet — never by us." },
  { icon: Coins, title: "Multi-chain ready", desc: "BNB Smart Chain, Ethereum, Polygon, and their testnets — switch with one click." },
  { icon: Code2, title: "Open source", desc: "Inspect the Solidity, the frontend, and the deploy logic. No black boxes." },
  { icon: Sparkles, title: "Auto-import to wallet", desc: "Your token shows up in MetaMask the moment the deploy confirms." },
];

export function Features() {
  return (
    <section id="features" className="relative mx-auto max-w-7xl px-6 py-24">
      <div className="max-w-2xl">
        <div className="inline-flex items-center gap-2 rounded-full glass px-3 py-1 text-xs text-muted-foreground">
          Features
        </div>
        <h2 className="font-display mt-4 text-4xl md:text-5xl font-bold tracking-tight">
          Everything you need to ship a token.
          <br />
          <span className="gradient-text">Nothing you don't.</span>
        </h2>
        <p className="mt-4 text-muted-foreground text-lg">
          We strip launchpads down to what actually matters: a clean contract, your wallet,
          and the network of your choice.
        </p>
      </div>

      <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {FEATURES.map((f, i) => (
          <motion.div
            key={f.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: i * 0.05 }}
            className="glass rounded-2xl p-6 hover:bg-white/[0.04] transition group"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-fuchsia-500/30 to-pink-500/30 grid place-items-center border border-fuchsia-500/20 group-hover:from-fuchsia-500/40 group-hover:to-pink-500/40 transition">
              <f.icon className="w-5 h-5 text-fuchsia-300" strokeWidth={2} />
            </div>
            <div className="font-display font-semibold text-lg mt-4">{f.title}</div>
            <div className="text-sm text-muted-foreground mt-1.5 leading-relaxed">{f.desc}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
