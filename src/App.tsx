import { useEffect } from "react";
import { Header } from "./components/Header/Header";
import { MenuCard } from "./components/MenuCard/MenuCard";
import { MatchCard } from "./components/MatchCard/MatchCard";
import { WaveDecoration } from "./components/WaveDecoration/WaveDecoration";
import { ShimmerOverlay } from "./components/ShimmerOverlay/ShimmerOverlay";
import { DateTimeBar } from "./components/DateTimeBar/DateTimeBar";
import { content } from "./config/content";
import styles from "./App.module.css";

const RELOAD_INTERVAL = 5 * 60 * 1000;

export default function App() {
  useEffect(() => {
    const timeout = setTimeout(() => window.location.reload(), RELOAD_INTERVAL);
    return () => clearTimeout(timeout);
  }, []);

  return (
    <div className={styles.layout}>
      <ShimmerOverlay />
      <Header />
      <div className={styles.content}>
        <MenuCard dish={content.platDuJour} direction="left" delay={0.3} />
        <MenuCard
          dish={content.dessertDuJour}
          direction="right"
          delay={0.5}
          floatOffset={2}
        />
        <MatchCard match={content.match} />
      </div>
      <WaveDecoration />
      <DateTimeBar />
    </div>
  );
}
