"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { services, waLink } from "@/lib/site";

const serviceOptions = [
  ...services.map((s) => s.title),
  "Lainnya / belum yakin",
];

export default function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    area: "",
    service: serviceOptions[0],
    message: "",
  });

  const update =
    (key: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const lines = [
      "Halo Amanah Teknik, saya ingin booking service.",
      "",
      `Nama: ${form.name || "-"}`,
      `No. HP: ${form.phone || "-"}`,
      `Area / lokasi: ${form.area || "-"}`,
      `Jenis layanan: ${form.service}`,
      `Keluhan: ${form.message || "-"}`,
    ];
    window.open(waLink(lines.join("\n")), "_blank", "noopener,noreferrer");
  };

  const field =
    "w-full rounded-2xl border border-ink/10 bg-white px-4 py-3 text-sm text-ink outline-none transition-colors placeholder:text-ink-muted/70 focus:border-brand-500 focus:ring-2 focus:ring-brand-100";
  const label = "mb-1.5 block text-xs font-bold uppercase tracking-wide text-ink-soft";

  return (
    <form onSubmit={handleSubmit} className="card space-y-4 sm:p-7">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className={label} htmlFor="name">
            Nama
          </label>
          <input
            id="name"
            required
            value={form.name}
            onChange={update("name")}
            placeholder="Nama Anda"
            className={field}
          />
        </div>
        <div>
          <label className={label} htmlFor="phone">
            No. HP / WhatsApp
          </label>
          <input
            id="phone"
            inputMode="tel"
            value={form.phone}
            onChange={update("phone")}
            placeholder="08xxxxxxxxxx"
            className={field}
          />
        </div>
      </div>

      <div>
        <label className={label} htmlFor="area">
          Area / Lokasi
        </label>
        <input
          id="area"
          value={form.area}
          onChange={update("area")}
          placeholder="mis. Seminyak, Denpasar, Ubud…"
          className={field}
        />
      </div>

      <div>
        <label className={label} htmlFor="service">
          Jenis Layanan
        </label>
        <select id="service" value={form.service} onChange={update("service")} className={field}>
          {serviceOptions.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </div>

      <div>
        <label className={label} htmlFor="message">
          Ceritakan keluhannya
        </label>
        <textarea
          id="message"
          rows={4}
          value={form.message}
          onChange={update("message")}
          placeholder="mis. air water heater tidak panas, kompor api merah…"
          className={`${field} resize-none`}
        />
      </div>

      <motion.button
        type="submit"
        whileTap={{ scale: 0.98 }}
        className="btn-flame w-full"
      >
        Kirim via WhatsApp
      </motion.button>
      <p className="text-center text-xs text-ink-muted">
        Form ini akan membuka WhatsApp dengan pesan otomatis. Data tidak disimpan di server.
      </p>
    </form>
  );
}
