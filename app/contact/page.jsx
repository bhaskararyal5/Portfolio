"use client";
// app/contact/page.jsx  ->  the CONTACT page (address: /contact)
// Left: email (with Copy button) and social cards. Right: message form.
// The form sends the message straight from the website (through the free FormSubmit
// service) to site.email. Nothing opens on the visitor's device.
// Email and links are set in lib/data.js.
import { useState } from "react";
import { site } from "@/lib/data";
import { Mail, GitHub, LinkedIn, Instagram, Facebook } from "@/components/icons";

const links = [
  { label: "LinkedIn", handle: "bhaskar-aryal", href: site.linkedin, Icon: LinkedIn },
  { label: "GitHub", handle: "@bhaskararyal5", href: site.github, Icon: GitHub },
  { label: "Instagram", handle: "@bhaskar_5960", href: site.instagram, Icon: Instagram },
  { label: "Facebook", handle: "bhaskar.aryal.524", href: site.facebook, Icon: Facebook },
];

export default function Contact() {
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const [copied, setCopied] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    const form = e.target;
    const f = new FormData(form);
    setStatus("sending");
    const name = f.get("name"), email = f.get("email"), message = f.get("message");
    try {
      let ok = false;
      if (site.web3formsKey) {
        // Web3Forms: no activation step, delivers straight to the email you registered the key with
        const res = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            access_key: site.web3formsKey,
            subject: `Portfolio message from ${name}`,
            from_name: "Portfolio website",
            name, email, message,
            botcheck: f.get("_honey") ? true : false, // hidden spam trap
          }),
        });
        const data = await res.json().catch(() => ({}));
        ok = res.ok && data.success === true;
      } else {
        // FormSubmit: needs a one-time activation email click after the first message
        const res = await fetch(site.formEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            name, email, message,
            _honey: f.get("_honey"),
            _replyto: email,
            _subject: `Portfolio message from ${name}`,
            _template: "table",
          }),
        });
        const data = await res.json().catch(() => ({}));
        ok = res.ok && (data.success === true || data.success === "true");
      }
      if (ok) { setStatus("sent"); form.reset(); } else { setStatus("error"); }
    } catch {
      setStatus("error");
    }
  };
  const copy = async () => {
    try { await navigator.clipboard.writeText(site.email); setCopied(true); setTimeout(() => setCopied(false), 1800); } catch {}
  };

  return (
    <section className="hero">
      <div className="eyebrow">Contact</div>
      <h1>Let's build something meaningful.</h1>
      <p className="lead">Have a project, an idea or just want to say hello? Send a message or find me on any of these.</p>

      <div className="ctGrid">
        <div className="ctLeft">
          <div className="ctMail panel">
            <span className="ctIcon"><Mail /></span>
            <div className="ctText"><small>Email</small><a href={`mailto:${site.email}`}>{site.email}</a></div>
            <button type="button" onClick={copy} className="copyBtn">{copied ? "Copied!" : "Copy"}</button>
          </div>
          {links.map(({ label, handle, href, Icon }) => (
            <a key={label} className="ctLink panel" href={href} target="_blank" rel="noopener noreferrer">
              <span className="ctIcon"><Icon /></span>
              <span className="ctText"><small>{label}</small><b>{handle}</b></span>
              <span className="ctArrow" aria-hidden="true">↗</span>
            </a>
          ))}
        </div>

        <form className="panel cform" onSubmit={submit}>
          <h2>Send a message</h2>
          <label>Name<input name="name" placeholder="Your name" required /></label>
          <label>Email<input name="email" type="email" placeholder="you@example.com" required /></label>
          <label>Message<textarea name="message" rows={6} placeholder="How can I help?" required /></label>
          <input type="text" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ display: "none" }} />
          <button className="btn primary" type="submit" disabled={status === "sending"}>
            {status === "sending" ? "Sending..." : "Send message"}
          </button>
          {status === "sent" && <small className="note ok" role="status">Thank you! Your message was sent. I will get back to you soon.</small>}
          {status === "error" && (
            <small className="note bad" role="alert">
              Sorry, the message could not be sent. Please try again, or email me at{" "}
              <a href={`mailto:${site.email}`}>{site.email}</a>.
            </small>
          )}
          {(status === "idle" || status === "sending") && <small className="note">Your message is sent directly from this website.</small>}
        </form>
      </div>
    </section>
  );
}
