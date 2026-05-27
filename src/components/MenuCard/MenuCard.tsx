import { motion } from "framer-motion";
import type { DishInfo } from "../../types/content";
import styles from "./MenuCard.module.css";

const ease = [0.22, 1, 0.36, 1] as const;

interface MenuCardProps {
  dish: DishInfo;
  direction: "left" | "right";
  delay: number;
  floatOffset?: number;
}

export function MenuCard({
  dish,
  direction,
  delay,
  floatOffset = 0,
}: MenuCardProps) {
  const xInitial = direction === "left" ? -40 : 40;

  return (
    <motion.div
      className={styles.card}
      initial={{ x: xInitial, opacity: 0 }}
      animate={{
        x: 0,
        opacity: 1,
        y: [0, -4, 0],
      }}
      transition={{
        x: { duration: 0.7, delay, ease },
        opacity: { duration: 0.7, delay, ease },
        y: {
          duration: 6,
          repeat: Infinity,
          repeatType: "reverse",
          ease: "easeInOut",
          delay: delay + floatOffset,
        },
      }}
    >
      <span className={styles.label}>{dish.label}</span>
      <div className={styles.accent} />
      <h2 className={styles.name}>{dish.name}</h2>
      <p className={styles.description}>{dish.description}</p>
    </motion.div>
  );
}
