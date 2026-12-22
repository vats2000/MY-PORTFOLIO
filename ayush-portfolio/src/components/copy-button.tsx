"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

/** Copies the address, and says so only when the browser has really done it. */
export function CopyButton({ text, children }: { text: string; children: string }) {
  const [state, setState] = useState<"ready" | "copied" | "failed">("ready");
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setState("copied");
    } catch {
      setState("failed");
    }
    setTimeout(() => setState("ready"), 2400);
  };
  return (
    <span data-needs-js>
      <Button onClick={copy} className="min-w-36">
        {state === "ready" ? children : state === "copied" ? "Copied" : "Select it to copy"}
      </Button>
      <span role="status" className="sr-only">
        {state === "copied" ? "Email address copied" : ""}
      </span>
    </span>
  );
}
