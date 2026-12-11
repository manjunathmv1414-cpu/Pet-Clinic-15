import React, { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { ContactLocationSection } from '../components/sections/ContactLocationSection';

export const ContactPage: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('General Inquiry');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !message.trim()) {
      setError('Please complete your name, a valid email address, and your message.');
      return;
    }
    setError('');
    setSent(true);
  };

  return (
    <div>
      <section className="bg-[#174B40] text-[#F7F5EE] py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <p className="text-xs font-medium tracking-widest uppercase text-[#F1DFA7]">
            Contact & Arrival
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight max-w-3xl">
            We Are Here When Your{' '}
            <span className="font-serif italic font-medium text-[#F1DFA7]">
              Companion Needs Us.
            </span>
          </h1>
          <p className="text-base text-[#E5EFE7]/85 max-w-2xl leading-relaxed">
            Reach our care coordination desk by phone, WhatsApp, email, or visit us at 418 Waverly Place in Portland’s Botanical Quarter.
          </p>
        </div>
      </section>

      <ContactLocationSection />

      {/* Direct Message Form */}
      <section className="py-16 lg:py-20 bg-[#E5EFE7]/55 border-t border-[#174B40]/10">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#F7F5EE] rounded-3xl border border-[#174B40]/12 p-7 sm:p-10 space-y-6">
            <div className="space-y-2">
              <h2 className="font-display text-2xl font-semibold text-[#174B40]">
                Send a Clinical or Records Inquiry
              </h2>
              <p className="text-sm text-[#252C2A]/80">
                For urgent medical concerns, please call our triage line rather than submitting an online message.
              </p>
            </div>

            {sent ? (
              <div className="py-6 space-y-4" role="status">
                <div className="w-11 h-11 rounded-xl bg-[#E5EFE7] text-[#174B40] flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                </div>
                <h3 className="font-display text-xl font-semibold text-[#174B40]">
                  Inquiry Received
                </h3>
                <p className="text-sm text-[#252C2A]/85">
                  Thank you, {name}. Our care desk will respond to {email} during hospital hours.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSent(false);
                    setMessage('');
                  }}
                  className="px-5 py-2.5 text-xs font-semibold bg-[#174B40] text-[#F7F5EE] rounded-lg"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="ct-name" className="block text-xs font-semibold text-[#174B40] mb-1.5">
                      Your Name
                    </label>
                    <input
                      id="ct-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Full name"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#174B40]/20 rounded-lg focus:outline-none focus:border-[#174B40]"
                    />
                  </div>
                  <div>
                    <label htmlFor="ct-email" className="block text-xs font-semibold text-[#174B40] mb-1.5">
                      Email Address
                    </label>
                    <input
                      id="ct-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#174B40]/20 rounded-lg focus:outline-none focus:border-[#174B40]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="ct-subject" className="block text-xs font-semibold text-[#174B40] mb-1.5">
                    Topic
                  </label>
                  <select
                    id="ct-subject"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#174B40]/20 rounded-lg focus:outline-none focus:border-[#174B40]"
                  >
                    <option value="General Inquiry">General Inquiry</option>
                    <option value="Transfer Medical Records">Transfer Medical Records</option>
                    <option value="Surgical / Dental Estimate Question">Surgical / Dental Estimate Question</option>
                    <option value="Prescription Refill">Prescription Refill</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="ct-msg" className="block text-xs font-semibold text-[#174B40] mb-1.5">
                    Message
                  </label>
                  <textarea
                    id="ct-msg"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="How can our veterinary team assist you?"
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#174B40]/20 rounded-lg focus:outline-none focus:border-[#174B40]"
                  />
                </div>

                {error && <p className="text-xs text-[#9A3412]">{error}</p>}

                <button
                  type="submit"
                  className="px-6 py-3 text-sm font-semibold text-[#174B40] bg-[#E58B73] hover:bg-[#eda08b] rounded-lg transition-colors"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
