"use client";

import React, { useState } from "react";
import { Copy, Check } from "lucide-react";

interface CopyEdiButtonProps {
  ediCode: string;
}

export function CopyEdiButton({ ediCode }: CopyEdiButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(ediCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Ignore clipboard failure
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-brand-teal/35 bg-surface px-3.5 py-2 text-xs font-semibold text-brand-teal-dark hover:bg-surface-sage transition-colors cursor-pointer"
    >
      {copied ? (
        <>
          <Check className="h-4 w-4 text-brand-teal" aria-hidden="true" />
          <span>Copied EDI: {ediCode}</span>
        </>
      ) : (
        <>
          <Copy className="h-4 w-4" aria-hidden="true" />
          <span>Copy Healthlink EDI ({ediCode})</span>
        </>
      )}
    </button>
  );
}
