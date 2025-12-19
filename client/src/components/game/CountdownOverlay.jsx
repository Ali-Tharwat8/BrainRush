import { useState, useEffect } from "react";

export const CountdownOverlay = ({ targetTime }) => {
  const [secondsLeft, setSecondsLeft] = useState(5);

  // Timer Logic (Visual Sync with Server Time)
  useEffect(() => {
    const interval = setInterval(() => {
      const now = Date.now();
      const diff = Math.ceil((targetTime - now) / 1000);

      if (diff <= 0) {
        setSecondsLeft(0);
        clearInterval(interval);
      } else {
        // Only update state if it actually changed to prevent re-renders
        setSecondsLeft((prev) => (prev !== diff ? diff : prev));
      }
    }, 50); // Check frequently for smooth updates

    return () => clearInterval(interval);
  }, [targetTime]);

  if (secondsLeft <= 0) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 backdrop-blur-2xl animate-in fade-in duration-500">
      {/* Background Grid Effect */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />

      <div className="relative flex flex-col items-center justify-center">
        {/* --- ORBITAL RINGS --- */}
        {/* Outer Ring (Cyan) - Slow Spin */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-[500px] h-[500px] rounded-full border border-neon-cyan/20 animate-[spin_10s_linear_infinite]" />
        </div>

        {/* Inner Ring (Purple) - Fast Reverse Spin */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-[350px] h-[350px] rounded-full border-t-2 border-b-2 border-neon-purple/40 animate-[spin_3s_linear_infinite_reverse]" />
        </div>

        {/* Central Glow Blob */}
        <div className="absolute inset-0 bg-neon-cyan/10 blur-[150px] rounded-full animate-pulse" />

        {/* --- THE NUMBER --- */}
        {/* Key change triggers the 'scale-in' animation every second */}
        <div
          key={secondsLeft}
          className="relative z-10 flex flex-col items-center animate-in zoom-in-150 fade-in duration-300 fill-mode-forwards"
        >
          <h1
            className="text-[15rem] leading-none font-black text-transparent bg-clip-text bg-gradient-to-b from-white via-neon-cyan to-neon-purple drop-shadow-[0_0_35px_rgba(34,211,238,0.6)] select-none"
            style={{
              fontVariantNumeric: "tabular-nums",
              // Subtle shake effect on the last second
              animation:
                secondsLeft === 1
                  ? "ping 1s cubic-bezier(0, 0, 0.2, 1) infinite"
                  : "none",
            }}
          >
            {secondsLeft}
          </h1>
        </div>

        {/* --- TEXT --- */}
        <div className="mt-12 z-10 space-y-2 text-center">
          <p className="text-3xl font-bold tracking-[0.5em] text-white uppercase animate-pulse drop-shadow-md">
            {secondsLeft === 1 ? "PREPARE FOR BATTLE" : "SYSTEM INITIALIZING"}
          </p>
          <div className="flex justify-center gap-2">
            <span className="w-2 h-2 bg-neon-cyan rounded-full animate-bounce delay-0" />
            <span className="w-2 h-2 bg-neon-purple rounded-full animate-bounce delay-150" />
            <span className="w-2 h-2 bg-neon-magenta rounded-full animate-bounce delay-300" />
          </div>
        </div>
      </div>
    </div>
  );
};
