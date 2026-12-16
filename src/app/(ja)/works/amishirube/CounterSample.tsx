"use client";

import { useState } from "react";
import type { AppLocale } from "@/i18n/amishirube";
import styles from "./amishirube.module.css";

// Match the sample scarf in the screenshot. No microphone, storage or network access.
const start = { completed: 26, stitches: 3 };
const copy = {
  ja: { name: "春待ちマフラー", reset: "最初に戻す", row: "段目", done: "段完了", stitches: "目まで", commands: ["3つ進めて", "次の段", "2段戻して", "取り消し"], hint: "言葉をタップしてお試しください。マイクは使いません。" },
  en: { name: "Spring scarf", reset: "Reset", row: "Row", done: "rows finished", stitches: "stitches", commands: ["Add three stitches", "Next row", "Go back two rows", "Undo"], hint: "Tap a command to try it. This demo doesn’t use your microphone." },
  "zh-Hant": { name: "春日圍巾", reset: "重新開始", row: "段", done: "段已完成", stitches: "針", commands: ["加三針", "下一段", "退兩段", "復原"], hint: "點一下指令試試看。這裡的示範不會使用麥克風。" },
};

export function CounterSample({ lang = "ja" }: { lang?: AppLocale }) {
  const t = copy[lang];
  const [history, setHistory] = useState([start]);
  const { completed, stitches } = history[history.length - 1];
  const advance = (rows: number, count: number) =>
    setHistory([...history.slice(-100), { completed: rows, stitches: count }]);
  const end = completed === 9999;
  const row = <b>{Math.min(9999, completed + 1)}</b>;

  return (
    <div className={styles.sample}>
      <div className={styles.sampleTitle}>
        <span>{t.name}</span>
        <button type="button" onClick={() => setHistory([start])}>{t.reset}</button>
      </div>
      <p aria-live="polite" aria-atomic="true" className={styles.tally}>
        <span>{lang === "en" && !end ? <>{t.row} {row}</> : <>{lang === "zh-Hant" && !end && "第 "}{row} {end ? t.done : t.row}</>}</span>
        <span><b>{stitches}</b> {t.stitches}</span>
      </p>
      <div className={styles.commands} role="group" aria-label={t.hint}>
        <button type="button" disabled={end || stitches > 9996} onClick={() => advance(completed, stitches + 3)}>{t.commands[0]}</button>
        <button type="button" disabled={end} onClick={() => advance(completed + 1, 0)}>{t.commands[1]}</button>
        <button type="button" disabled={completed < 2} onClick={() => advance(completed - 2, 0)}>{t.commands[2]}</button>
        <button type="button" disabled={history.length === 1} onClick={() => setHistory(history.slice(0, -1))}>{t.commands[3]}</button>
      </div>
      <p className={styles.fine}>{t.hint}</p>
    </div>
  );
}
