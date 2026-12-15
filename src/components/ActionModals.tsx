import { useState, useEffect, FormEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, AlertCircle, MessageCircle, CalendarCheck, CreditCard } from 'lucide-react';
import { BRAND_CONFIG, MEMBERSHIP_PLANS, PROGRAMS } from '../data/clubData';

export type ModalMode = 'membership' | 'trial' | null;

interface ActionModalsProps {
  mode: ModalMode;
  initialPlanId?: string;
  initialProgramOrTrainer?: string;
  onClose: () => void;
  onSwitchMode: (mode: Exclude<ModalMode, null>) => void;
}

export default function ActionModals({
  mode,
  initialPlanId,
  initialProgramOrTrainer,
  onClose,
  onSwitchMode,
}: ActionModalsProps) {
  const [selectedPlanId, setSelectedPlanId] = useState(initialPlanId || 'premium');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [preferredSlot, setPreferredSlot] = useState('Morning (07:00 AM – 09:00 AM)');
  const [interest, setInterest] = useState(initialProgramOrTrainer || PROGRAMS[0].title);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (initialPlanId) setSelectedPlanId(initialPlanId);
  }, [initialPlanId]);

  useEffect(() => {
    if (initialProgramOrTrainer) setInterest(initialProgramOrTrainer);
  }, [initialProgramOrTrainer]);

  useEffect(() => {
    setError('');
    setSubmitted(false);
  }, [mode]);

  if (!mode) return null;

  const selectedPlan =
    MEMBERSHIP_PLANS.find((p) => p.id === selectedPlanId) ?? MEMBERSHIP_PLANS[2];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (fullName.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 7 || digits.length > 15) {
      setError('Please enter a valid phone number (7–15 digits).');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (mode === 'trial' && !preferredDate) {
      setError('Please select a preferred trial date.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const whatsappSummary =
    mode === 'membership'
      ? `Hi ${BRAND_CONFIG.name}, my name is ${fullName || 'a prospective member'}. I selected the ${selectedPlan.tier} (${selectedPlan.duration} - ${selectedPlan.samplePrice} sample) membership plan and would like to complete my joining enquiry.`
      : `Hi ${BRAND_CONFIG.name}, my name is ${fullName || 'a prospective member'}. I would like to book a Free Trial on ${preferredDate || 'an upcoming date'} (${preferredSlot}) focused on ${interest}.`;

  const whatsappHref = `https://wa.me/${BRAND_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    whatsappSummary
  )}`;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 12 }}
          onClick={(e) => e.stopPropagation()}
          className="relative max-h-[92vh] w-full max-w-[620px] overflow-y-auto rounded-[12px] border border-white/15 bg-[#141414] p-6 sm:p-8 text-white shadow-2xl"
        >
          <button
            type="button"
            aria-label="Close dialog"
            onClick={onClose}
            className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full bg-black text-white hover:bg-[#40C42C] hover:text-black transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>

          {/* Mode Tabs */}
          <div className="flex gap-2 mb-6 pr-10">
            <button
              type="button"
              onClick={() => onSwitchMode('membership')}
              className={`inline-flex items-center gap-2 rounded-[8px] px-4 py-2 font-semibold-ui text-[13px] transition-colors cursor-pointer ${
                mode === 'membership'
                  ? 'bg-[#40C42C] text-black'
                  : 'bg-black text-[#A3A3A3] border border-white/15 hover:text-white'
              }`}
            >
              <CreditCard className="h-4 w-4" />
              Membership Enquiry
            </button>
            <button
              type="button"
              onClick={() => onSwitchMode('trial')}
              className={`inline-flex items-center gap-2 rounded-[8px] px-4 py-2 font-semibold-ui text-[13px] transition-colors cursor-pointer ${
                mode === 'trial'
                  ? 'bg-[#40C42C] text-black'
                  : 'bg-black text-[#A3A3A3] border border-white/15 hover:text-white'
              }`}
            >
              <CalendarCheck className="h-4 w-4" />
              Book Free Trial
            </button>
          </div>

          {submitted ? (
            <div className="rounded-[12px] border border-[#40C42C] bg-black p-6 space-y-4">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="h-6 w-6 text-[#8CFA7B] shrink-0" />
                <h3 className="font-display text-[22px] text-white">
                  {mode === 'membership'
                    ? `${selectedPlan.tier} Enquiry Captured`
                    : 'Free Trial Request Captured'}
                </h3>
              </div>
              <p className="text-[14px] leading-[1.6] text-[#F2F2F2]">
                {mode === 'membership'
                  ? `Thank you, ${fullName}! Your selection (${selectedPlan.tier} — ${selectedPlan.duration}, sample ${selectedPlan.samplePrice}) is validated locally. Live payment checkout & database storage require connecting a payment gateway and backend API.`
                  : `Thank you, ${fullName}! Your trial request for ${preferredDate} (${preferredSlot}) with focus on ${interest} is validated locally. Automated SMS/calendar confirmation requires backend integration.`}
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-ff-green"
                >
                  <MessageCircle className="h-4 w-4" />
                  Continue on WhatsApp
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-[10px] border border-white/25 px-5 py-3 font-medium-ui text-[14px] text-white hover:border-white cursor-pointer"
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div>
                <h3 className="font-display text-[26px] text-white">
                  {mode === 'membership'
                    ? `Join ${BRAND_CONFIG.shortName} Membership`
                    : 'Book Your Free Trial Pass'}
                </h3>
                <p className="mt-1 text-[13px] text-[#A3A3A3]">
                  {mode === 'membership'
                    ? 'Select a sample membership plan and submit your online enquiry.'
                    : 'Experience our facilities and coaching firsthand with a complimentary trial session.'}
                </p>
              </div>

              {mode === 'membership' ? (
                <div>
                  <label className="block text-[13px] font-medium-ui text-[#F2F2F2] mb-2">
                    Selected Sample Plan
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {MEMBERSHIP_PLANS.map((plan) => (
                      <button
                        key={plan.id}
                        type="button"
                        onClick={() => setSelectedPlanId(plan.id)}
                        className={`rounded-[8px] border p-2.5 text-left transition-colors cursor-pointer ${
                          selectedPlanId === plan.id
                            ? 'border-[#40C42C] bg-[#40C42C]/15 text-white'
                            : 'border-white/15 bg-black text-[#A3A3A3] hover:border-white/40'
                        }`}
                      >
                        <div className="font-display text-[12px] text-[#8CFA7B]">
                          {plan.tier}
                        </div>
                        <div className="font-display text-[16px] text-white mt-0.5">
                          {plan.samplePrice}
                        </div>
                        <div className="text-[11px]">{plan.duration}</div>
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="trial-date"
                      className="block text-[13px] font-medium-ui text-[#F2F2F2] mb-1.5"
                    >
                      Preferred Date *
                    </label>
                    <input
                      id="trial-date"
                      type="date"
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      className="w-full rounded-[10px] border border-white/20 bg-black px-4 py-2.5 text-[14px] text-white focus:border-[#40C42C] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="trial-slot"
                      className="block text-[13px] font-medium-ui text-[#F2F2F2] mb-1.5"
                    >
                      Preferred Time Slot
                    </label>
                    <select
                      id="trial-slot"
                      value={preferredSlot}
                      onChange={(e) => setPreferredSlot(e.target.value)}
                      className="w-full rounded-[10px] border border-white/20 bg-black px-4 py-2.5 text-[14px] text-white focus:border-[#40C42C] focus:outline-none"
                    >
                      <option>Morning (07:00 AM – 09:00 AM)</option>
                      <option>Midday (11:00 AM – 02:00 PM)</option>
                      <option>Evening (05:30 PM – 08:30 PM)</option>
                    </select>
                  </div>
                </div>
              )}

              {mode === 'trial' && (
                <div>
                  <label
                    htmlFor="trial-interest"
                    className="block text-[13px] font-medium-ui text-[#F2F2F2] mb-1.5"
                  >
                    Focus Area / Coach
                  </label>
                  <input
                    id="trial-interest"
                    type="text"
                    value={interest}
                    onChange={(e) => setInterest(e.target.value)}
                    className="w-full rounded-[10px] border border-white/20 bg-black px-4 py-2.5 text-[14px] text-white focus:border-[#40C42C] focus:outline-none"
                  />
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="modal-name"
                    className="block text-[13px] font-medium-ui text-[#F2F2F2] mb-1.5"
                  >
                    Full Name *
                  </label>
                  <input
                    id="modal-name"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Your name"
                    className="w-full rounded-[10px] border border-white/20 bg-black px-4 py-2.5 text-[14px] text-white focus:border-[#40C42C] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="modal-phone"
                    className="block text-[13px] font-medium-ui text-[#F2F2F2] mb-1.5"
                  >
                    Phone Number *
                  </label>
                  <input
                    id="modal-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full rounded-[10px] border border-white/20 bg-black px-4 py-2.5 text-[14px] text-white focus:border-[#40C42C] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="modal-email"
                  className="block text-[13px] font-medium-ui text-[#F2F2F2] mb-1.5"
                >
                  Email Address *
                </label>
                <input
                  id="modal-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-[10px] border border-white/20 bg-black px-4 py-2.5 text-[14px] text-white focus:border-[#40C42C] focus:outline-none"
                />
              </div>

              {error && (
                <p className="flex items-center gap-1.5 text-[13px] text-[#FC5185]">
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  {error}
                </p>
              )}

              <button type="submit" className="btn-ff-green w-full">
                {mode === 'membership'
                  ? `Submit ${selectedPlan.tier} Enquiry`
                  : 'Confirm Free Trial Request'}
              </button>
            </form>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
