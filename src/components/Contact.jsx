import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Copy,
  Check,
  MessageSquare,
  CheckCircle2,
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import { soundFx } from '../utils/audioSynth';

export default function Contact() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const emailAddress = 'yashrajkumarsahu@gmail.com';
  const phoneNumber = '+91-8349229906';

  const handleCopyEmail = (e) => {
    e.stopPropagation();
    soundFx.playClick();

    navigator.clipboard.writeText(emailAddress);
    setCopiedEmail(true);

    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleCopyPhone = (e) => {
    e.stopPropagation();
    soundFx.playClick();

    navigator.clipboard.writeText(phoneNumber);
    setCopiedPhone(true);

    setTimeout(() => setCopiedPhone(false), 2000);
  };

  const handleEmailClick = () => {
    soundFx.playClick();
    window.location.href = `mailto:${emailAddress}`;
  };

  const handlePhoneClick = () => {
    soundFx.playClick();
    window.location.href = `tel:${phoneNumber}`;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formState.name || !formState.email || !formState.message) {
      return;
    }

    soundFx.playClick();
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      soundFx.playCelebration();

      confetti({
        particleCount: 100,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#57E8C9', '#E58E4E', '#9D7BFF', '#F5C042'],
      });
    }, 600);
  };

  return (
    <section
      id="contact"
      className="py-24 px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto scroll-mt-20"
      data-section="Contact"
    >
      {/* Section Header */}
      <div className="space-y-3 mb-16 text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center justify-center gap-2 text-xs font-mono text-[#57E8C9] tracking-wider uppercase">
          <span className="w-6 h-[1px] bg-[#57E8C9]" />
          <span>// 07. Connect &amp; Collaborate</span>
          <span className="w-6 h-[1px] bg-[#57E8C9]" />
        </div>

        <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-[#EDF4F8]">
          Let's Build Something High-Impact.
        </h2>

        <p className="text-base sm:text-lg text-[#8E9EA9]">
          Whether you're looking for an enthusiastic engineering intern,
          discussing IoT automation, or exploring a new project, my inbox is
          always open.
        </p>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

        {/* Left Column */}
        <div className="lg:col-span-5 space-y-5">

          {/* Email Card */}
          <div
            onClick={handleEmailClick}
            onMouseEnter={() => soundFx.playHover()}
            className="bg-[#0B1017]/90 backdrop-blur-xl border border-[#1A283A] hover:border-[#57E8C9]/50 p-6 rounded-2xl transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_15px_35px_rgba(0,0,0,0.5)] cursor-pointer group flex items-center justify-between"
            data-cursor="EMAIL"
          >
            <div className="flex items-center gap-4 min-w-0">
              <div className="w-12 h-12 rounded-xl bg-[#57E8C9]/10 border border-[#57E8C9]/30 flex items-center justify-center text-[#57E8C9] group-hover:scale-110 transition-transform flex-shrink-0">
                <Mail className="w-6 h-6" />
              </div>

              <div className="min-w-0">
                <span className="text-[11px] font-mono text-[#6B7D90] uppercase tracking-wider block">
                  Email Address
                </span>

                <span className="font-mono text-sm sm:text-base font-bold text-[#EDF4F8] group-hover:text-[#57E8C9] transition-colors break-all">
                  {emailAddress}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="p-2 rounded-lg bg-[#141E2B] text-[#8E9EA9] group-hover:text-[#57E8C9] transition-colors flex-shrink-0 ml-3 cursor-pointer"
              title="Copy email"
              data-cursor="COPY"
            >
              {copiedEmail ? (
                <Check className="w-4 h-4 text-[#57E8C9]" />
              ) : (
                <Copy className="w-4 h-4" />
              )}
            </button>
          </div>

          {/* Phone / WhatsApp Card */}
          <div
            onClick={handlePhoneClick}
            onMouseEnter={() => soundFx.playHover()}
            className="bg-[#0B1017]/90 backdrop-blur-xl border border-[#1A283A] hover:border-[#E58E4E]/50 p-6 rounded-2xl transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_15px_35px_rgba(0,0,0,0.5)] cursor-pointer group flex items-center justify-between"
            data-cursor="PHONE"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#E58E4E]/10 border border-[#E58E4E]/30 flex items-center justify-center text-[#E58E4E] group-hover:scale-110 transition-transform">
                <Phone className="w-6 h-6" />
              </div>

              <div>
                <span className="text-[11px] font-mono text-[#6B7D90] uppercase tracking-wider block">
                  Direct Line / WhatsApp
                </span>

                <span className="font-mono text-sm sm:text-base font-bold text-[#EDF4F8] group-hover:text-[#E58E4E] transition-colors">
                  {phoneNumber}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCopyPhone}
              className="p-2 rounded-lg bg-[#141E2B] text-[#8E9EA9] group-hover:text-[#E58E4E] transition-colors cursor-pointer"
              title="Copy phone number"
              data-cursor="COPY"
            >
              {copiedPhone ? (
                <Check className="w-4 h-4 text-[#E58E4E]" />
              ) : (
                <Copy className="w-4 h-4" />
              )}
            </button>
          </div>

          {/* Location & Social Matrix */}
          <div className="bg-[#0B1017]/90 border border-[#1A283A] p-6 rounded-2xl space-y-4">

            <div className="flex items-center gap-3 text-xs font-mono text-[#8E9EA9]">
              <MapPin className="w-4 h-4 text-[#57E8C9]" />
              <span>
                Based in India · Open to Remote &amp; On-Site Roles
              </span>
            </div>

            <div className="pt-2 border-t border-[#172332] flex items-center justify-between">
              <span className="text-xs font-mono text-[#6B7D90]">
                Social Matrix:
              </span>

              <div className="flex items-center gap-2">

                {/* GitHub */}
                <a
                  href="https://github.com/Yashraj-sahu"
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseEnter={() => soundFx.playHover()}
                  className="p-2.5 rounded-lg bg-[#141E2B] border border-[#1E2D3E] text-[#8E9EA9] hover:text-[#57E8C9] hover:border-[#57E8C9]/40 transition-all"
                  title="GitHub Profile"
                  data-cursor="GITHUB"
                >
                  <GithubIcon className="w-4 h-4" />
                </a>

                {/* LinkedIn */}
                <a
                  href="https://www.linkedin.com/in/yashraj-kumar-sahu/"
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseEnter={() => soundFx.playHover()}
                  className="p-2.5 rounded-lg bg-[#141E2B] border border-[#1E2D3E] text-[#8E9EA9] hover:text-[#57E8C9] hover:border-[#57E8C9]/40 transition-all"
                  title="LinkedIn Profile"
                  data-cursor="LINKEDIN"
                >
                  <LinkedinIcon className="w-4 h-4" />
                </a>

                {/* Email */}
                <a
                  href={`mailto:${emailAddress}`}
                  onMouseEnter={() => soundFx.playHover()}
                  className="p-2.5 rounded-lg bg-[#141E2B] border border-[#1E2D3E] text-[#8E9EA9] hover:text-[#E58E4E] hover:border-[#E58E4E]/40 transition-all"
                  title="Direct Email"
                  data-cursor="EMAIL"
                >
                  <Mail className="w-4 h-4" />
                </a>

              </div>
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="lg:col-span-7">
          <div className="bg-[#0B1017]/90 backdrop-blur-xl border border-[#1E2E42] p-6 sm:p-8 rounded-2xl shadow-2xl relative overflow-hidden">

            {submitted ? (
              <div className="py-12 text-center space-y-4 animate-fadeIn">

                <div className="w-16 h-16 rounded-full bg-[#57E8C9]/15 border border-[#57E8C9]/40 flex items-center justify-center mx-auto text-[#57E8C9] shadow-[0_0_25px_rgba(87,232,201,0.3)]">
                  <CheckCircle2 className="w-8 h-8" />
                </div>

                <h3 className="font-heading text-2xl font-bold text-[#EDF4F8]">
                  Transmission Dispatched!
                </h3>

                <p className="text-sm font-mono text-[#8E9EA9] max-w-md mx-auto leading-relaxed">
                  Thank you for reaching out,{' '}
                  <strong className="text-[#57E8C9]">
                    {formState.name}
                  </strong>
                  . I've received your note and will get back to you shortly.
                </p>

                <button
                  onClick={() => {
                    soundFx.playClick();
                    setSubmitted(false);
                    setFormState({
                      name: '',
                      email: '',
                      subject: '',
                      message: '',
                    });
                  }}
                  className="px-5 py-2 rounded-lg bg-[#141E2B] border border-[#1E2D3E] text-xs font-mono text-[#57E8C9] hover:bg-[#1E2D3E] transition-all cursor-pointer"
                >
                  Send Another Note
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="space-y-4 font-mono text-xs"
              >

                <div className="flex items-center gap-2 pb-3 border-b border-[#1A283A] text-xs text-[#EDF4F8] font-bold">
                  <MessageSquare className="w-4 h-4 text-[#57E8C9]" />
                  <span>Direct Communication Terminal</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                  <div className="space-y-1.5">
                    <label className="text-[#8E9EA9]">
                      Your Name *
                    </label>

                    <input
                      type="text"
                      required
                      value={formState.name}
                      onChange={(e) =>
                        setFormState({
                          ...formState,
                          name: e.target.value,
                        })
                      }
                      placeholder="e.g. Alex Morgan"
                      className="w-full px-3.5 py-2.5 bg-[#0E1520] border border-[#1E2D3E] rounded-lg text-[#EDF4F8] placeholder-[#415162] outline-none focus:border-[#57E8C9]/50 transition-colors"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[#8E9EA9]">
                      Your Email *
                    </label>

                    <input
                      type="email"
                      required
                      value={formState.email}
                      onChange={(e) =>
                        setFormState({
                          ...formState,
                          email: e.target.value,
                        })
                      }
                      placeholder="alex@company.com"
                      className="w-full px-3.5 py-2.5 bg-[#0E1520] border border-[#1E2D3E] rounded-lg text-[#EDF4F8] placeholder-[#415162] outline-none focus:border-[#57E8C9]/50 transition-colors"
                    />
                  </div>

                </div>

                <div className="space-y-1.5">
                  <label className="text-[#8E9EA9]">
                    Subject
                  </label>

                  <input
                    type="text"
                    value={formState.subject}
                    onChange={(e) =>
                      setFormState({
                        ...formState,
                        subject: e.target.value,
                      })
                    }
                    placeholder="Internship opportunity / IoT Collaboration / Quick Question"
                    className="w-full px-3.5 py-2.5 bg-[#0E1520] border border-[#1E2D3E] rounded-lg text-[#EDF4F8] placeholder-[#415162] outline-none focus:border-[#57E8C9]/50 transition-colors"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[#8E9EA9]">
                    Message *
                  </label>

                  <textarea
                    rows={4}
                    required
                    value={formState.message}
                    onChange={(e) =>
                      setFormState({
                        ...formState,
                        message: e.target.value,
                      })
                    }
                    placeholder="Hello Yashraj, I came across your portfolio and would like to discuss..."
                    className="w-full px-3.5 py-2.5 bg-[#0E1520] border border-[#1E2D3E] rounded-lg text-[#EDF4F8] placeholder-[#415162] outline-none focus:border-[#57E8C9]/50 transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  onMouseEnter={() => soundFx.playHover()}
                  className="w-full py-3 px-6 rounded-lg bg-gradient-to-r from-[#57E8C9] to-[#E58E4E] text-[#070A0E] font-bold text-sm flex items-center justify-center gap-2 hover:brightness-110 transition-all shadow-[0_0_20px_rgba(87,232,201,0.3)] cursor-pointer"
                  data-cursor="SEND"
                >
                  <Send className="w-4 h-4" />

                  <span>
                    {isSubmitting
                      ? 'Transmitting Data...'
                      : 'Dispatch Message →'}
                  </span>
                </button>

              </form>
            )}

          </div>
        </div>
      </div>
    </section>
  );
}