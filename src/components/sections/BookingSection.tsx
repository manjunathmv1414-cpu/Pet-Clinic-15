import React, { useEffect, useState } from 'react';
import { Phone, MessageCircle, CheckCircle2, Calendar, Clock } from 'lucide-react';
import { CLINIC_INFO, VETERINARIANS, VETERINARY_SERVICES } from '../../data/clinicData';

interface BookingSectionProps {
  defaultService?: string;
  defaultDoctor?: string;
  compactHeader?: boolean;
}

interface BookingFormState {
  parentName: string;
  mobile: string;
  email: string;
  petName: string;
  petType: 'Dog' | 'Cat' | 'Other Companion';
  date: string;
  time: string;
  service: string;
  doctor: string;
  notes: string;
}

const TIME_SLOTS = [
  '08:30 AM',
  '10:00 AM',
  '11:30 AM',
  '02:00 PM',
  '03:30 PM',
  '05:00 PM',
];

export const BookingSection: React.FC<BookingSectionProps> = ({
  defaultService = '',
  defaultDoctor = '',
  compactHeader = false,
}) => {
  const tomorrow = new Date(Date.now() + 86400000).toISOString().split('T')[0];

  const [form, setForm] = useState<BookingFormState>({
    parentName: '',
    mobile: '',
    email: '',
    petName: '',
    petType: 'Dog',
    date: tomorrow,
    time: '10:00 AM',
    service: defaultService || VETERINARY_SERVICES[0].title,
    doctor: defaultDoctor || 'First Available Veterinarian',
    notes: '',
  });

  useEffect(() => {
    if (defaultService) {
      setForm((prev) => ({ ...prev, service: defaultService }));
    }
  }, [defaultService]);

  useEffect(() => {
    if (defaultDoctor) {
      setForm((prev) => ({ ...prev, doctor: defaultDoctor }));
    }
  }, [defaultDoctor]);

  const [errors, setErrors] = useState<Partial<Record<keyof BookingFormState, string>>>({});
  const [confirmationRef, setConfirmationRef] = useState<string | null>(null);

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof BookingFormState, string>> = {};
    if (!form.parentName.trim()) nextErrors.parentName = 'Please enter your full name.';
    if (!form.mobile.trim() || form.mobile.replace(/\D/g, '').length < 7) {
      nextErrors.mobile = 'Please provide a valid mobile number.';
    }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.petName.trim()) nextErrors.petName = 'Please enter your companion’s name.';
    if (!form.date) nextErrors.date = 'Please choose a preferred date.';

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const refCode = `VP-${Math.floor(100000 + Math.random() * 900000)}`;
    setConfirmationRef(refCode);
  };

  const whatsappPrefilledHref = `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(
    `Hello Verdant Paws, I would like to book ${form.service} for ${form.petName || 'my pet'} (${form.petType}) on ${form.date} at ${form.time}. Pet parent: ${form.parentName || 'Guest'}.`
  )}`;

  return (
    <section
      id="book"
      className="py-20 lg:py-24 bg-[#E5EFE7]/65 border-y border-[#174B40]/10"
      aria-labelledby="booking-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Editorial Guidance & Instant Channels */}
          <div className="lg:col-span-5 space-y-6">
            <p className="text-xs font-medium tracking-widest uppercase text-[#174B40]/75">
              Appointment Desk · Direct Care Coordination
            </p>
            {compactHeader ? (
              <h2
                id="booking-heading"
                className="font-display text-3xl lg:text-4xl font-semibold tracking-tight text-[#174B40]"
              >
                Let&apos;s Give Them a{' '}
                <span className="font-serif italic font-medium">Healthier Tomorrow.</span>
              </h2>
            ) : (
              <h2
                id="booking-heading"
                className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold tracking-tight text-[#174B40] leading-[1.15]"
              >
                Let&apos;s Give Them a{' '}
                <span className="font-serif italic font-medium">Healthier Tomorrow.</span>
              </h2>
            )}

            <p className="text-[#252C2A]/85 text-base leading-relaxed max-w-md">
              Reserve an unhurried forty-minute consultation in our canine or feline wing. Our care coordinators confirm every booking promptly and coordinate prior medical records on your behalf.
            </p>

            {/* Operational Highlights */}
            <div className="pt-4 border-t border-[#174B40]/12 space-y-4">
              <div className="flex items-start gap-3">
                <Calendar className="w-5 h-5 text-[#174B40] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-[#174B40]">
                    Species-Separated Suites
                  </p>
                  <p className="text-xs text-[#252C2A]/75 mt-0.5">
                    Quiet feline arrival pathway kept completely separate from canine consultations.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-[#174B40] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-[#174B40]">
                    Same-Day Urgent Slots Held Daily
                  </p>
                  <p className="text-xs text-[#252C2A]/75 mt-0.5">
                    If your companion needs prompt medical attention today, call our desk directly.
                  </p>
                </div>
              </div>
            </div>

            {/* Direct Phone & WhatsApp Integration */}
            <div className="pt-4 flex flex-col sm:flex-row lg:flex-col gap-3">
              <a
                href={CLINIC_INFO.phoneHref}
                className="inline-flex items-center justify-between px-5 py-3.5 rounded-xl bg-[#174B40] text-[#F7F5EE] hover:bg-[#1f5e50] transition-colors"
              >
                <span className="inline-flex items-center gap-2.5 text-sm font-semibold">
                  <Phone className="w-4 h-4 text-[#F1DFA7]" aria-hidden="true" />
                  Call Reception Desk
                </span>
                <span className="text-sm tabular-nums text-[#F1DFA7]">
                  {CLINIC_INFO.phoneDisplay}
                </span>
              </a>

              <a
                href={whatsappPrefilledHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-between px-5 py-3.5 rounded-xl bg-[#F7F5EE] border border-[#174B40]/20 text-[#174B40] hover:bg-[#B8CDB8]/30 transition-colors"
              >
                <span className="inline-flex items-center gap-2.5 text-sm font-semibold">
                  <MessageCircle className="w-4 h-4 text-[#174B40]" aria-hidden="true" />
                  Book via WhatsApp
                </span>
                <span className="text-xs font-medium text-[#174B40]/75">Instant Reply</span>
              </a>
            </div>
          </div>

          {/* Right Column: Interactive Booking Form */}
          <div className="lg:col-span-7 bg-[#F7F5EE] rounded-2xl border border-[#174B40]/12 p-6 sm:p-8 lg:p-10">
            {confirmationRef ? (
              <div className="py-6 space-y-6" role="status" aria-live="polite">
                <div className="w-12 h-12 rounded-xl bg-[#E5EFE7] text-[#174B40] flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                </div>
                <div className="space-y-2">
                  <p className="text-xs font-medium tracking-widest uppercase text-[#174B40]/75">
                    Request Received · Reference {confirmationRef}
                  </p>
                  <h3 className="font-display text-2xl font-semibold text-[#174B40]">
                    Thank you, {form.parentName}. We look forward to welcoming {form.petName}.
                  </h3>
                  <p className="text-sm text-[#252C2A]/80 leading-relaxed">
                    Our care coordination team will confirm your suite assignment by SMS and email at{' '}
                    <span className="font-medium text-[#174B40]">{form.email}</span> shortly.
                  </p>
                </div>

                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-5 border-y border-[#174B40]/12 text-sm">
                  <div>
                    <dt className="text-xs text-[#252C2A]/65">Companion</dt>
                    <dd className="font-semibold text-[#174B40] mt-0.5">
                      {form.petName} ({form.petType})
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#252C2A]/65">Requested Service</dt>
                    <dd className="font-semibold text-[#174B40] mt-0.5">{form.service}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#252C2A]/65">Preferred Date & Time</dt>
                    <dd className="font-semibold text-[#174B40] tabular-nums mt-0.5">
                      {form.date} · {form.time}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#252C2A]/65">Veterinarian</dt>
                    <dd className="font-semibold text-[#174B40] mt-0.5">{form.doctor}</dd>
                  </div>
                </dl>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={whatsappPrefilledHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#174B40] bg-[#E58B73] hover:bg-[#eda08b] rounded-lg transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    Send Details on WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setConfirmationRef(null);
                      setForm((prev) => ({ ...prev, petName: '', notes: '' }));
                    }}
                    className="px-5 py-2.5 text-sm font-medium text-[#174B40] border border-[#174B40]/20 hover:bg-[#E5EFE7] rounded-lg transition-colors"
                  >
                    Book Another Visit
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="bk-parent-name"
                      className="block text-xs font-semibold text-[#174B40] mb-1.5"
                    >
                      Pet Parent Name
                    </label>
                    <input
                      id="bk-parent-name"
                      type="text"
                      value={form.parentName}
                      onChange={(e) => setForm({ ...form, parentName: e.target.value })}
                      placeholder="Claire Holloway"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#174B40]/20 rounded-lg text-[#252C2A] placeholder:text-[#252C2A]/40 focus:outline-none focus:border-[#174B40]"
                    />
                    {errors.parentName && (
                      <p className="text-xs text-[#9A3412] mt-1">{errors.parentName}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="bk-mobile"
                      className="block text-xs font-semibold text-[#174B40] mb-1.5"
                    >
                      Mobile Number
                    </label>
                    <input
                      id="bk-mobile"
                      type="tel"
                      value={form.mobile}
                      onChange={(e) => setForm({ ...form, mobile: e.target.value })}
                      placeholder="(503) 555-0148"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#174B40]/20 rounded-lg text-[#252C2A] placeholder:text-[#252C2A]/40 focus:outline-none focus:border-[#174B40]"
                    />
                    {errors.mobile && (
                      <p className="text-xs text-[#9A3412] mt-1">{errors.mobile}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="bk-email"
                      className="block text-xs font-semibold text-[#174B40] mb-1.5"
                    >
                      Email
                    </label>
                    <input
                      id="bk-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="claire@example.com"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#174B40]/20 rounded-lg text-[#252C2A] placeholder:text-[#252C2A]/40 focus:outline-none focus:border-[#174B40]"
                    />
                    {errors.email && (
                      <p className="text-xs text-[#9A3412] mt-1">{errors.email}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="bk-pet-name"
                      className="block text-xs font-semibold text-[#174B40] mb-1.5"
                    >
                      Pet Name
                    </label>
                    <input
                      id="bk-pet-name"
                      type="text"
                      value={form.petName}
                      onChange={(e) => setForm({ ...form, petName: e.target.value })}
                      placeholder="Barnaby"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#174B40]/20 rounded-lg text-[#252C2A] placeholder:text-[#252C2A]/40 focus:outline-none focus:border-[#174B40]"
                    />
                    {errors.petName && (
                      <p className="text-xs text-[#9A3412] mt-1">{errors.petName}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                  <div>
                    <span className="block text-xs font-semibold text-[#174B40] mb-1.5">
                      Pet Type
                    </span>
                    <div className="grid grid-cols-3 gap-1 p-1 bg-[#E5EFE7] rounded-lg">
                      {(['Dog', 'Cat', 'Other Companion'] as const).map((type) => {
                        const shortLabel = type === 'Other Companion' ? 'Other' : type;
                        const active = form.petType === type;
                        return (
                          <button
                            key={type}
                            type="button"
                            onClick={() => setForm({ ...form, petType: type })}
                            className={`py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                              active
                                ? 'bg-[#174B40] text-[#F7F5EE]'
                                : 'text-[#174B40] hover:bg-[#B8CDB8]/40'
                            }`}
                          >
                            {shortLabel}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="bk-date"
                      className="block text-xs font-semibold text-[#174B40] mb-1.5"
                    >
                      Appointment Date
                    </label>
                    <input
                      id="bk-date"
                      type="date"
                      min={tomorrow}
                      value={form.date}
                      onChange={(e) => setForm({ ...form, date: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#174B40]/20 rounded-lg text-[#252C2A] tabular-nums focus:outline-none focus:border-[#174B40]"
                    />
                    {errors.date && (
                      <p className="text-xs text-[#9A3412] mt-1">{errors.date}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="bk-time"
                      className="block text-xs font-semibold text-[#174B40] mb-1.5"
                    >
                      Preferred Time
                    </label>
                    <select
                      id="bk-time"
                      value={form.time}
                      onChange={(e) => setForm({ ...form, time: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#174B40]/20 rounded-lg text-[#252C2A] tabular-nums focus:outline-none focus:border-[#174B40]"
                    >
                      {TIME_SLOTS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="bk-service"
                      className="block text-xs font-semibold text-[#174B40] mb-1.5"
                    >
                      Service Required
                    </label>
                    <select
                      id="bk-service"
                      value={form.service}
                      onChange={(e) => setForm({ ...form, service: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#174B40]/20 rounded-lg text-[#252C2A] focus:outline-none focus:border-[#174B40]"
                    >
                      {VETERINARY_SERVICES.map((svc) => (
                        <option key={svc.slug} value={svc.title}>
                          {svc.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="bk-doctor"
                      className="block text-xs font-semibold text-[#174B40] mb-1.5"
                    >
                      Preferred Veterinarian (Optional)
                    </label>
                    <select
                      id="bk-doctor"
                      value={form.doctor}
                      onChange={(e) => setForm({ ...form, doctor: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#174B40]/20 rounded-lg text-[#252C2A] focus:outline-none focus:border-[#174B40]"
                    >
                      <option value="First Available Veterinarian">
                        First Available Veterinarian
                      </option>
                      {VETERINARIANS.map((doc) => (
                        <option key={doc.slug} value={doc.name}>
                          {doc.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="bk-notes"
                    className="block text-xs font-semibold text-[#174B40] mb-1.5"
                  >
                    Additional Information
                  </label>
                  <textarea
                    id="bk-notes"
                    rows={3}
                    value={form.notes}
                    onChange={(e) => setForm({ ...form, notes: e.target.value })}
                    placeholder="Share symptoms, temperament preferences (such as quiet feline entry), or prior clinic notes..."
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#174B40]/20 rounded-lg text-[#252C2A] placeholder:text-[#252C2A]/40 focus:outline-none focus:border-[#174B40]"
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center px-7 py-3.5 text-sm font-semibold text-[#174B40] bg-[#E58B73] hover:bg-[#eda08b] rounded-lg transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#174B40]"
                  >
                    Book Their Visit
                  </button>
                  <p className="text-xs text-[#252C2A]/65">
                    No deposit required for consultations. Urgent cases? Call{' '}
                    <a
                      href={CLINIC_INFO.emergencyPhoneHref}
                      className="font-semibold text-[#174B40] underline"
                    >
                      {CLINIC_INFO.emergencyPhoneDisplay}
                    </a>
                    .
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
