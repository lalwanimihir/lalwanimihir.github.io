"use client";

import { useState } from "react";

export function CopyEmail({ email }: { email: string }) {
  const [message, setMessage] = useState("");

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setMessage("Copied");
    } catch {
      setMessage("Could not copy");
    }
    setTimeout(() => setMessage(""), 2500);
  }

  return (
    <>
      <button type="button" onClick={copy} className="btn btn-line cursor-pointer">{message || "Copy email"}</button>
      <span role="status" className="sr-only">{message}</span>
    </>
  );
}
