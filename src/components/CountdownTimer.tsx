"use client";
import { useState, useEffect } from "react";

const CONFERENCE_DATE = new Date("2026-10-15T08:00:00+00:00").getTime();

function pad(n: number) { return String(n).padStart(2, "0"); }

export function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, mins: 0, secs: 0 });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    function tick() {
      const diff = CONFERENCE_DATE - Date.now();
      if (diff <= 0) {
        setTimeLeft({ days: 0, hours: 0, mins: 0, secs: 0 });
        return;
      }
      setTimeLeft({
        days:  Math.floor(diff / 86400000),
        hours: Math.floor((diff % 86400000) / 3600000),
        mins:  Math.floor((diff % 3600000)  / 60000),
        secs:  Math.floor((diff % 60000)    / 1000),
      });
    }
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  if (!mounted) return null;

  const units = [
    { label: "Days",    value: pad(timeLeft.days)  },
    { label: "Hours",   value: pad(timeLeft.hours) },
    { label: "Minutes", value: pad(timeLeft.mins)  },
    { label: "Seconds", value: pad(timeLeft.secs)  },
  ];

  return (
    <div
      role="timer"
      aria-label={`Conference starts in ${timeLeft.days} days, ${timeLeft.hours} hours, ${timeLeft.mins} minutes, ${timeLeft.secs} seconds`}
      className="flex items-center gap-3 flex-wrap justify-center"
    >
      {units.map((u, i) => (
        <div key={u.label} className="flex items-center gap-3">
          <div className="countdown-box">
            <span className="countdown-number" aria-hidden="true">{u.value}</span>
            <span className="countdown-label">{u.label}</span>
          </div>
          {i < units.length - 1 && (
            <span className="text-white/50 text-3xl font-thin leading-none mb-4" aria-hidden="true">:</span>
          )}
        </div>
      ))}
    </div>
  );
}
