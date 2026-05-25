import { useRef } from "react";
import { motion } from "framer-motion";
import { Upload, X, Image as ImageIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { generateAvatarDataUrl } from "@/lib/avatar";

export interface TokenFormState {
  name: string;
  symbol: string;
  supply: string;
  decimals: number;
  logo: string | null;
}

interface TokenFormProps {
  value: TokenFormState;
  onChange: (next: TokenFormState) => void;
  disabled?: boolean;
}

export function TokenForm({ value, onChange, disabled }: TokenFormProps) {
  const fileRef = useRef<HTMLInputElement>(null);

  function patch<K extends keyof TokenFormState>(key: K, v: TokenFormState[K]) {
    onChange({ ...value, [key]: v });
  }

  function onFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) return;
    if (file.size > 2 * 1024 * 1024) {
      alert("Logo must be under 2 MB.");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => patch("logo", reader.result as string);
    reader.readAsDataURL(file);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-6"
    >
      <div>
        <div className="flex items-center justify-between mb-2.5">
          <Label className="text-sm font-medium">Token logo</Label>
          <span className="text-xs text-muted-foreground">PNG, JPG, SVG · 2MB max</span>
        </div>
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            disabled={disabled}
            className="relative w-20 h-20 rounded-2xl glass hover-elevate active-elevate-2 grid place-items-center overflow-hidden disabled:opacity-50"
          >
            <img
              src={value.logo || generateAvatarDataUrl(value.symbol || value.name || "MEME")}
              alt=""
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="relative bg-black/60 backdrop-blur-sm rounded-full p-1.5">
              <ImageIcon className="w-3.5 h-3.5 text-white" />
            </div>
          </button>
          <div className="flex-1 flex flex-col gap-2">
            <Button
              type="button"
              variant="outline"
              className="glass justify-start"
              onClick={() => fileRef.current?.click()}
              disabled={disabled}
            >
              <Upload className="w-4 h-4 mr-2" />
              Upload your own
            </Button>
            {value.logo && (
              <Button
                type="button"
                variant="ghost"
                className="justify-start text-muted-foreground"
                onClick={() => patch("logo", null)}
                disabled={disabled}
              >
                <X className="w-4 h-4 mr-2" />
                Use generated avatar
              </Button>
            )}
          </div>
          <input
            ref={fileRef}
            type="file"
            accept="image/png,image/jpeg,image/jpg,image/svg+xml,image/webp"
            className="hidden"
            onChange={onFile}
            data-testid="input-logo"
          />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="name">Token name</Label>
          <Input
            id="name"
            placeholder="e.g. Doge Inu"
            value={value.name}
            onChange={(e) => patch("name", e.target.value.slice(0, 32))}
            disabled={disabled}
            className="h-11 glass border-white/10"
            data-testid="input-name"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="symbol">Symbol</Label>
          <Input
            id="symbol"
            placeholder="DOGE"
            value={value.symbol}
            onChange={(e) =>
              patch("symbol", e.target.value.replace(/[^a-zA-Z0-9]/g, "").toUpperCase().slice(0, 11))
            }
            disabled={disabled}
            className="h-11 glass border-white/10 font-mono uppercase"
            data-testid="input-symbol"
          />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="supply">Total supply</Label>
          <Input
            id="supply"
            placeholder="1000000000"
            inputMode="numeric"
            value={value.supply}
            onChange={(e) => patch("supply", e.target.value.replace(/[^0-9]/g, ""))}
            disabled={disabled}
            className="h-11 glass border-white/10 font-mono"
            data-testid="input-supply"
          />
          <p className="text-xs text-muted-foreground">
            Whole units — actual on-chain supply is multiplied by 10^decimals.
          </p>
        </div>
        <div className="space-y-2">
          <Label htmlFor="decimals">Decimals</Label>
          <Input
            id="decimals"
            type="number"
            min={0}
            max={18}
            value={value.decimals}
            onChange={(e) => {
              const n = Math.max(0, Math.min(18, Number(e.target.value) || 0));
              patch("decimals", n);
            }}
            disabled={disabled}
            className="h-11 glass border-white/10 font-mono"
            data-testid="input-decimals"
          />
          <p className="text-xs text-muted-foreground">Standard is 18.</p>
        </div>
      </div>
    </motion.div>
  );
}
