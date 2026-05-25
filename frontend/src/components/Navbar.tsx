import { Link, useLocation } from "wouter";
import { ConnectButton } from "@rainbow-me/rainbowkit";
import { Flame } from "lucide-react";
import { motion } from "framer-motion";

export function Navbar() {
  const [location] = useLocation();
  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="sticky top-0 z-50 w-full"
    >
      <div className="mx-auto max-w-7xl px-6 pt-5">
        <div className="glass-strong rounded-2xl px-5 py-3 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-fuchsia-500 to-pink-500 blur-md opacity-70 group-hover:opacity-100 transition" />
              <div className="relative w-9 h-9 rounded-xl bg-gradient-to-tr from-fuchsia-500 to-pink-500 grid place-items-center">
                <Flame className="w-5 h-5 text-white" strokeWidth={2.5} />
              </div>
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-display font-bold text-lg tracking-tight">MemeForge</span>
              <span className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">Token Launcher</span>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-1 text-sm">
            <Link
              href="/"
              className={`px-3 py-1.5 rounded-lg transition ${location === "/" ? "text-foreground bg-white/5" : "text-muted-foreground hover:text-foreground"}`}
            >
              Home
            </Link>
            <Link
              href="/create"
              className={`px-3 py-1.5 rounded-lg transition ${location === "/create" ? "text-foreground bg-white/5" : "text-muted-foreground hover:text-foreground"}`}
            >
              Launch token
            </Link>
            <a
              href="https://docs.openzeppelin.com/contracts/5.x/erc20"
              target="_blank"
              rel="noreferrer"
              className="px-3 py-1.5 rounded-lg text-muted-foreground hover:text-foreground transition"
            >
              Docs
            </a>
          </nav>

          <div className="flex items-center">
            <ConnectButton
              accountStatus={{ smallScreen: "avatar", largeScreen: "full" }}
              chainStatus={{ smallScreen: "icon", largeScreen: "icon" }}
              showBalance={{ smallScreen: false, largeScreen: false }}
            />
          </div>
        </div>
      </div>
    </motion.header>
  );
}
