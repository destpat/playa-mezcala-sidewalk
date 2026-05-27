import { motion } from "framer-motion";
import { useClock } from "../../hooks/useClock";
import styles from "./DateTimeBar.module.css";

export function DateTimeBar() {
  const { time, date } = useClock();

  return (
    <motion.div
      className={styles.bar}
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, delay: 1.0, ease: "easeOut" }}
    >
      <span className={styles.date}>{date}</span>
      <span className={styles.separator} />
      <span className={styles.time}>{time}</span>
    </motion.div>
  );
}
