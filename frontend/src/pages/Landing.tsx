import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Features } from "@/components/Features";
import { Footer } from "@/components/Footer";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export default function Landing() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Features />

        <section className="relative mx-auto max-w-5xl px-6 pb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative glass-strong rounded-3xl p-10 md:p-14 overflow-hidden text-center"
          >
            <div className="absolute -top-32 -left-20 w-96 h-96 bg-gradient-to-tr from-fuchsia-500/30 to-pink-500/20 blur-3xl rounded-full" />
            <div className="absolute -bottom-32 -right-20 w-96 h-96 bg-gradient-to-tr from-indigo-500/20 to-fuchsia-500/10 blur-3xl rounded-full" />
            <div className="relative">
              <h2 className="font-display text-3xl md:text-5xl font-bold tracking-tight">
                Your token, <span className="gradient-text">your moment.</span>
              </h2>
              <p className="text-muted-foreground mt-4 max-w-xl mx-auto">
                Connect a wallet, fill out four fields, and ship something on-chain in the
                time it takes to refill your coffee.
              </p>
              <div className="mt-8 inline-flex">
                <Link href="/create">
                  <Button
                    size="lg"
                    className="h-12 px-7 bg-gradient-to-r from-fuchsia-500 to-pink-500 hover:from-fuchsia-400 hover:to-pink-400 border-0 glow"
                  >
                    Launch a token
                    <ArrowRight className="w-4 h-4 ml-1.5" />
                  </Button>
                </Link>
              </div>
            </div>
          </motion.div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
