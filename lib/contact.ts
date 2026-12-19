/**
 * Web3Forms access key. It stands in for the inbox address and is meant to be
 * public, so it is safe to commit. Get one at https://web3forms.com.
 * While it is empty, the form opens the visitor's email app instead.
 */
export const WEB3FORMS_KEY: string = "";

export type Request = { name: string; email: string; account: string; message: string; botcheck: boolean };

export async function sendRequest(request: Request) {
  const response = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      access_key: WEB3FORMS_KEY,
      subject: `Transfer request from ${request.name}`,
      from_name: "charlene.bank",
      ...request,
    }),
    signal: AbortSignal.timeout(15_000),
  });
  const result = await response.json();
  if (!response.ok || !result.success) throw new Error("Request was not accepted");
}

/** Scrambled so address harvesters can't read it from the page or the code. */
const INBOX = "bW9jLmxpYW1nQHplZG5hbnJlZm5hdWplbmVscmFoYw==";

export function openEmailApp({ name, email, account, message }: Request) {
  const to = [...atob(INBOX)].reverse().join("");
  const body = [`Name: ${name}`, `Email: ${email}`, `Account: ${account}`, "", message].join("\n").replace(/\r?\n/g, "\r\n");
  window.location.href = `mailto:${to}?subject=${encodeURIComponent("Transfer request")}&body=${encodeURIComponent(body)}`;
}
