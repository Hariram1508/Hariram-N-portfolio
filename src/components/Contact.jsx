import { useState } from "react";
import { profile } from "../data/Portfolio";
import { EmailIcon, LinkedInIcon, PhoneIcon } from "./Icons";

export default function Contact() {
  const [showForm, setShowForm] = useState(false);
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio contact from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\nFrom: ${form.name} (${form.email})`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <section
      id="contact"
      className="flex min-h-[55vh] w-full scroll-mt-16 flex-col items-center justify-center bg-white px-4 py-12 sm:px-6 md:px-8 lg:px-16 xl:px-24"
    >
      <div className="mb-8 text-center">
        <p className="text-xs font-semibold text-gray-700 sm:text-sm md:text-base lg:text-lg">
          Get in Touch
        </p>
        <h2 className="mt-1 text-2xl font-bold text-black sm:mt-2 sm:text-3xl md:text-4xl lg:text-5xl">
          Contact Me
        </h2>
      </div>

      <div className="flex w-full max-w-4xl flex-col items-center justify-center gap-4 rounded-2xl border border-gray-400 bg-gray-50 p-5 shadow-md transition-all duration-300 hover:shadow-lg sm:flex-row sm:flex-wrap sm:gap-8 sm:rounded-3xl sm:p-6">
        <div className="flex items-center gap-2.5">
          <EmailIcon className="h-6 w-6 flex-shrink-0 text-gray-900" />
          <a
            href={`mailto:${profile.email}?subject=Contact&body=Hello,`}
            aria-label={`Email ${profile.name}`}
            className="rounded-md px-1.5 py-0.5 text-xs font-semibold text-gray-700 transition-all duration-300 hover:scale-105 hover:bg-gray-100/80 hover:text-gray-900 sm:text-sm md:text-base"
          >
            {profile.email}
          </a>
          <button
            type="button"
            onClick={handleCopy}
            className="rounded-full border border-gray-400 px-2.5 py-0.5 text-xs font-medium text-gray-700 transition hover:bg-gray-200"
          >
            {copied ? "Copied" : "Copy"}
          </button>
        </div>

        <div className="flex items-center gap-2.5">
          <PhoneIcon className="h-5 w-5 flex-shrink-0 text-gray-900" />
          <a
            href={`tel:${profile.phone.replace(/\s+/g, "")}`}
            className="rounded-md px-1.5 py-0.5 text-xs font-semibold text-gray-700 transition-all duration-300 hover:scale-105 hover:bg-gray-100/80 hover:text-gray-900 sm:text-sm md:text-base"
          >
            {profile.phone}
          </a>
        </div>

        <div className="flex items-center gap-2">
          <LinkedInIcon className="h-6 w-6 flex-shrink-0 text-gray-900" />
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Connect on LinkedIn"
            className="rounded-md px-1.5 py-0.5 text-xs font-semibold text-gray-700 transition-all duration-300 hover:scale-105 hover:bg-gray-100/80 hover:text-gray-900 sm:text-sm md:text-base"
          >
            LinkedIn
          </a>
        </div>
      </div>

      <div className="mt-8 flex justify-center">
        <button
          type="button"
          onClick={() => setShowForm((prev) => !prev)}
          aria-expanded={showForm}
          className="rounded-full border border-gray-600 px-6 py-2 text-xs font-semibold text-black transition-all duration-300 hover:scale-105 hover:bg-gray-100/80 hover:text-gray-800 sm:text-sm md:text-base"
        >
          {showForm ? "Hide Message Form" : "Send a Message"}
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="mt-6 w-full max-w-lg space-y-4 rounded-3xl border border-gray-300 bg-gray-50 p-6 shadow-sm"
        >
          <input
            name="name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Your Name"
            required
            className="w-full rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm text-gray-900 outline-none focus:border-gray-700"
          />
          <input
            name="email"
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="Your Email"
            required
            className="w-full rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm text-gray-900 outline-none focus:border-gray-700"
          />
          <textarea
            name="message"
            rows="4"
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            placeholder="Your Message"
            required
            className="w-full rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm text-gray-900 outline-none focus:border-gray-700"
          />
          <button
            type="submit"
            className="w-full rounded-full border border-gray-700 bg-gray-900 py-2.5 text-sm font-semibold text-white transition hover:bg-gray-700"
          >
            Send via Email Client
          </button>
        </form>
      )}
    </section>
  );
}
