import { useState, type FormEvent } from 'react';
import { Send, CheckCircle2, AlertCircle, Mail, MessageCircle, Info } from 'lucide-react';
import { COMPANY, ENQUIRY_TYPES } from '../data/company';
import { PRODUCT_OPTIONS } from '../data/products';

interface EnquiryFormProps {
  mode?: 'contact' | 'product';
  defaultProduct?: string;
  compact?: boolean;
}

interface FormState {
  fullName: string;
  companyName: string;
  email: string;
  phone: string;
  enquiryType: string;
  product: string;
  quantity: string;
  message: string;
  website: string; // honeypot
}

const initialState = (defaultProduct?: string): FormState => ({
  fullName: '',
  companyName: '',
  email: '',
  phone: '',
  enquiryType: ENQUIRY_TYPES[0],
  product: defaultProduct || PRODUCT_OPTIONS[0],
  quantity: '',
  message: '',
  website: '',
});

export function EnquiryForm({
  mode = 'contact',
  defaultProduct,
  compact = false,
}: EnquiryFormProps) {
  const [form, setForm] = useState<FormState>(() => initialState(defaultProduct));
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [status, setStatus] = useState<'idle' | 'ready' | 'error'>('idle');
  const [mailtoLink, setMailtoLink] = useState<string>('');
  const [whatsappLink, setWhatsappLink] = useState<string>('');

  const update = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (status !== 'idle') setStatus('idle');
  };

  const validate = () => {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};
    if (!form.fullName.trim()) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (!form.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.phone.trim()) {
      nextErrors.phone = 'Please enter your phone number.';
    } else if (form.phone.replace(/\D/g, '').length < 8) {
      nextErrors.phone = 'Please enter a valid contact number.';
    }
    if (!form.message.trim()) {
      nextErrors.message = 'Please share a brief note about your requirement.';
    }
    return nextErrors;
  };

  const buildMessageBody = () => {
    const lines = [
      `Hello Ecoera Enterprises,`,
      ``,
      `Name: ${form.fullName.trim()}`,
      form.companyName.trim() ? `Company: ${form.companyName.trim()}` : null,
      `Email: ${form.email.trim()}`,
      `Phone: ${form.phone.trim()}`,
      mode === 'contact' ? `Enquiry Type: ${form.enquiryType}` : null,
      `Product Interested In: ${form.product}`,
      mode === 'product' && form.quantity.trim()
        ? `Required Quantity: ${form.quantity.trim()}`
        : null,
      ``,
      `Message:`,
      form.message.trim(),
    ].filter((line): line is string => line !== null);

    return lines.join('\n');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    // Honeypot spam protection
    if (form.website.trim() !== '') {
      return;
    }

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus('error');
      return;
    }

    const subject =
      mode === 'product'
        ? `Product Enquiry: ${form.product} - ${form.fullName.trim()}`
        : `${form.enquiryType} - ${form.fullName.trim()}`;
    const body = buildMessageBody();

    const mailHref = `${COMPANY.emailHref}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    const waHref = `${COMPANY.whatsappHref}?text=${encodeURIComponent(body)}`;

    setMailtoLink(mailHref);
    setWhatsappLink(waHref);
    setStatus('ready');
  };

  const inputBase =
    'w-full rounded-xl border border-[#DCE7D8] bg-[#FFFFFF] px-4 py-3 text-sm text-[#252A27] placeholder:text-[#5A635D]/60 transition-colors focus:border-[#47784D] focus:outline-none focus:ring-2 focus:ring-[#47784D]/15';
  const labelBase = 'mb-1.5 block text-xs font-semibold tracking-[0.06em] text-[#173D2B] uppercase';

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={compact ? 'space-y-4' : 'space-y-5'}
    >
      {/* Honeypot hidden field */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor={`${mode}-website`}>Leave this field empty</label>
        <input
          id={`${mode}-website`}
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={(e) => update('website', e.target.value)}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={`${mode}-fullName`} className={labelBase}>
            {mode === 'contact' ? 'Full Name' : 'Name'} <span className="text-[#C6A15B]">*</span>
          </label>
          <input
            id={`${mode}-fullName`}
            type="text"
            value={form.fullName}
            onChange={(e) => update('fullName', e.target.value)}
            placeholder="Your full name"
            className={`${inputBase} ${errors.fullName ? 'border-red-600' : ''}`}
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? `${mode}-fullName-error` : undefined}
            required
          />
          {errors.fullName && (
            <p id={`${mode}-fullName-error`} className="mt-1 text-xs text-red-700">
              {errors.fullName}
            </p>
          )}
        </div>

        <div>
          <label htmlFor={`${mode}-companyName`} className={labelBase}>
            Company Name
          </label>
          <input
            id={`${mode}-companyName`}
            type="text"
            value={form.companyName}
            onChange={(e) => update('companyName', e.target.value)}
            placeholder="Business / organisation"
            className={inputBase}
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={`${mode}-email`} className={labelBase}>
            Email Address <span className="text-[#C6A15B]">*</span>
          </label>
          <input
            id={`${mode}-email`}
            type="email"
            value={form.email}
            onChange={(e) => update('email', e.target.value)}
            placeholder="name@company.com"
            className={`${inputBase} ${errors.email ? 'border-red-600' : ''}`}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? `${mode}-email-error` : undefined}
            required
          />
          {errors.email && (
            <p id={`${mode}-email-error`} className="mt-1 text-xs text-red-700">
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label htmlFor={`${mode}-phone`} className={labelBase}>
            Phone Number <span className="text-[#C6A15B]">*</span>
          </label>
          <input
            id={`${mode}-phone`}
            type="tel"
            value={form.phone}
            onChange={(e) => update('phone', e.target.value)}
            placeholder="+91 XXXXX XXXXX"
            className={`${inputBase} ${errors.phone ? 'border-red-600' : ''}`}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? `${mode}-phone-error` : undefined}
            required
          />
          {errors.phone && (
            <p id={`${mode}-phone-error`} className="mt-1 text-xs text-red-700">
              {errors.phone}
            </p>
          )}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {mode === 'contact' ? (
          <div>
            <label htmlFor={`${mode}-enquiryType`} className={labelBase}>
              Enquiry Type
            </label>
            <select
              id={`${mode}-enquiryType`}
              value={form.enquiryType}
              onChange={(e) => update('enquiryType', e.target.value)}
              className={inputBase}
            >
              {ENQUIRY_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>
        ) : (
          <div>
            <label htmlFor={`${mode}-quantity`} className={labelBase}>
              Required Quantity
            </label>
            <input
              id={`${mode}-quantity`}
              type="text"
              value={form.quantity}
              onChange={(e) => update('quantity', e.target.value)}
              placeholder="e.g., 50 kg / 500 kg / Monthly requirement"
              className={inputBase}
            />
          </div>
        )}

        <div>
          <label htmlFor={`${mode}-product`} className={labelBase}>
            Product Interested In
          </label>
          <select
            id={`${mode}-product`}
            value={form.product}
            onChange={(e) => update('product', e.target.value)}
            className={inputBase}
          >
            {PRODUCT_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor={`${mode}-message`} className={labelBase}>
          Message <span className="text-[#C6A15B]">*</span>
        </label>
        <textarea
          id={`${mode}-message`}
          rows={compact ? 3 : 4}
          value={form.message}
          onChange={(e) => update('message', e.target.value)}
          placeholder="Tell us about your product requirements, preferred format or delivery location..."
          className={`${inputBase} resize-y ${errors.message ? 'border-red-600' : ''}`}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? `${mode}-message-error` : undefined}
          required
        />
        {errors.message && (
          <p id={`${mode}-message-error`} className="mt-1 text-xs text-red-700">
            {errors.message}
          </p>
        )}
      </div>

      {/* Transparent notice about email-based sending */}
      <div className="flex items-start gap-2.5 rounded-xl border border-[#DCE7D8] bg-[#ECF2EA]/70 p-3.5 text-xs leading-relaxed text-[#5A635D]">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#47784D]" aria-hidden="true" />
        <p>
          Submitting prepares a formatted enquiry addressed to{' '}
          <a href={COMPANY.emailHref} className="font-semibold text-[#173D2B] underline">
            {COMPANY.email}
          </a>{' '}
          (or WhatsApp) so your message is delivered directly without needing a server backend.
        </p>
      </div>

      {status === 'error' && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-3.5 text-sm text-red-800"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <p>Please check the highlighted fields before continuing.</p>
        </div>
      )}

      {status === 'ready' && (
        <div
          role="status"
          className="space-y-3 rounded-2xl border border-[#47784D]/30 bg-[#ECF2EA] p-4 sm:p-5"
        >
          <div className="flex items-start gap-2.5 text-[#173D2B]">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#47784D]" aria-hidden="true" />
            <div>
              <p className="text-sm font-semibold">
                Your enquiry is validated and ready to send.
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#5A635D]">
                This static website uses a direct email/WhatsApp dispatch rather than a
                third-party form server. Choose your preferred channel below to send your
                prepared message straight to Ecoera Enterprises:
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3 pt-1">
            <a
              href={mailtoLink}
              className="inline-flex items-center gap-2 rounded-full bg-[#173D2B] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#102B1E]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>Open in Email App</span>
            </a>
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#47784D] bg-white px-5 py-2.5 text-xs font-semibold text-[#173D2B] transition-colors hover:bg-[#DCE7D8]/50"
            >
              <MessageCircle className="h-4 w-4 text-[#47784D]" aria-hidden="true" />
              <span>Send via WhatsApp</span>
            </a>
            <button
              type="button"
              onClick={() => {
                setForm(initialState(defaultProduct));
                setStatus('idle');
              }}
              className="px-3 py-2 text-xs font-medium text-[#5A635D] underline hover:text-[#173D2B]"
            >
              Clear form
            </button>
          </div>
        </div>
      )}

      <div className="flex flex-wrap items-center gap-3 pt-1">
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-[#173D2B] px-7 py-3.5 text-sm font-medium text-white shadow-sm transition-all hover:bg-[#102B1E] hover:shadow-md"
        >
          <span>Send Enquiry</span>
          <Send className="h-4 w-4" aria-hidden="true" />
        </button>
        <a
          href={COMPANY.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-full border border-[#173D2B]/20 bg-white px-6 py-3.5 text-sm font-medium text-[#173D2B] transition-colors hover:border-[#47784D] hover:bg-[#ECF2EA]"
        >
          <MessageCircle className="h-4 w-4 text-[#47784D]" aria-hidden="true" />
          <span>WhatsApp Direct</span>
        </a>
      </div>
    </form>
  );
}
