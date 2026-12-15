import { MessageCircle } from 'lucide-react';
import { InstagramIcon, FacebookIcon } from './SocialIcons';
import { BRAND_CONFIG, CONTACT_INFO, NAV_LINKS } from '../data/clubData';
import { BrandLogo } from './Navbar';

export default function Footer() {
  const whatsappUrl = `https://wa.me/${BRAND_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    BRAND_CONFIG.whatsappDefaultMessage
  )}`;

  return (
    <footer className="bg-black text-white">
      {/* Signature Formula-style Electric Green Accent Bar */}
      <div className="h-[6px] w-full bg-[#40C42C]" />

      <div className="mx-auto max-w-[1224px] px-4 py-14 lg:px-6 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/12">
          {/* Brand Column */}
          <div className="lg:col-span-5 space-y-4">
            <BrandLogo />
            <p className="max-w-[380px] font-light-ui text-[14px] leading-[1.6] text-[#A3A3A3]">
              A modern performance fitness club built around structured strength, conditioning,
              certified personal training, and an encouraging community.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href={CONTACT_INFO.socials.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label={`${BRAND_CONFIG.shortName} Instagram`}
                className="flex h-9 w-9 items-center justify-center rounded-[8px] border border-white/15 text-white transition-colors hover:border-[#5CFA44] hover:text-[#5CFA44]"
              >
                <InstagramIcon className="h-4 w-4" />
              </a>
              <a
                href={CONTACT_INFO.socials.facebook}
                target="_blank"
                rel="noreferrer"
                aria-label={`${BRAND_CONFIG.shortName} Facebook`}
                className="flex h-9 w-9 items-center justify-center rounded-[8px] border border-white/15 text-white transition-colors hover:border-[#5CFA44] hover:text-[#5CFA44]"
              >
                <FacebookIcon className="h-4 w-4" />
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                aria-label={`${BRAND_CONFIG.shortName} WhatsApp`}
                className="flex h-9 w-9 items-center justify-center rounded-[8px] border border-white/15 text-white transition-colors hover:border-[#5CFA44] hover:text-[#5CFA44]"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-3">
            <h4 className="font-display text-[13px] tracking-[0.14em] text-[#8CFA7B] uppercase mb-4">
              Quick Links
            </h4>
            <ul className="grid grid-cols-2 gap-y-2.5 gap-x-4 text-[14px]">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[#F2F2F2] transition-colors hover:text-[#5CFA44]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#timetable"
                  className="text-[#F2F2F2] transition-colors hover:text-[#5CFA44]"
                >
                  Timetable
                </a>
              </li>
              <li>
                <a
                  href="#bmi-calculator"
                  className="text-[#F2F2F2] transition-colors hover:text-[#5CFA44]"
                >
                  BMI Tool
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Integrations Transparency */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="font-display text-[13px] tracking-[0.14em] text-[#8CFA7B] uppercase mb-4">
              Club Hours & Info
            </h4>
            <p className="text-[14px] text-[#F2F2F2]">
              {CONTACT_INFO.addressLine1}, {CONTACT_INFO.addressLine2}
            </p>
            <p className="text-[14px] text-[#A3A3A3]">
              {CONTACT_INFO.phoneDisplay} • {CONTACT_INFO.email}
            </p>
            <div className="rounded-[8px] border border-white/10 bg-[#141414] p-3 text-[12px] leading-[1.5] text-[#A3A3A3]">
              <strong className="text-white">Integration Note:</strong> Membership payments, CRM
              lead storage, and automated confirmation emails/SMS require connecting a backend API
              or third-party gateway (e.g., Razorpay/Stripe &amp; Formspree/EmailJS).
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[12px] text-[#A3A3A3]">
          <p>
            &copy; {new Date().getFullYear()} {BRAND_CONFIG.name}. All sample pricing, schedules,
            and profiles are customizable placeholders.
          </p>
          <p className="text-[#8CFA7B] font-medium-ui">
            Strength • Conditioning • Community
          </p>
        </div>
      </div>
    </footer>
  );
}
