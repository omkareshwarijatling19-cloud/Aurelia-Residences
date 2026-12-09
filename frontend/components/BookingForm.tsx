
"use client";

import { useState } from "react";

export default function BookingForm() {
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    const form = e.currentTarget;
    const data = new FormData(form);

    try {
      const response = await fetch("http://localhost:3001/book", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          phone: data.get("phone"),
          date: data.get("date"),
          message: data.get("message") || "",
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Booking failed");
      }

      setMessage("Your viewing request was sent successfully!");
      form.reset();
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="mx-auto my-12 w-full max-w-2xl rounded-2xl border border-white/20 bg-black/80 p-6 text-white">
      <h2 className="mb-2 text-3xl font-bold">
        Book a Private Viewing
      </h2>

      <p className="mb-6 text-gray-400">
        Experience luxury living at Aurelia Residences.
      </p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input required name="name" placeholder="Full Name" className="w-full rounded-lg bg-white/10 p-3 text-white" />
        <input required name="email" type="email" placeholder="Email Address" className="w-full rounded-lg bg-white/10 p-3 text-white" />
        <input required name="phone" type="tel" placeholder="Phone Number" className="w-full rounded-lg bg-white/10 p-3 text-white" />

        <label className="block text-sm text-gray-300">
          Preferred Viewing Date
        </label>
        <input required name="date" type="date" className="w-full rounded-lg bg-white/10 p-3 text-white" />

        <textarea name="message" placeholder="Your Message" rows={4} className="w-full rounded-lg bg-white/10 p-3 text-white" />

        <button disabled={loading} type="submit" className="w-full rounded-lg bg-yellow-600 p-3 font-bold hover:bg-yellow-500 disabled:opacity-50">
          {loading ? "Sending..." : "Request a Viewing"}
        </button>

        {message && (
          <p className="rounded-lg bg-white/10 p-3 text-sm">
            {message}
          </p>
        )}
      </form>
    </section>
  );
}
