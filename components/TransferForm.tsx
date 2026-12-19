"use client";

import { useState } from "react";
import { WEB3FORMS_KEY, openEmailApp, sendRequest } from "@/lib/contact";
import { LINKEDIN, external } from "@/lib/links";

const ACCOUNTS = ["Dev wallet: software development", "Technical VA wallet: CRM, data, admin"];

export default function TransferForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "sending") return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const text = (key: string) => String(data.get(key) ?? "").trim();
    const request = {
      name: text("name"),
      email: text("email"),
      account: text("account"),
      message: text("message"),
      botcheck: data.has("botcheck"),
    };

    if (!WEB3FORMS_KEY) {
      openEmailApp(request);
      return;
    }

    setStatus("sending");
    try {
      await sendRequest(request);
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  };

  return (
    <form className="form" onSubmit={onSubmit}>
      <label>
        Your name
        <input type="text" name="name" autoComplete="name" required />
      </label>
      <label>
        Email
        <input type="email" name="email" autoComplete="email" required />
      </label>
      <label>
        Account
        <select name="account">
          {ACCOUNTS.map((account) => (
            <option key={account}>{account}</option>
          ))}
        </select>
      </label>
      <label>
        What do you need?
        <textarea name="message" rows={3} required />
      </label>
      {/* Spam trap: people never see it, bots tick it. */}
      <input type="checkbox" name="botcheck" className="trap" tabIndex={-1} aria-hidden="true" />
      <button type="submit" className="btn btn-dark" aria-disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Send request"}
      </button>
      <p role="status" className={`form-status form-status-${status}`}>
        {status === "sent" && "Transfer received! I'll reply within one business day."}
        {status === "failed" && (
          <>
            That didn&apos;t go through. Please try again, or message me on{" "}
            <a href={LINKEDIN} {...external}>LinkedIn</a>.
          </>
        )}
      </p>
    </form>
  );
}
