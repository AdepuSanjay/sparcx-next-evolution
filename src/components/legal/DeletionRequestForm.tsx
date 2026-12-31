import { useState, type FormEvent } from "react";
import { LEGAL } from "@/config/legal";

/** Set VITE_DATA_DELETION_ENDPOINT to a POST endpoint that stores the request and returns 2xx. */
const ENDPOINT = import.meta.env.VITE_DATA_DELETION_ENDPOINT as string | undefined;

const field = "mt-1 w-full rounded-md border border-neutral-400 bg-background px-3 py-2 focus:outline-none focus:ring-2 focus:ring-ring";

const DeletionRequestForm = () => {
  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;

    if (!ENDPOINT) {
      const body = `Full name: ${data.fullName}\nRegistered email: ${data.email}\nWhatsApp number: ${data.phone || "-"}\n\n${data.details}`;
      window.location.href = `mailto:${LEGAL.email}?subject=${encodeURIComponent("Data deletion request")}&body=${encodeURIComponent(body)}`;
      setStatus(`Your request has not been sent yet. Send the email draft that opened, or write to ${LEGAL.email}.`);
      return;
    }

    setSending(true);
    setStatus("");
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setStatus("Request received. We will email you to verify your identity.");
    } catch {
      setStatus(`Your request could not be sent. Try again, or email ${LEGAL.email}.`);
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="request-form" className="scroll-mt-6 rounded-lg border border-border bg-muted p-5 sm:p-7">
      <h2 className="!text-2xl">Request deletion</h2>
      {!ENDPOINT && <p className="text-sm">Online submission is not connected yet. This form prepares an email for you to send.</p>}
      <form onSubmit={submit} className="mt-5 space-y-4 text-sm font-medium">
        <label className="block">Full name<input name="fullName" required maxLength={100} autoComplete="name" className={field} /></label>
        <label className="block">Registered email address<input name="email" type="email" required maxLength={200} autoComplete="email" className={field} /></label>
        <label className="block">WhatsApp phone number (optional)<input name="phone" type="tel" maxLength={20} autoComplete="tel" placeholder="+91 98765 43210" className={field} /></label>
        <label className="block">What should we delete, and why?<textarea name="details" required rows={4} maxLength={1500} className={field} /></label>
        <button type="submit" disabled={sending} className="rounded-full bg-primary px-6 py-3 font-semibold text-black disabled:opacity-60">
          {sending ? "Submitting…" : ENDPOINT ? "Submit deletion request" : "Create email request"}
        </button>
        <p role="status" className="font-semibold">{status}</p>
      </form>
    </section>
  );
};

export default DeletionRequestForm;
