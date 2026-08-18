import { useRef, useState } from "react";
import useReveal from "../lib/useReveal";

export default function Contact() {
  const ref = useRef(null);
  useReveal(ref);
  const [status, setStatus] = useState({ state: "idle", msg: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;
    const data = new FormData(form);
    setStatus({ state: "loading", msg: "" });

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data,
      });
      const json = await res.json();
      if (json.success) {
        setStatus({ state: "success", msg: "Message sent — I'll get back to you soon." });
        form.reset();
      } else {
        setStatus({ state: "error", msg: "Something went wrong. Please try emailing me directly." });
      }
    } catch {
      setStatus({ state: "error", msg: "Something went wrong. Please try emailing me directly." });
    }
  };

  return (
    <section id="contact" ref={ref} className="relative py-28 md:py-36 px-6 md:px-10">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16">
        <div>
          <div data-reveal className="flex items-center gap-3 mb-6">
            <span className="font-mono-tag text-xs text-accent">05</span>
            <span className="h-px w-10 bg-line" />
            <span className="font-mono-tag text-xs text-muted">Contact</span>
          </div>
          <h2 data-reveal className="font-display text-[clamp(2rem,5vw,3.6rem)] font-semibold leading-[1.05] mb-6">
            Got something worth building?
          </h2>
          <p data-reveal className="text-muted leading-relaxed max-w-md mb-10">
            I'm open to new opportunities and interesting problems. Drop a message and I'll get
            back to you.
          </p>

          <div data-reveal className="space-y-4 mb-10">
            <a href="mailto:karthiknee12@gmail.com" data-hover className="flex items-center gap-3 text-paper hover:text-accent transition-colors">
              <Icon name="mail" /> karthiknee12@gmail.com
            </a>
            <a href="tel:+918431082731" data-hover className="flex items-center gap-3 text-paper hover:text-accent transition-colors">
              <Icon name="phone" /> +91 84310 82731
            </a>
            <p className="flex items-center gap-3 text-muted">
              <Icon name="pin" /> Bengaluru, India
            </p>
          </div>

          <div data-reveal className="flex items-center gap-4">
            <a
              href="https://github.com/Karthikramesh12"
              target="_blank"
              rel="noopener noreferrer"
              data-hover
              className="w-11 h-11 rounded-full border border-line flex items-center justify-center hover:border-accent hover:text-accent transition-colors"
            >
              <Icon name="gh" />
            </a>
            <a
              href="https://www.linkedin.com/in/karthik-ramesh-1b50a62ba/"
              target="_blank"
              rel="noopener noreferrer"
              data-hover
              className="w-11 h-11 rounded-full border border-line flex items-center justify-center hover:border-accent hover:text-accent transition-colors"
            >
              <Icon name="li" />
            </a>
          </div>
        </div>

        <form
          data-reveal
          onSubmit={handleSubmit}
          className="space-y-5 rounded-2xl border border-line bg-surface-2/80 backdrop-blur-sm p-6 sm:p-8"
        >
          <input type="hidden" name="access_key" value="4c10adac-d878-4b3d-80e9-f9e784f78084" />
          <input type="hidden" name="subject" value="New message from portfolio site" />

          <div className="grid sm:grid-cols-2 gap-5">
            <Field id="name" name="name" label="Full Name" required />
            <Field id="email" name="email" label="Email" type="email" required />
          </div>
          <Field id="subject_line" name="subject_line" label="Subject" />
          <Field id="message" name="message" label="Your Message" textarea required />

          <button
            type="submit"
            data-hover
            disabled={status.state === "loading"}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 rounded-full bg-accent text-ink px-8 py-4 font-medium hover:opacity-90 transition-opacity disabled:opacity-50"
          >
            {status.state === "loading" ? "Sending…" : "Send Message"}
            <span aria-hidden>→</span>
          </button>

          {status.msg && (
            <p className={`text-sm ${status.state === "success" ? "text-accent" : "text-[#ff5c8a]"}`}>
              {status.msg}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}

function Field({ id, name, label, type = "text", required, textarea }) {
  const Comp = textarea ? "textarea" : "input";
  return (
    <div className="relative">
      <Comp
        id={id}
        name={name}
        type={textarea ? undefined : type}
        rows={textarea ? 5 : undefined}
        required={required}
        placeholder=" "
        className="peer w-full bg-ink/60 border border-line rounded-lg focus:border-accent outline-none px-4 pt-6 pb-2.5 text-paper placeholder-transparent transition-colors resize-none"
      />
      <label
        htmlFor={id}
        className="absolute left-4 top-4 text-muted transition-all duration-200 peer-focus:top-2 peer-focus:text-xs peer-focus:text-accent peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-xs"
      >
        {label}
      </label>
    </div>
  );
}

function Icon({ name }) {
  const paths = {
    mail: "M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2Zm0 4-8 5-8-5V6l8 5 8-5v2Z",
    phone: "M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.2.2 2.4.6 3.5.1.4 0 .8-.2 1L6.6 10.8Z",
    pin: "M12 0C7.6 0 4 3.6 4 8c0 6 8 16 8 16s8-10 8-16c0-4.4-3.6-8-8-8Zm0 11a3 3 0 1 1 0-6 3 3 0 0 1 0 6Z",
    gh: "M12 .5C5.65.5.5 5.65.5 12c0 5.09 3.29 9.4 7.86 10.93.57.1.79-.25.79-.55v-2.15c-3.2.7-3.87-1.35-3.87-1.35-.53-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.7.08-.7 1.17.08 1.78 1.2 1.78 1.2 1.04 1.77 2.72 1.26 3.38.96.1-.75.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.68 0-1.26.45-2.28 1.19-3.08-.12-.29-.52-1.46.11-3.04 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.64 1.58.24 2.75.12 3.04.74.8 1.18 1.82 1.18 3.08 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.05.78 2.12v3.14c0 .3.21.66.8.55A10.52 10.52 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z",
    li: "M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.03-1.85-3.03-1.85 0-2.14 1.45-2.14 2.94v5.66H9.36V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z",
  };
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" className="shrink-0">
      <path d={paths[name]} />
    </svg>
  );
}
