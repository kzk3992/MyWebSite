"use client";

import { useState } from "react";
import styles from "./amishirube.module.css";

// Match the sample scarf in the screenshot. No microphone, storage or network access.
const start = { completed: 26, stitches: 3 };

export function CounterSample() {
  const [history, setHistory] = useState([start]);
  const { completed, stitches } = history[history.length - 1];
  const advance = (rows: number, count: number) =>
    setHistory([...history.slice(-100), { completed: rows, stitches: count }]);

  return (
    <div className={styles.sample}>
      <div className={styles.sampleTitle}>
        <span>すみれ色のマフラー</span>
        <button type="button" onClick={() => setHistory([start])}>最初に戻す</button>
      </div>
      <p aria-live="polite" aria-atomic="true" className={styles.tally}>
        <span><b>{Math.min(9999, completed + 1)}</b> {completed === 9999 ? "段完了" : "段目"}</span>
        <span><b>{stitches}</b> 目まで</span>
      </p>
      <div className={styles.commands} role="group" aria-label="声の代わりに、言葉を選んでください">
        <button type="button" disabled={completed >= 9999 || stitches > 9996} onClick={() => advance(completed, stitches + 3)}>3つ進めて</button>
        <button type="button" disabled={completed >= 9999} onClick={() => advance(completed + 1, 0)}>次の段</button>
        <button type="button" disabled={completed < 2} onClick={() => advance(completed - 2, 0)}>2段戻して</button>
        <button type="button" disabled={history.length === 1} onClick={() => setHistory(history.slice(0, -1))}>取り消し</button>
      </div>
      <p className={styles.fine}>言葉をタップしてお試しください。マイクは使いません。</p>
    </div>
  );
}
