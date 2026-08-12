import { useState } from "react";
import { Info, Send } from "lucide-react";
import PageMeta from "../components/PageMeta.jsx";
import Reveal from "../components/Reveal.jsx";
import PageHero from "../components/ui/PageHero.jsx";
import InfoItem from "../components/ui/InfoItem.jsx";
import { WhatsAppIcon } from "../components/icons.jsx";

const initialForm = { name: "", phone: "", email: "", interest: "", message: "" };

const infoLinkClass = "block text-[0.98rem] font-medium text-ink transition-colors duration-200 ease-premium hover:text-bronze-deep";
const formNoteClass = "mt-sp-6 flex items-start gap-3 border-t border-b border-border py-sp-4 text-[0.85rem] text-ink-soft";

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState(null); // { type: "ok" | "err", text: string }

  const update = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    const { name, phone, email, interest, message } = form;

    if (!name.trim() || !phone.trim()) {
      setStatus({ type: "err", text: "Please fill in your name and phone number." });
      return;
    }

    const subject = encodeURIComponent(`Loan Enquiry from ${name}`);
    const bodyLines = [
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Email: ${email || "-"}`,
      `Loan interest: ${interest || "-"}`,
      "",
      message,
    ];
    const body = encodeURIComponent(bodyLines.join("\n"));
    window.location.href = `mailto:daramicrocredit@gmail.com?subject=${subject}&body=${body}`;

    setStatus({ type: "ok", text: "Opening your email app to send this enquiry to Dara Micro Credit…" });
    setForm(initialForm);
  };

  return (
    <>
      <PageMeta
        title="Contact Us — Dara Micro Credit | Achimota, Accra"
        description="Get in touch with Dara Micro Credit in Achimota, Accra. Call, WhatsApp, email, or apply for a loan online."
      />

      <PageHero
        crumb="Contact"
        eyebrow="Get In Touch"
        title="Let’s talk about your loan."
        lede="Visit our Achimota office, call, WhatsApp, or send your details below — a real person will get back to you."
      />

      {/* CONTACT INFO */}
      <section className="pt-0 pb-sp-8">
        <div className="container">
          <Reveal as="div" className="grid border-t border-border md:grid-cols-4">
            <InfoItem label="Visit Us">
              <p className="m-0 text-[0.98rem] font-medium text-ink">Achimota, Accra &ndash; Ghana</p>
            </InfoItem>
            <InfoItem label="Call Us">
              <a className={infoLinkClass} href="tel:+233302446357">0302 446 357</a>
              <a className={infoLinkClass} href="tel:+233558542830">0558 542 830</a>
            </InfoItem>
            <InfoItem label="Email Us">
              <a className={infoLinkClass} href="mailto:daramicrocredit@gmail.com">daramicrocredit@gmail.com</a>
            </InfoItem>
            <InfoItem label="Office Hours">
              <p className="m-0 text-[0.98rem] font-medium text-ink">
                Mon &ndash; Fri: 8:30am &ndash; 5:00pm
                <br />
                Sat: 9:00am &ndash; 1:00pm
              </p>
            </InfoItem>
          </Reveal>
        </div>
      </section>

      {/* FORM + MAP */}
      <section className="section-sunk">
        <div className="container grid items-start gap-sp-8 lg:grid-cols-2 lg:gap-sp-9">
          <Reveal as="div">
            <p className="label">Apply Online</p>
            <h2>Start your application</h2>
            <p className="lede mb-sp-6">
              Share a few details and we&rsquo;ll reach out to guide you through the rest &mdash; no commitment
              required.
            </p>

            <form id="apply-form" onSubmit={handleSubmit} noValidate>
              <div className="grid gap-sp-5 sm:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <label className="font-body text-[0.85rem] font-semibold text-ink" htmlFor="name">
                    Full Name <span className="text-bronze-deep">*</span>
                  </label>
                  <input
                    className="form-field"
                    type="text"
                    id="name"
                    autoComplete="name"
                    required
                    value={form.name}
                    onChange={update("name")}
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="font-body text-[0.85rem] font-semibold text-ink" htmlFor="phone">
                    Phone Number <span className="text-bronze-deep">*</span>
                  </label>
                  <input
                    className="form-field"
                    type="tel"
                    id="phone"
                    autoComplete="tel"
                    required
                    value={form.phone}
                    onChange={update("phone")}
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="font-body text-[0.85rem] font-semibold text-ink" htmlFor="email">
                    Email Address
                  </label>
                  <input
                    className="form-field"
                    type="email"
                    id="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={update("email")}
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="font-body text-[0.85rem] font-semibold text-ink" htmlFor="interest">
                    Loan Interest
                  </label>
                  <select className="form-field" id="interest" value={form.interest} onChange={update("interest")}>
                    <option value="">Select an option</option>
                    <option>Business Loan</option>
                    <option>Working Capital</option>
                    <option>Salary &amp; Personal Loan</option>
                    <option>Group Loan</option>
                    <option>Not sure yet</option>
                  </select>
                </div>
              </div>

              <div className="mt-sp-5 flex flex-col gap-2">
                <label className="font-body text-[0.85rem] font-semibold text-ink" htmlFor="message">
                  Tell us a bit more
                </label>
                <textarea
                  className="form-field min-h-[130px] resize-y"
                  id="message"
                  placeholder="What’s the loan for, and how much are you looking to borrow?"
                  value={form.message}
                  onChange={update("message")}
                />
              </div>

              <div className={formNoteClass}>
                <Info size={18} className="mt-px shrink-0 text-bronze" />
                <span>
                  Submitting opens your email app with these details addressed to our team. Prefer to talk now? Call{" "}
                  <a href="tel:+233302446357">0302 446 357</a> or message us on{" "}
                  <a href="https://wa.me/233558542830" target="_blank" rel="noopener">
                    WhatsApp
                  </a>
                  .
                </span>
              </div>

              <button type="submit" className="btn btn-primary mt-sp-6 w-full">
                Send Application
                <Send />
              </button>

              {status && (
                <p
                  className={`mt-sp-4 font-body text-[0.9rem] font-semibold ${
                    status.type === "ok" ? "text-[#3E6B4F]" : "text-[#A2402F]"
                  }`}
                  role="status"
                >
                  {status.text}
                </p>
              )}
            </form>
          </Reveal>

          <Reveal as="div">
            <div className="frame aspect-square rounded-md">
              <iframe
                title="Map showing Achimota, Accra, Ghana"
                src="https://www.google.com/maps?q=Achimota,+Accra,+Ghana&output=embed"
                width="100%"
                height="100%"
                className="block border-0 grayscale-[0.3] contrast-[1.02]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <div className={formNoteClass}>
              <WhatsAppIcon width={18} height={18} className="mt-px shrink-0 text-bronze" />
              <span>
                Prefer to chat? <strong className="text-navy">Message us on WhatsApp</strong> and
                we&rsquo;ll respond as soon as we can &mdash;{" "}
                <a href="https://wa.me/233558542830" target="_blank" rel="noopener">
                  0558 542 830
                </a>
                .
              </span>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
