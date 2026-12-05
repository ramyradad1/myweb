'use client';

import { useState } from 'react';
import styles from './page.module.css';

export default function ChecklistInteractive({
  steps,
}: {
  steps: { title: string; detail: string }[];
}) {
  const [done, setDone] = useState<boolean[]>(() => steps.map(() => false));
  const doneCount = done.filter(Boolean).length;

  const toggle = (i: number) =>
    setDone((prev) => prev.map((v, j) => (j === i ? !v : v)));

  return (
    <div>
      <div className={styles.toolbar}>
        <span aria-live="polite">
          {doneCount} of {steps.length} done
        </span>
        <button type="button" className="btn btn-primary" onClick={() => window.print()}>
          Print / save as PDF
        </button>
      </div>
      <ol className={styles.list}>
        {steps.map((step, i) => (
          <li key={step.title} className={done[i] ? styles.done : undefined}>
            <label>
              <input type="checkbox" checked={done[i]} onChange={() => toggle(i)} />
              <span>
                <strong>
                  {i + 1}. {step.title}
                </strong>
                <span className={styles.detail}>{step.detail}</span>
              </span>
            </label>
          </li>
        ))}
      </ol>
    </div>
  );
}
