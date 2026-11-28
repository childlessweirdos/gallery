"use client";

import { useState } from "react";

export function WeirdoSubmit() {
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState("");

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setStatus("sending");
    setError("");
    try {
      const response = await fetch("/api/weirdos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: String(data.get("name") ?? ""),
          url: String(data.get("url") ?? ""),
          line: String(data.get("line") ?? ""),
          email: String(data.get("email") ?? ""),
          permission: data.get("permission") === "yes",
          company: String(data.get("company") ?? ""),
        }),
      });
      const body = (await response.json().catch(() => ({}))) as { error?: string };
      if (!response.ok) {
        setStatus("idle");
        setError(body.error || "That note could not be kept.");
        return;
      }
      setStatus("done");
    } catch {
      setStatus("idle");
      setError("That note could not be kept.");
    }
  }

  if (status === "done") {
    return (
      <p className="mt-4 border-t border-ink pt-3 font-sans text-sm leading-relaxed">
        Sent. If it belongs on the page, it will show up here.
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit} className="mt-6 max-w-xl border-t border-ink pt-4">
      <div className="grid gap-3">
        <label className="grid gap-1">
          <span className="font-mono text-[11px] uppercase tracking-[0.14em]">Name</span>
          <input
            name="name"
            required
            maxLength={80}
            autoComplete="name"
            className="border border-ink bg-transparent px-3 py-2 font-sans text-sm outline-none"
          />
        </label>
        <label className="grid gap-1">
          <span className="font-mono text-[11px] uppercase tracking-[0.14em]">Website or page</span>
          <input
            name="url"
            type="url"
            required
            maxLength={300}
            placeholder="https://"
            className="border border-ink bg-transparent px-3 py-2 font-sans text-sm outline-none placeholder:text-ink/40"
          />
        </label>
        <label className="grid gap-1">
          <span className="font-mono text-[11px] uppercase tracking-[0.14em]">A line about the work</span>
          <input
            name="line"
            required
            maxLength={160}
            className="border border-ink bg-transparent px-3 py-2 font-sans text-sm outline-none"
          />
        </label>
        <label className="grid gap-1">
          <span className="font-mono text-[11px] uppercase tracking-[0.14em]">Email</span>
          <input
            name="email"
            type="email"
            required
            maxLength={254}
            autoComplete="email"
            className="border border-ink bg-transparent px-3 py-2 font-sans text-sm outline-none"
          />
          <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink/55">
            Kept private. Used only if a reply is needed.
          </span>
        </label>
        <label className="flex items-start gap-2 font-sans text-sm leading-relaxed">
          <input name="permission" type="checkbox" value="yes" required className="mt-1 accent-ink" />
          <span>The name, the line, and the link may be shown on this page.</span>
        </label>
      </div>
      <input name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" defaultValue="" />
      <button
        type="submit"
        disabled={status === "sending"}
        className="mt-4 border border-ink px-3 py-2 font-mono text-[11px] uppercase tracking-[0.14em] hover:bg-ink hover:text-paper disabled:opacity-50"
      >
        {status === "sending" ? "Sending" : "Send the corner"}
      </button>
      {error ? <p className="mt-2 font-sans text-sm text-vermilion">{error}</p> : null}
    </form>
  );
}
