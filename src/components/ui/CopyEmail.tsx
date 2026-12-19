"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { track } from "@/lib/analytics";

export function CopyEmail({
  email,
  copyLabel,
  copiedLabel,
}: {
  email: string;
  copyLabel: string;
  copiedLabel: string;
}) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      track("email_copy");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked: the address is plain text next to the button, so selecting it still works.
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      <span className="t-label text-text select-all">{email}</span>
      <Button
        variant="ghost"
        onClick={copy}
        aria-label={`${copyLabel}: ${email}`}
      >
        {copied ? copiedLabel : copyLabel}
      </Button>
      <span role="status" className="sr-only">
        {copied ? copiedLabel : ""}
      </span>
    </div>
  );
}
