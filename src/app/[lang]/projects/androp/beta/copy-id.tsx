"use client";

import { useEffect, useState } from "react";
import { Check, Copy } from "lucide-react";
import styles from "./beta.module.css";

type CopyProps = { value: string; label: string; copied: string; manual: string };

export default function CopyID({ value, label, copied, manual }: CopyProps) {
  const [status, setStatus] = useState("");
  useEffect(() => {
    if (!status) return;
    const timer = window.setTimeout(() => setStatus(""), 2300);
    return () => window.clearTimeout(timer);
  }, [status]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setStatus(copied);
    } catch {
      setStatus(manual);
    }
  }

  return (
    <>
      <span className={styles.id}>{value}</span>
      <button className={styles.copy} type="button" onClick={copy} aria-label={label} title={label}>
        {status === copied ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
        <span role="status">{status}</span>
      </button>
    </>
  );
}
