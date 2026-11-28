import React, { useState } from 'react';
import { MessageCircle, MapPin, Phone, Mail, Navigation, AlertCircle, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

interface ContactProps {
  initialRequirement?: string;
}

export const Contact: React.FC<ContactProps> = ({ initialRequirement = '' }) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [requirement, setRequirement] = useState(initialRequirement || 'Full Home Interior');
  const [customNote, setCustomNote] = useState('');
  const [lastSubmittedUrl, setLastSubmittedUrl] = useState<string>('');
  
  // Validation state
  const [errors, setErrors] = useState<{ name?: string; phone?: string; requirement?: string }>({});
  const [isRedirecting, setIsRedirecting] = useState(false);

  // Update requirement when prop changes
  React.useEffect(() => {
    if (initialRequirement) {
      setRequirement(initialRequirement);
    }
  }, [initialRequirement]);

  const validate = () => {
    const errs: { name?: string; phone?: string; requirement?: string } = {};

    if (!name.trim()) {
      errs.name = 'Please provide your full name.';
    } else if (name.trim().length < 2) {
      errs.name = 'Name must be at least 2 characters.';
    }

    const cleanPhone = phone.replace(/[\s\-\(\)\+]/g, '');
    if (!phone.trim()) {
      errs.phone = 'Please provide your contact phone number.';
    } else if (cleanPhone.length < 8 || !/^\d+$/.test(cleanPhone)) {
      errs.phone = 'Please enter a valid numeric contact number.';
    }

    if (!requirement.trim()) {
      errs.requirement = 'Please select your space requirement.';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) {
      return;
    }

    setIsRedirecting(true);

    // Build formatted message as specified in non-negotiable requirements
    let messageText = `Hello, I am interested in your interior design services.\n\n`;
    messageText += `Name: ${name.trim()}\n`;
    messageText += `Phone Number: ${phone.trim()}\n`;
    messageText += `Requirement: ${requirement.trim()}\n`;
    if (customNote.trim()) {
      messageText += `Details / Scope: ${customNote.trim()}\n`;
    }
    messageText += `\nI would like to discuss my project further with Rangmahal by Shantam.`;

    // Asynchronously record lead into CMS database
    fetch('/api/enquiries', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: name.trim(),
        phone: phone.trim(),
        requirement: requirement.trim(),
        notes: customNote.trim(),
        source: 'Public Web Contact Form'
      })
    }).catch(() => {
      // Ignore background capture error to ensure WhatsApp opens seamlessly
    });

    const encodedMessage = encodeURIComponent(messageText);
    const whatsappUrl = `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodedMessage}`;
    setLastSubmittedUrl(whatsappUrl);

    // Open WhatsApp in a new tab/window
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');

    // Reset redirecting indicator after a brief delay
    setTimeout(() => {
      setIsRedirecting(false);
    }, 4000);
  };

  const requirementOptions = [
    'Kitchen Interior',
    'Bedroom Interior',
    'Living Room',
    'Full Home Interior',
    'Commercial Interior',
    'Bespoke Architecture & Villa',
    'Other'
  ];

  return (
    <section id="contact" className="py-20 sm:py-24 lg:py-32 bg-offwhite border-b border-burgundy/10 scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Identification */}
        <div className="flex items-center gap-3 sm:gap-4 mb-10 sm:mb-16">
          <span className="text-[10px] sm:text-[11px] font-mono tracking-widest uppercase text-burgundy font-medium">
            06 / Studio Consultation
          </span>
          <div className="h-px bg-burgundy/20 flex-1" />
          <span className="text-[10px] sm:text-[11px] font-mono tracking-widest uppercase text-brandMuted hidden sm:block">
            Direct Director Dialogue
          </span>
        </div>

        {/* Section Header */}
        <div className="max-w-3xl mb-10 sm:mb-14">
          <span className="text-xs font-serif italic text-burgundy block mb-2">
            Initiate a Dialogue
          </span>
          <h2 className="font-display text-2xl sm:text-4xl lg:text-5xl text-brandDark tracking-tight leading-tight">
            Schedule a Design Consultation
          </h2>
          <p className="mt-2 sm:mt-3 text-xs sm:text-base text-brandDark/80 font-light leading-relaxed">
            Every architectural interior begins with an attentive conversation. Detail your project requirements below to connect directly with design director Shantam on WhatsApp.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-12 lg:gap-16 items-start">
          {/* Enquiry Form */}
          <div className="lg:col-span-7 bg-white p-6 sm:p-10 border border-burgundy/15 shadow-sm">
            <div className="flex items-center justify-between pb-4 mb-6 border-b border-burgundy/10">
              <h3 className="font-display text-lg sm:text-xl text-brandDark">
                Project Consultation Form
              </h3>
              <span className="text-[10px] sm:text-[11px] font-mono uppercase tracking-wider text-burgundy">
                Direct WhatsApp Flow
              </span>
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-5 sm:space-y-6">
              {/* Name Field */}
              <div>
                <label htmlFor="client-name" className="block text-xs font-semibold uppercase tracking-wider text-brandDark mb-2">
                  Full Name <span className="text-burgundy">*</span>
                </label>
                <input
                  id="client-name"
                  type="text"
                  autoComplete="name"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name) setErrors({ ...errors, name: undefined });
                  }}
                  placeholder="e.g. Radhika Singhania"
                  className={`w-full px-4 py-3 min-h-[44px] bg-offwhite border text-base sm:text-sm text-brandDark placeholder-brandMuted/50 focus:outline-none focus:ring-1 focus:ring-burgundy transition-all ${
                    errors.name ? 'border-red-500 bg-red-50/20' : 'border-burgundy/20 focus:border-burgundy'
                  }`}
                  aria-required="true"
                  aria-invalid={errors.name ? 'true' : 'false'}
                />
                {errors.name && (
                  <p className="text-xs text-red-600 mt-1.5 flex items-center gap-1 font-medium">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{errors.name}</span>
                  </p>
                )}
              </div>

              {/* Phone Field */}
              <div>
                <label htmlFor="client-phone" className="block text-xs font-semibold uppercase tracking-wider text-brandDark mb-2">
                  WhatsApp Contact Number <span className="text-burgundy">*</span>
                </label>
                <input
                  id="client-phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    if (errors.phone) setErrors({ ...errors, phone: undefined });
                  }}
                  placeholder="e.g. 98765 43210"
                  className={`w-full px-4 py-3 min-h-[44px] bg-offwhite border text-base sm:text-sm text-brandDark placeholder-brandMuted/50 focus:outline-none focus:ring-1 focus:ring-burgundy transition-all ${
                    errors.phone ? 'border-red-500 bg-red-50/20' : 'border-burgundy/20 focus:border-burgundy'
                  }`}
                  aria-required="true"
                  aria-invalid={errors.phone ? 'true' : 'false'}
                />
                {errors.phone && (
                  <p className="text-xs text-red-600 mt-1.5 flex items-center gap-1 font-medium">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{errors.phone}</span>
                  </p>
                )}
              </div>

              {/* Requirement Field */}
              <div>
                <label htmlFor="client-req" className="block text-xs font-semibold uppercase tracking-wider text-brandDark mb-2">
                  Design Typology / Requirement <span className="text-burgundy">*</span>
                </label>
                <select
                  id="client-req"
                  value={requirement}
                  onChange={(e) => {
                    setRequirement(e.target.value);
                    if (errors.requirement) setErrors({ ...errors, requirement: undefined });
                  }}
                  className={`w-full px-4 py-3 min-h-[44px] bg-offwhite border text-base sm:text-sm text-brandDark focus:outline-none focus:ring-1 focus:ring-burgundy transition-all ${
                    errors.requirement ? 'border-red-500 bg-red-50/20' : 'border-burgundy/20 focus:border-burgundy'
                  }`}
                  aria-required="true"
                >
                  {requirementOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
                {errors.requirement && (
                  <p className="text-xs text-red-600 mt-1.5 flex items-center gap-1 font-medium">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{errors.requirement}</span>
                  </p>
                )}
              </div>

              {/* Custom Note */}
              <div>
                <label htmlFor="client-notes" className="block text-xs font-semibold uppercase tracking-wider text-brandDark mb-2">
                  Project Scope & Location (Optional)
                </label>
                <textarea
                  id="client-notes"
                  rows={3}
                  value={customNote}
                  onChange={(e) => setCustomNote(e.target.value)}
                  placeholder="e.g. 4BHK apartment in Civil Lines Prayagraj, expecting possession in 3 months..."
                  className="w-full px-4 py-3 bg-offwhite border border-burgundy/20 text-base sm:text-sm text-brandDark placeholder-brandMuted/50 focus:outline-none focus:ring-1 focus:ring-burgundy focus:border-burgundy transition-all"
                />
              </div>

              {/* Submit CTA (Accessible touch target >= 48px) */}
              <button
                type="submit"
                disabled={isRedirecting}
                className="w-full py-4 min-h-[48px] bg-burgundy hover:bg-burgundy-dark text-beige font-semibold text-xs uppercase tracking-widest transition-all duration-300 flex items-center justify-center gap-2.5 shadow-md disabled:opacity-60 focus:outline-none focus-visible:ring-2 focus-visible:ring-burgundy"
              >
                <MessageCircle className="w-4 h-4 text-beige" />
                <span>
                  {isRedirecting ? 'Launching WhatsApp...' : 'Submit & Connect on WhatsApp'}
                </span>
              </button>

              {lastSubmittedUrl && (
                <div className="p-3.5 bg-burgundy/5 border border-burgundy/20 text-xs text-brandDark mt-3 flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-burgundy shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-burgundy">Inquiry Formatted for WhatsApp</p>
                    <p className="text-brandDark/80 mt-0.5">
                      Your project inquiry is pre-filled. If WhatsApp did not launch automatically,{' '}
                      <a href={lastSubmittedUrl} target="_blank" rel="noopener noreferrer" className="text-burgundy underline font-semibold">
                        click here to open WhatsApp directly
                      </a>.
                    </p>
                  </div>
                </div>
              )}

              <p className="text-[11px] text-center text-brandMuted font-light">
                Personal consultation directly with design director Shantam. No call centers or automated spam.
              </p>
            </form>
          </div>

          {/* Atelier & Practice Information */}
          <div className="lg:col-span-5 space-y-6 sm:space-y-8 flex flex-col justify-between">
            <div className="space-y-6">
              <div>
                <span className="text-[10px] sm:text-[11px] font-mono tracking-widest uppercase text-burgundy font-medium block mb-2">
                  Studio Headquarters & Ateliers
                </span>
                <h3 className="font-display text-xl sm:text-2xl text-brandDark">
                  Rangmahal by Shantam
                </h3>
                <p className="text-xs text-burgundy font-serif italic mt-0.5">
                  Interior Architecture & Design Practice
                </p>
              </div>

              <div className="space-y-4 text-xs text-brandDark/85 pt-4 border-t border-burgundy/15">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-burgundy shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold block text-brandDark">Studio Ateliers</span>
                    <p className="text-brandDark/75 leading-relaxed">
                      {siteConfig.contact.address.line1}, {siteConfig.contact.address.cityState}
                    </p>
                    <span className="text-[11px] text-brandMuted block mt-0.5">
                      {siteConfig.contact.address.note}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-burgundy shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold block text-brandDark">Direct Line / WhatsApp</span>
                    <a
                      href={`tel:${siteConfig.contact.phoneRaw}`}
                      className="text-burgundy hover:underline font-mono inline-block py-0.5"
                    >
                      {siteConfig.contact.phoneDisplay}
                    </a>
                    <span className="block text-[11px] text-brandMuted">Director: Shantam (+91 88743 93902)</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-burgundy shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold block text-brandDark">Formal Correspondence</span>
                    <a
                      href={`mailto:${siteConfig.contact.email}`}
                      className="text-burgundy hover:underline inline-block py-0.5"
                    >
                      {siteConfig.contact.email}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Embedded Google Maps Container */}
            <div className="border border-burgundy/20 bg-white p-2 shadow-sm space-y-2">
              <div className="aspect-[16/9] w-full overflow-hidden bg-brandCharcoal/10">
                <iframe
                  title="Rangmahal by Shantam Studio Location"
                  src={siteConfig.contact.googleMapsEmbedUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen={false}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full grayscale-[30%] hover:grayscale-0 transition-all duration-500"
                />
              </div>

              {/* Get Directions Action Button */}
              <a
                href={siteConfig.contact.googleMapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 px-4 min-h-[44px] bg-offwhite hover:bg-beige text-brandDark text-xs uppercase tracking-widest font-semibold flex items-center justify-between border border-burgundy/15 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-burgundy"
              >
                <div className="flex items-center gap-2">
                  <Navigation className="w-3.5 h-3.5 text-burgundy" />
                  <span>Get Studio Directions</span>
                </div>
                <ArrowUpRight className="w-3.5 h-3.5 text-brandMuted" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};