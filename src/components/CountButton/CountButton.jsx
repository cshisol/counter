import styles from "./CountButton.module.css";

export function CountButton({ updateFunction, labelText }) {
  return (
    <button onClick={updateFunction} className={styles.button}>
      {labelText}
    </button>
  );
}
