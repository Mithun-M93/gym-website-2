import { useState, FormEvent } from 'react';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageCircle,
  CheckCircle2,
  Send,
  AlertCircle,
} from 'lucide-react';
import { InstagramIcon, FacebookIcon } from './SocialIcons';
import { BRAND_CONFIG, CONTACT_INFO, PROGRAMS } from '../data/clubData';

interface FormState {
  fullName: string;
  email: string;
  phone: string;
  program: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  message?: string;
}

export default function ContactSection() {
  const [form, setForm] = useState<FormState>({
    fullName: '',
    email: '',
    phone: '',
    program: PROGRAMS[0].title,
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (form.fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    const digits = form.phone.replace(/\D/g, '');
    if (digits.length < 7 || digits.length > 15) {
      next.phone = 'Please enter a valid phone number (7–15 digits).';
    }
    if (form.message.trim().length < 8) {
      next.message = 'Please enter a short message (at least 8 characters).';
    }
    return next;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validation = validate();
    setErrors(validation);
    if (Object.keys(validation).length === 0) {
      setSubmitted(true);
    }
  };

  const whatsappHref = `https://wa.me/${BRAND_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    `Hi ${BRAND_CONFIG.name}, I have an enquiry regarding ${form.program}.`
  )}`;

  return (
    <section id="contact" className="bg-white text-[#0A1015] py-20 lg:py-28">
      <div className="mx-auto max-w-[1224px] px-4 lg:px-6">
        {/* Heading */}
        <div className="mb-12">
          <div className="mb-4 flex items-center gap-3">
            <span className="h-[4px] w-10 bg-[#40C42C]" />
            <span className="font-display text-[13px] tracking-[0.16em] text-[#495867] uppercase">
              Contact Us
            </span>
          </div>
          <h2 className="font-display text-[36px] sm:text-[48px] leading-[1.12] tracking-[-0.02em] text-black uppercase">
            VISIT OR <span className="text-[#40C42C]">CONNECT WITH US.</span>
          </h2>
          <p className="mt-3 max-w-[580px] font-light-ui text-[16px] text-[#495867]">
            Have questions about memberships, personal coaching, or booking a tour? Send us an
            enquiry or reach out directly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Contact Info + Google Maps */}
          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-[12px] border border-[#DADCE0] bg-[#F3F3F3] p-6 space-y-5">
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] bg-black text-[#5CFA44]">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-display text-[14px] uppercase tracking-wider text-black">
                    Club Address
                  </div>
                  <p className="mt-1 text-[14px] text-[#363636]">
                    {CONTACT_INFO.addressLine1}
                    <br />
                    {CONTACT_INFO.addressLine2}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] bg-black text-[#5CFA44]">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-display text-[14px] uppercase tracking-wider text-black">
                    Phone
                  </div>
                  <a
                    href={CONTACT_INFO.phoneHref}
                    className="mt-1 inline-block text-[14px] font-medium-ui text-[#363636] hover:text-[#40C42C]"
                  >
                    {CONTACT_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] bg-black text-[#5CFA44]">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-display text-[14px] uppercase tracking-wider text-black">
                    Email
                  </div>
                  <a
                    href={`mailto:${CONTACT_INFO.email}`}
                    className="mt-1 inline-block text-[14px] font-medium-ui text-[#363636] hover:text-[#40C42C]"
                  >
                    {CONTACT_INFO.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] bg-black text-[#5CFA44]">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-display text-[14px] uppercase tracking-wider text-black">
                    Opening Hours
                  </div>
                  <ul className="mt-1 space-y-1 text-[14px] text-[#363636]">
                    {CONTACT_INFO.hours.map((h) => (
                      <li key={h.label}>
                        <strong>{h.label}:</strong> {h.time}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* WhatsApp + Social Buttons */}
              <div className="pt-3 border-t border-[#DADCE0] flex flex-wrap items-center gap-3">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-[10px] bg-[#40C42C] px-4 py-2.5 font-semibold-ui text-[13px] text-black transition-colors hover:bg-[#5CFA44]"
                >
                  <MessageCircle className="h-4 w-4" />
                  Chat on WhatsApp
                </a>

                <a
                  href={CONTACT_INFO.socials.instagram}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                  className="flex h-10 w-10 items-center justify-center rounded-[10px] border border-[#DADCE0] bg-white text-black transition-colors hover:border-[#40C42C] hover:text-[#40C42C]"
                >
                  <InstagramIcon className="h-4 w-4" />
                </a>

                <a
                  href={CONTACT_INFO.socials.facebook}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Facebook"
                  className="flex h-10 w-10 items-center justify-center rounded-[10px] border border-[#DADCE0] bg-white text-black transition-colors hover:border-[#40C42C] hover:text-[#40C42C]"
                >
                  <FacebookIcon className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* Google Maps Embed */}
            <div className="overflow-hidden rounded-[12px] border border-[#DADCE0] bg-[#F3F3F3]">
              <iframe
                title={`${BRAND_CONFIG.name} Location Map (Placeholder)`}
                src={CONTACT_INFO.mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-56 w-full border-0"
              />
            </div>
          </div>

          {/* Right: Validated Enquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-[12px] bg-black p-6 sm:p-9 text-white shadow-xl">
              <h3 className="font-display text-[26px] text-white">
                Send an Online Enquiry
              </h3>
              <p className="mt-1.5 text-[14px] text-[#A3A3A3]">
                Fill out the form below. Validation runs immediately; connecting a live CRM or
                email API enables automated delivery in production.
              </p>

              {submitted ? (
                <div className="mt-7 rounded-[12px] border border-[#40C42C] bg-[#141414] p-6 space-y-4">
                  <div className="flex items-center gap-3 text-[#8CFA7B]">
                    <CheckCircle2 className="h-6 w-6 shrink-0" />
                    <h4 className="font-display text-[20px] text-white">
                      Enquiry Validated & Recorded Locally
                    </h4>
                  </div>
                  <p className="text-[14px] leading-[1.6] text-[#F2F2F2]">
                    Thank you, <strong>{form.fullName}</strong>. Your interest in{' '}
                    <strong>{form.program}</strong> has been captured in this preview session.
                    (Production email/CRM dispatch requires connecting a backend endpoint or form
                    service.)
                  </p>
                  <div className="flex flex-wrap gap-3 pt-2">
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-ff-green"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Send via WhatsApp Now
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setForm({
                          fullName: '',
                          email: '',
                          phone: '',
                          program: PROGRAMS[0].title,
                          message: '',
                        });
                      }}
                      className="rounded-[10px] border border-white/25 px-5 py-3 font-medium-ui text-[14px] text-white hover:border-white cursor-pointer"
                    >
                      Submit Another Enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-name" className="block text-[13px] font-medium-ui text-[#F2F2F2] mb-1.5">
                        Full Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={form.fullName}
                        onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                        placeholder="Your full name"
                        className="w-full rounded-[10px] border border-white/20 bg-[#141414] px-4 py-3 text-[15px] text-white placeholder:text-[#6E6E6E] focus:border-[#40C42C] focus:outline-none"
                      />
                      {errors.fullName && (
                        <p className="mt-1.5 flex items-center gap-1 text-[12px] text-[#FC5185]">
                          <AlertCircle className="h-3.5 w-3.5" />
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="contact-email" className="block text-[13px] font-medium-ui text-[#F2F2F2] mb-1.5">
                        Email Address *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="you@example.com"
                        className="w-full rounded-[10px] border border-white/20 bg-[#141414] px-4 py-3 text-[15px] text-white placeholder:text-[#6E6E6E] focus:border-[#40C42C] focus:outline-none"
                      />
                      {errors.email && (
                        <p className="mt-1.5 flex items-center gap-1 text-[12px] text-[#FC5185]">
                          <AlertCircle className="h-3.5 w-3.5" />
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-phone" className="block text-[13px] font-medium-ui text-[#F2F2F2] mb-1.5">
                        Phone Number *
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="+91 98765 43210"
                        className="w-full rounded-[10px] border border-white/20 bg-[#141414] px-4 py-3 text-[15px] text-white placeholder:text-[#6E6E6E] focus:border-[#40C42C] focus:outline-none"
                      />
                      {errors.phone && (
                        <p className="mt-1.5 flex items-center gap-1 text-[12px] text-[#FC5185]">
                          <AlertCircle className="h-3.5 w-3.5" />
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="contact-program" className="block text-[13px] font-medium-ui text-[#F2F2F2] mb-1.5">
                        Interested Program
                      </label>
                      <select
                        id="contact-program"
                        value={form.program}
                        onChange={(e) => setForm({ ...form, program: e.target.value })}
                        className="w-full rounded-[10px] border border-white/20 bg-[#141414] px-4 py-3 text-[15px] text-white focus:border-[#40C42C] focus:outline-none"
                      >
                        {PROGRAMS.map((p) => (
                          <option key={p.id} value={p.title}>
                            {p.title}
                          </option>
                        ))}
                        <option value="General Membership">General Membership</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-[13px] font-medium-ui text-[#F2F2F2] mb-1.5">
                      Message *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Tell us about your fitness goals or preferred workout timings..."
                      className="w-full rounded-[10px] border border-white/20 bg-[#141414] px-4 py-3 text-[15px] text-white placeholder:text-[#6E6E6E] focus:border-[#40C42C] focus:outline-none"
                    />
                    {errors.message && (
                      <p className="mt-1.5 flex items-center gap-1 text-[12px] text-[#FC5185]">
                        <AlertCircle className="h-3.5 w-3.5" />
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <button type="submit" className="btn-ff-light w-full sm:w-auto">
                    <Send className="h-4 w-4" />
                    Submit Enquiry
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
