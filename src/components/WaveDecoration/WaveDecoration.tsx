import styles from "./WaveDecoration.module.css";

export function WaveDecoration() {
  return (
    <div className={styles.container}>
      <svg
        className={styles.waveBack}
        viewBox="0 0 1440 80"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M0,40 C180,80 360,0 540,40 C720,80 900,0 1080,40 C1260,80 1440,20 1440,40 L1440,80 L0,80 Z"
          fill="#7dd3c0"
        />
      </svg>
      <svg
        className={styles.wave}
        viewBox="0 0 1440 80"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M0,50 C200,10 400,70 600,40 C800,10 1000,60 1200,30 C1350,10 1440,40 1440,40 L1440,80 L0,80 Z"
          fill="#2a9d8f"
        />
      </svg>
    </div>
  );
}
