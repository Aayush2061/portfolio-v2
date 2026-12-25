"use client";

import { useEffect, useRef, useState } from "react";

export default function CopyEmail() {
  const [status, setStatus] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  async function copyEmail() {
    if (timer.current) clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText("aayushbhandari6789@gmail.com");
      setStatus("Copied!");
    } catch {
      setStatus("Select the email address to copy.");
    }
    timer.current = setTimeout(() => setStatus(""), 2400);
  }

  return (
    <>
      <button type="button" onClick={copyEmail}>
        Copy
      </button>
      <span className="copy-status" aria-live="polite">
        {status}
      </span>
    </>
  );
}
