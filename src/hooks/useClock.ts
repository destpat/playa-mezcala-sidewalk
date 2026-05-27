import { useState, useEffect } from "react";

interface ClockData {
  time: string;
  date: string;
}

function formatClock(): ClockData {
  const now = new Date();

  const time = now.toLocaleTimeString("fr-FR", {
    hour: "2-digit",
    minute: "2-digit",
  });

  const date = now.toLocaleDateString("fr-FR", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return { time, date: date.charAt(0).toUpperCase() + date.slice(1) };
}

export function useClock(): ClockData {
  const [clock, setClock] = useState(formatClock);

  useEffect(() => {
    const interval = setInterval(() => setClock(formatClock()), 1000);
    return () => clearInterval(interval);
  }, []);

  return clock;
}
