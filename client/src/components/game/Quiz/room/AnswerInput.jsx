import { useState } from "react";
import { Send, CheckCircle2, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export const AnswerInput = ({
  value,
  onChange,
  onSubmit,
  disabled,
  hasSubmitted,
}) => {
  const [focused, setFocused] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (value?.trim()) onSubmit();
  };

  // 🔒 LOCKED STATE (Submitted)
  if (hasSubmitted) {
    return (
      <div className="w-full max-w-xl mx-auto mt-8 animate-in fade-in zoom-in-95">
        <div className="flex flex-col items-center gap-4 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-8 text-center shadow-[0_0_20px_rgba(16,185,129,0.2)]">
          <div className="relative">
            <div className="absolute inset-0 bg-emerald-500/30 blur-lg rounded-full animate-pulse" />
            <CheckCircle2 className="w-12 h-12 text-emerald-400 relative z-10" />
          </div>

          <div>
            <h3 className="text-xl font-bold text-emerald-100">
              Answer Locked
            </h3>
            <p className="text-sm text-emerald-400/70 mt-1 font-mono">
              Data transmitted. Waiting for host evaluation.
            </p>
          </div>
        </div>
      </div>
    );
  }

  // ✍️ INPUT STATE
  return (
    <form
      onSubmit={handleSubmit}
      className="w-full max-w-xl mx-auto mt-6 flex flex-col gap-4 animate-in slide-in-from-bottom-2"
    >
      <div className="relative">
        <Input
          // ✅ FIX: Prevents "uncontrolled input" error if value is undefined
          value={value || ""}
          disabled={disabled}
          // ✅ FIX: Ensures we send a STRING back to the parent
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          placeholder="Type your answer..."
          autoComplete="off"
          className={cn(
            "h-14 text-lg pr-10 bg-black/40 border-white/10 transition-all text-white placeholder:text-white/20",
            focused &&
              "ring-2 ring-neon-cyan border-neon-cyan/50 shadow-[0_0_15px_rgba(34,211,238,0.2)]"
          )}
        />

        {value && !disabled && (
          <button
            type="button"
            onClick={() => onChange("")}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-red-500 transition-colors p-1"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      <Button
        type="submit"
        disabled={disabled || !value?.trim()}
        className={cn(
          "h-12 text-base font-bold tracking-wide transition-all",
          value?.trim()
            ? "bg-neon-cyan text-black hover:bg-neon-cyan/80 shadow-[0_0_20px_rgba(34,211,238,0.4)]"
            : "bg-white/10 text-white/50 border border-white/5"
        )}
      >
        <Send className="w-4 h-4 mr-2" />
        SUBMIT ANSWER
      </Button>

      <p className="text-xs text-center text-muted-foreground/60 select-none">
        Press{" "}
        <kbd className="px-1.5 py-0.5 border border-white/10 rounded bg-white/5 mx-1 font-mono text-white/70">
          Enter
        </kbd>{" "}
        to submit
      </p>
    </form>
  );
};
