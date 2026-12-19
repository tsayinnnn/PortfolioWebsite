"use client";

import { useState } from "react";
import { EMAIL } from "@/lib/links";

const ACCOUNTS = ["Dev wallet: software development", "Technical VA wallet: CRM, data, admin"];

/** There is no backend: the fields prefill an email in the visitor's mail app. */
export default function TransferForm() {
  const [form, setForm] = useState({ name: "", email: "", account: ACCOUNTS[0], message: "" });

  const set = (key: keyof typeof form) => (event: { target: { value: string } }) =>
    setForm((current) => ({ ...current, [key]: event.target.value }));

  const body = [
    form.name && `Name: ${form.name}`,
    form.email && `Email: ${form.email}`,
    `Account: ${form.account}`,
    form.message && `\n${form.message}`,
  ]
    .filter(Boolean)
    .join("\n")
    .replace(/\n/g, "\r\n");
  const href = `mailto:${EMAIL}?subject=${encodeURIComponent("Transfer request")}&body=${encodeURIComponent(body)}`;

  return (
    <form className="form" onSubmit={(event) => event.preventDefault()}>
      <label>
        Your name
        <input type="text" name="name" autoComplete="name" value={form.name} onChange={set("name")} />
      </label>
      <label>
        Email
        <input type="email" name="email" autoComplete="email" value={form.email} onChange={set("email")} />
      </label>
      <label>
        Account
        <select name="account" value={form.account} onChange={set("account")}>
          {ACCOUNTS.map((account) => (
            <option key={account}>{account}</option>
          ))}
        </select>
      </label>
      <label>
        What do you need?
        <textarea name="message" rows={3} value={form.message} onChange={set("message")} />
      </label>
      <a className="btn btn-dark" href={href}>
        Send request
      </a>
    </form>
  );
}
