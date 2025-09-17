import styles from "./Counter.module.css";
import { useState } from "react";
import { CountDisplay } from "../CountDisplay/CountDisplay";
import { CountButton } from "../CountButton/CountButton";

export function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div className={styles.counter}>
      <h1 className={styles.heading}>Counter</h1>
      <CountDisplay currentCount={count} />
      <div className={styles.buttons}>
        <CountButton
          updateFunction={() => setCount((prev) => prev - 1)}
          labelText="Decrease"
        />
        <CountButton updateFunction={() => setCount(0)} labelText="Reset" />
        <CountButton
          updateFunction={() => setCount((prev) => prev + 1)}
          labelText="Increase"
        />
      </div>
    </div>
  );
}
