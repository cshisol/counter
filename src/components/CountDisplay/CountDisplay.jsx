import styles from "./CountDisplay.module.css";

export function CountDisplay({ currentCount }) {
  return <p className={styles.count}>{currentCount}</p>;
}
