import { Flame } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-32 border-t border-white/5">
      <div className="mx-auto max-w-7xl px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-fuchsia-500 to-pink-500 grid place-items-center">
            <Flame className="w-4 h-4 text-white" strokeWidth={2.5} />
          </div>
          <span>MemeForge — open-source token launcher.</span>
        </div>
        <div className="flex items-center gap-6">
          <span>Audit your contract before launch.</span>
          <span className="opacity-60">© {new Date().getFullYear()}</span>
        </div>
      </div>
    </footer>
  );
}
