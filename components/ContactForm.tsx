'use client';

import { useState, type FormEvent } from 'react';
import { getWhatsAppUrl, siteConfig } from '@/config';
import {
  consulateLocationOptions,
  contactServiceOptions,
  countryOptions,
} from '@/data/content';
import {
  AlertCircleIcon,
  CheckCircleIcon,
  WhatsAppIcon,
} from '@/components/Icons';

type FormStatus = 'idle' | 'submitting' | 'success' | 'error';

interface FormValues {
  name: string;
  phone: string;
  country: string;
  service: string;
  consulateLocation: string;
  message: string;
  botcheck: boolean;
}

const initialValues: FormValues = {
  name: '',
  phone: '',
  country: '',
  service: '',
  consulateLocation: '',
  message: '',
  botcheck: false,
};

const fieldClassName =
  'mt-1.5 block min-h-[48px] w-full rounded-[8px] border border-[#0B1F3A]/20 bg-[#FAFBFD] px-4 py-2.5 text-base text-[var(--color-navy)] placeholder:text-[#0B1F3A]/40 transition-colors duration-150 focus:border-[var(--color-passport-blue)] focus:bg-[var(--color-white)]';

export default function ContactForm() {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [status, setStatus] = useState<FormStatus>('idle');
  const [feedbackMessage, setFeedbackMessage] = useState<string>('');
  const [lastWhatsAppUrl, setLastWhatsAppUrl] = useState<string>(() => getWhatsAppUrl());

  const isVisaAppointment = values.service === 'Visa appointment';

  const buildPrefilledWhatsAppUrl = () => {
    const parts = [
      `Assalam-o-Alaikum ${siteConfig.businessName},`,
      values.name ? `Name: ${values.name}` : '',
      values.phone ? `Phone: ${values.phone}` : '',
      values.service ? `Service: ${values.service}` : '',
      values.country ? `Country: ${values.country}` : '',
      isVisaAppointment && values.consulateLocation
        ? `Consulate / City: ${values.consulateLocation}`
        : '',
      values.message ? `Details: ${values.message}` : '',
    ].filter(Boolean);
    return getWhatsAppUrl(parts.join('\n'));
  };

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    // Anti-spam honeypot check
    if (values.botcheck) {
      return;
    }

    const trimmedName = values.name.trim();
    const trimmedPhone = values.phone.trim();
    const digitsOnly = trimmedPhone.replace(/\D/g, '');

    if (trimmedName.length < 2) {
      setStatus('error');
      setFeedbackMessage('Please enter your full name.');
      return;
    }

    if (digitsOnly.length < 7) {
      setStatus('error');
      setFeedbackMessage('Please enter a valid phone or WhatsApp number.');
      return;
    }

    if (!values.country) {
      setStatus('error');
      setFeedbackMessage('Please select the country you are interested in.');
      return;
    }

    if (!values.service) {
      setStatus('error');
      setFeedbackMessage('Please select the service you need.');
      return;
    }

    if (isVisaAppointment && !values.consulateLocation) {
      setStatus('error');
      setFeedbackMessage(
        'Please select which consulate or city you want the appointment in.'
      );
      return;
    }

    const accessKey: string = siteConfig.web3formsAccessKey.trim();
    if (!accessKey || accessKey === 'YOUR_WEB3FORMS_ACCESS_KEY_HERE') {
      setStatus('error');
      setFeedbackMessage(
        'This form is missing a Web3Forms access key in config.ts. Please click "Send on WhatsApp" below to send your details immediately.'
      );
      return;
    }

    setStatus('submitting');
    setFeedbackMessage('');

    try {
      const response = await fetch(siteConfig.web3formsEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: siteConfig.web3formsAccessKey,
          subject: `New consultation request — ${values.service}`,
          from_name: siteConfig.businessName,
          name: trimmedName,
          phone_whatsapp: trimmedPhone,
          country_interested: values.country,
          service_requested: values.service,
          ...(isVisaAppointment
            ? { appointment_consulate_or_city: values.consulateLocation }
            : {}),
          message: values.message.trim() || 'No additional message provided.',
        }),
      });

      const data: { success?: boolean; message?: string } = await response.json();

      if (response.ok && data.success) {
        setLastWhatsAppUrl(buildPrefilledWhatsAppUrl());
        setStatus('success');
        setFeedbackMessage(
          'Thank you. We will reply on WhatsApp within working hours.'
        );
        setValues(initialValues);
      } else {
        setStatus('error');
        setFeedbackMessage(
          data.message ||
            'We could not submit the form right now. Please try again or contact us directly on WhatsApp.'
        );
      }
    } catch {
      setStatus('error');
      setFeedbackMessage(
        'Network error while sending your request. Please check your connection or message us directly on WhatsApp.'
      );
    }
  }

  return (
    <div className="flex h-full flex-col justify-between rounded-[12px] border border-[#0B1F3A]/14 bg-[var(--color-white)] p-6 shadow-[0_12px_36px_-16px_rgba(11,31,58,0.12)] sm:p-8 lg:p-10">
      <div>
        <div className="border-b border-[#0B1F3A]/10 pb-5">
          <div
            aria-hidden="true"
            className="mb-3 h-0.5 w-10 bg-[var(--color-passport-blue)]"
          />
          <h3 className="text-2xl font-bold text-[var(--color-navy)] sm:text-[26px]">
            Book a free consultation
          </h3>
          <p className="mt-1.5 max-w-[58ch] text-[15px] leading-relaxed text-[#0B1F3A]/75">
            Share your destination and service needs below — we will reply with clear next steps.
          </p>
        </div>

        {status === 'success' ? (
          <div
            role="status"
            className="mt-6 rounded-[12px] border border-[var(--color-whatsapp-green)]/35 bg-emerald-50 p-5 text-[var(--color-navy)]"
          >
            <div className="flex items-start gap-3">
              <CheckCircleIcon className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-whatsapp-green)]" />
              <div>
                <p className="font-bold">Request submitted</p>
                <p className="mt-1 text-[15px] leading-relaxed text-[#0B1F3A]/85">
                  {feedbackMessage}
                </p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <a
                    href={lastWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[8px] bg-[var(--color-whatsapp-green)] px-5 py-2.5 text-[15px] font-semibold text-white transition-colors duration-150 hover:bg-[var(--color-whatsapp-green-hover)]"
                  >
                    <WhatsAppIcon className="h-4 w-4 shrink-0" />
                    <span>Message us on WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setStatus('idle');
                      setFeedbackMessage('');
                    }}
                    className="inline-flex min-h-[48px] items-center justify-center rounded-[8px] border-2 border-[var(--color-passport-blue)] bg-[var(--color-white)] px-5 py-2.5 text-[15px] font-semibold text-[var(--color-passport-blue)] transition-colors duration-150 hover:bg-[var(--color-passport-blue)] hover:text-white"
                  >
                    Send another inquiry
                  </button>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
            {/* Honeypot field for Web3Forms spam protection */}
            <input
              type="checkbox"
              name="botcheck"
              checked={values.botcheck}
              onChange={(e) =>
                setValues((prev) => ({ ...prev, botcheck: e.target.checked }))
              }
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="hidden"
            />

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-sm font-semibold text-[var(--color-navy)]"
                >
                  Full name{' '}
                  <span className="text-[var(--color-passport-blue)]" aria-hidden="true">
                    *
                  </span>
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  placeholder="e.g. Ali Hassan"
                  value={values.name}
                  onChange={(e) =>
                    setValues((prev) => ({ ...prev, name: e.target.value }))
                  }
                  className={fieldClassName}
                />
              </div>

              <div>
                <label
                  htmlFor="contact-phone"
                  className="block text-sm font-semibold text-[var(--color-navy)]"
                >
                  Phone / WhatsApp number{' '}
                  <span className="text-[var(--color-passport-blue)]" aria-hidden="true">
                    *
                  </span>
                </label>
                <input
                  id="contact-phone"
                  name="phone"
                  type="tel"
                  required
                  autoComplete="tel"
                  placeholder="e.g. 0313 9251052"
                  value={values.phone}
                  onChange={(e) =>
                    setValues((prev) => ({ ...prev, phone: e.target.value }))
                  }
                  className={fieldClassName}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-service"
                  className="block text-sm font-semibold text-[var(--color-navy)]"
                >
                  Service{' '}
                  <span className="text-[var(--color-passport-blue)]" aria-hidden="true">
                    *
                  </span>
                </label>
                <select
                  id="contact-service"
                  name="service"
                  required
                  value={values.service}
                  onChange={(e) => {
                    const nextService = e.target.value;
                    setValues((prev) => ({
                      ...prev,
                      service: nextService,
                      consulateLocation:
                        nextService === 'Visa appointment' ? prev.consulateLocation : '',
                    }));
                  }}
                  className={fieldClassName}
                >
                  <option value="">Select a service</option>
                  {contactServiceOptions.map((service) => (
                    <option key={service} value={service}>
                      {service}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="contact-country"
                  className="block text-sm font-semibold text-[var(--color-navy)]"
                >
                  Country interested in{' '}
                  <span className="text-[var(--color-passport-blue)]" aria-hidden="true">
                    *
                  </span>
                </label>
                <select
                  id="contact-country"
                  name="country"
                  required
                  value={values.country}
                  onChange={(e) =>
                    setValues((prev) => ({ ...prev, country: e.target.value }))
                  }
                  className={fieldClassName}
                >
                  <option value="">Select a country</option>
                  {countryOptions.map((country) => (
                    <option key={country} value={country}>
                      {country}
                    </option>
                  ))}
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>

            {isVisaAppointment && (
              <div className="rounded-[8px] border border-[var(--color-passport-blue)]/25 bg-[var(--color-mist)]/60 p-4">
                <label
                  htmlFor="contact-consulate"
                  className="block text-sm font-semibold text-[var(--color-navy)]"
                >
                  Which consulate or city do you want the appointment in?{' '}
                  <span className="text-[var(--color-passport-blue)]" aria-hidden="true">
                    *
                  </span>
                </label>
                <select
                  id="contact-consulate"
                  name="consulateLocation"
                  required
                  value={values.consulateLocation}
                  onChange={(e) =>
                    setValues((prev) => ({
                      ...prev,
                      consulateLocation: e.target.value,
                    }))
                  }
                  className="mt-1.5 block min-h-[48px] w-full rounded-[8px] border border-[#0B1F3A]/20 bg-[var(--color-white)] px-4 py-2.5 text-base text-[var(--color-navy)] focus:border-[var(--color-passport-blue)]"
                >
                  <option value="">Select consulate country</option>
                  {consulateLocationOptions.map((loc) => (
                    <option key={loc} value={loc}>
                      {loc}
                    </option>
                  ))}
                </select>
              </div>
            )}

            <div>
              <label
                htmlFor="contact-message"
                className="block text-sm font-semibold text-[var(--color-navy)]"
              >
                Message <span className="font-normal text-[#0B1F3A]/60">(optional)</span>
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                placeholder="Briefly share your degree level, travel timeline, or preferred consulate city."
                value={values.message}
                onChange={(e) =>
                  setValues((prev) => ({ ...prev, message: e.target.value }))
                }
                className="mt-1.5 block w-full rounded-[8px] border border-[#0B1F3A]/20 bg-[#FAFBFD] px-4 py-3 text-base text-[var(--color-navy)] placeholder:text-[#0B1F3A]/40 transition-colors duration-150 focus:border-[var(--color-passport-blue)] focus:bg-[var(--color-white)]"
              />
            </div>

            {status === 'error' && feedbackMessage && (
              <div
                role="alert"
                className="rounded-[8px] border border-red-300 bg-red-50 p-4 text-sm text-red-950"
              >
                <div className="flex items-start gap-2.5">
                  <AlertCircleIcon className="mt-0.5 h-5 w-5 shrink-0 text-red-700" />
                  <div>
                    <p className="font-bold">Unable to submit form</p>
                    <p className="mt-1 leading-relaxed">{feedbackMessage}</p>
                    <a
                      href={buildPrefilledWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex min-h-[48px] items-center gap-2 rounded-[8px] bg-[var(--color-whatsapp-green)] px-4 py-2 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[var(--color-whatsapp-green-hover)]"
                    >
                      <WhatsAppIcon className="h-4 w-4 shrink-0" />
                      <span>Send on WhatsApp instead</span>
                    </a>
                  </div>
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={status === 'submitting'}
              className="inline-flex min-h-[52px] w-full items-center justify-center rounded-[8px] bg-[var(--color-whatsapp-green)] px-6 py-3 text-base font-semibold text-white transition-colors duration-150 hover:bg-[var(--color-whatsapp-green-hover)] disabled:cursor-not-allowed disabled:opacity-65"
            >
              {status === 'submitting'
                ? 'Sending request...'
                : 'Request free consultation'}
            </button>

            <p className="text-xs leading-relaxed text-[#0B1F3A]/60">
              Never share embassy portal passwords, bank card numbers, or CVV codes in this form.
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
