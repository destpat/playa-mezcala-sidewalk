import { motion } from "framer-motion";
import { useClock } from "../../hooks/useClock";
import styles from "./Header.module.css";

const ease = [0.22, 1, 0.36, 1] as const;

export function Header() {
  const { time } = useClock();

  return (
    <motion.header
      className={styles.header}
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease }}
    >
      <h1 className={styles.brand}>Playa Mezcala</h1>
      <span className={styles.tagline}>Beach Club & Restaurant</span>
      <span className={styles.clock}>{time}</span>
      <div className={styles.divider} />
    </motion.header>
  );
}
