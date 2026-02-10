"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Section } from "@/components/Section";

export function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<"idle" | "ok" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setStatus("idle");
    setErrorMsg("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });

      const data = await res.json();

      if (!res.ok || !data.ok) {
        setStatus("error");
        setErrorMsg(data?.error || "Failed to send");
      } else {
        setStatus("ok");
        setName("");
        setEmail("");
        setMessage("");
      }
    } catch {
      setStatus("error");
      setErrorMsg("Network error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Section id="contact" title="Contact">
      <div className="grid lg:grid-cols-2 gap-6 items-start">
        {/* left info */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="rounded-3xl bg-white/5 border border-white/10 p-6"
        >
          <p className="text-white/80 text-lg font-semibold">Let’s build something.</p>
          <p className="text-white/70 mt-2 leading-relaxed">
            Send me a message here. I will receive it in Telegram instantly.
          </p>

          <div className="mt-6 space-y-3 text-white/70">
            <div>
              <p className="text-white/50 text-sm">Email</p>
              <a className="hover:text-white transition" href="mailto:bshukrulloh05@gmail.com">
                bshukrulloh05@gmail.com
              </a>
            </div>
            <div>
              <p className="text-white/50 text-sm">Location</p>
              <p>Tashkent, Uzbekistan</p>
            </div>
          </div>
        </motion.div>

        {/* form */}
        <motion.form
          onSubmit={onSubmit}
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: 0.05 }}
          className="rounded-3xl bg-white/5 border border-white/10 p-6"
        >
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="text-white/60 text-sm">Your name</label>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-2 w-full rounded-2xl bg-black/20 border border-white/10 px-4 py-3 outline-none focus:border-white/25 transition"
                placeholder="Name"
                required
                minLength={2}
              />
            </div>

            <div>
              <label className="text-white/60 text-sm">Your email</label>
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                type="email"
                className="mt-2 w-full rounded-2xl bg-black/20 border border-white/10 px-4 py-3 outline-none focus:border-white/25 transition"
                placeholder="name@gmail.com"
                required
              />
            </div>
          </div>

          <div className="mt-4">
            <label className="text-white/60 text-sm">Message</label>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="mt-2 w-full min-h-[140px] rounded-2xl bg-black/20 border border-white/10 px-4 py-3 outline-none focus:border-white/25 transition resize-none"
              placeholder="Write your message..."
              required
              minLength={5}
            />
          </div>

          <div className="mt-5 flex items-center gap-3">
            <button
              disabled={loading}
              className="px-6 py-3 rounded-2xl bg-teal-400 text-black font-semibold hover:opacity-90 transition disabled:opacity-60"
            >
              {loading ? "Sending..." : "Send message"}
            </button>

            {status === "ok" && (
              <span className="text-teal-300">Sent ✅ (check Telegram)</span>
            )}
            {status === "error" && (
              <span className="text-red-300">Error: {errorMsg}</span>
            )}
          </div>
        </motion.form>
      </div>
    </Section>
  );
}
