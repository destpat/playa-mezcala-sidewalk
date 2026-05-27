import { motion } from "framer-motion";
import type { MatchInfo } from "../../types/content";
import styles from "./MatchCard.module.css";

const ease = [0.22, 1, 0.36, 1] as const;

interface MatchCardProps {
  match: MatchInfo;
}

function formatMatchDate(dateStr: string): string {
  const date = new Date(dateStr + "T12:00:00");
  const formatted = new Intl.DateTimeFormat("fr-FR", {
    weekday: "long",
    day: "numeric",
    month: "long",
  }).format(date);
  return formatted.charAt(0).toUpperCase() + formatted.slice(1);
}

export function MatchCard({ match }: MatchCardProps) {
  return (
    <motion.div
      className={styles.card}
      initial={{ y: 30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, delay: 0.7, ease }}
    >
      <span className={styles.label}>Prochain Match</span>

      <motion.div
        className={styles.tricolor}
        animate={{ scale: [1, 1.05, 1] }}
        transition={{
          duration: 3,
          repeat: Infinity,
          repeatType: "reverse",
          ease: "easeInOut",
        }}
      >
        <span className={styles.blue} />
        <span className={styles.white} />
        <span className={styles.red} />
      </motion.div>

      <h2 className={styles.teams}>
        {match.teamHome}
        <span className={styles.vs}>vs</span>
        {match.teamAway}
      </h2>

      <span className={styles.competition}>{match.competition}</span>
      <span className={styles.datetime}>{formatMatchDate(match.date)}</span>
      <span className={styles.kickoff}>{match.time.replace(":", "h")}</span>
      <span className={styles.venue}>{match.venue}</span>
      <span className={styles.allez}>Allez les Bleus !</span>
    </motion.div>
  );
}
