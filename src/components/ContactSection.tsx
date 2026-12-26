import {useState, type FormEvent} from 'react';
import {CheckCircle2, Loader2, Mail, MessageCircle, Phone, Send} from 'lucide-react';
import {motion} from 'motion/react';
import {siteConfig} from '../config/siteConfig';
import {useLanguage} from '../context/LanguageContext';
import {submitToWeb3Forms} from '../utils/web3forms';

interface FormValues {
  name: string;
  email: string;
  bookTitle: string;
  genre: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

const initialValues: FormValues = {
  name: '',
  email: '',
  bookTitle: '',
  genre: '',
  message: '',
};

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactSection() {
  const {t} = useLanguage();
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const validate = (data: FormValues): FormErrors => {
    const next: FormErrors = {};
    if (!data.name.trim()) next.name = t.contact.form.errors.name;
    if (!data.email.trim()) {
      next.email = t.contact.form.errors.emailRequired;
    } else if (!emailRegex.test(data.email.trim())) {
      next.email = t.contact.form.errors.emailInvalid;
    }
    if (!data.bookTitle.trim()) next.bookTitle = t.contact.form.errors.bookTitle;
    if (!data.genre.trim()) next.genre = t.contact.form.errors.genre;
    if (!data.message.trim() || data.message.trim().length < 10) {
      next.message = t.contact.form.errors.message;
    }
    return next;
  };

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({...prev, [field]: value}));
    if (errors[field]) {
      setErrors((prev) => {
        const copy = {...prev};
        delete copy[field];
        return copy;
      });
    }
    if (submitError) {
      setSubmitError(null);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmitError(null);
    setIsSubmitting(true);

    const trimmedName = values.name.trim();
    const trimmedEmail = values.email.trim();
    const trimmedBookTitle = values.bookTitle.trim();
    const trimmedGenre = values.genre.trim();
    const trimmedMessage = values.message.trim();

    const result = await submitToWeb3Forms({
      subject: `New Inquiry from ${trimmedName}: "${trimmedBookTitle}"`,
      replyto: trimmedEmail,
      fields: {
        'Form Type': 'Contact Form Inquiry',
        'Author Name': trimmedName,
        'Author Email': trimmedEmail,
        'Book Title': trimmedBookTitle,
        Genre: trimmedGenre,
        Message: trimmedMessage,
      },
    });

    setIsSubmitting(false);
    if (!result.ok) {
      setSubmitError(result.error ?? 'Could not send your message. Please try again.');
      return;
    }

    setSubmitted(true);
  };

  const whatsappHref = `https://wa.me/${siteConfig.contact.whatsappNumberPlaceholder}?text=${encodeURIComponent(
    t.whatsapp.prefillMessage,
  )}`;

  return (
    <section id="contact" className="py-16 sm:py-22">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <motion.div
            initial={{opacity: 0, y: 26}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.18}}
            transition={{duration: 0.9, ease: [0.22, 1, 0.36, 1]}}
            className="lg:col-span-5"
          >
            <p className="text-sm font-medium tracking-wide text-[#9C7625] dark:text-[#D6B260]">
              {t.contact.eyebrow}
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#0B1222] dark:text-[#F5F1E8] [text-wrap:balance] sm:text-4xl">
              {t.contact.heading}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#475569] dark:text-[#CBD5E1] sm:text-base">
              {t.contact.description}
            </p>

            <div className="mt-8 space-y-5 border-t border-[#0B1222]/8 dark:border-[#FBF9F5]/10 pt-8">
              <div className="flex items-start gap-3.5">
                <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#0B1222]/10 bg-white text-[#9C7625] shadow-2xs dark:border-[#FBF9F5]/14 dark:bg-[#0E1729] dark:text-[#D6B260]">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-semibold tracking-wide uppercase text-[#64748B] dark:text-[#94A3B8]">
                    {t.contact.emailLabel}
                  </p>
                  <a
                    href={`mailto:${siteConfig.contact.emailPlaceholder}`}
                    dir="ltr"
                    className="mt-0.5 inline-block text-sm font-medium text-[#0B1222] dark:text-[#F5F1E8] hover:text-[#9C7625] dark:hover:text-[#D6B260] transition-colors break-all"
                  >
                    {siteConfig.contact.emailPlaceholder}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#0B1222]/10 bg-white text-[#9C7625] shadow-2xs dark:border-[#FBF9F5]/14 dark:bg-[#0E1729] dark:text-[#D6B260]">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-semibold tracking-wide uppercase text-[#64748B] dark:text-[#94A3B8]">
                    {t.contact.phoneLabel}
                  </p>
                  <a
                    href={`tel:+${siteConfig.contact.whatsappNumberPlaceholder}`}
                    dir="ltr"
                    className="mt-0.5 inline-block text-sm font-medium text-[#0B1222] dark:text-[#F5F1E8] hover:text-[#9C7625] dark:hover:text-[#D6B260] transition-colors"
                  >
                    {siteConfig.contact.whatsappDisplayPlaceholder}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#0B1222]/10 bg-white text-[#9C7625] shadow-2xs dark:border-[#FBF9F5]/14 dark:bg-[#0E1729] dark:text-[#D6B260]">
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-semibold tracking-wide uppercase text-[#64748B] dark:text-[#94A3B8]">
                    {t.contact.whatsappLabel}
                  </p>
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    dir="ltr"
                    className="mt-0.5 inline-block text-sm font-medium text-[#0B1222] dark:text-[#F5F1E8] hover:text-[#9C7625] dark:hover:text-[#D6B260] transition-colors"
                  >
                    {siteConfig.contact.whatsappDisplayPlaceholder}
                  </a>
                </div>
              </div>

              <div className="pt-2">
                <p className="text-xs font-semibold tracking-wide uppercase text-[#64748B] dark:text-[#94A3B8]">
                  {t.contact.socialsLabel}
                </p>
                <div className="mt-2.5 flex flex-wrap items-center gap-4">
                  {siteConfig.contact.socials.map((social) => (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-medium text-[#0B1222] dark:text-[#F5F1E8] underline underline-offset-4 decoration-[#C59B43]/60 hover:text-[#9C7625] dark:hover:text-[#D6B260] transition-colors"
                    >
                      {social.name}{' '}
                      <span dir="ltr" className="text-[#475569] dark:text-[#CBD5E1]">
                        ({social.handle})
                      </span>
                    </a>
                  ))}
                </div>
              </div>

              <p className="pt-2 text-xs text-[#64748B] dark:text-[#94A3B8]">
                {t.contact.locationNote}
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{opacity: 0, y: 28}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.14}}
            transition={{duration: 0.95, delay: 0.16, ease: [0.22, 1, 0.36, 1]}}
            className="lg:col-span-7"
          >
            <div className="figma-card rounded-2xl p-7 sm:p-10">
              {submitted ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="flex flex-col items-start py-6 text-start"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#0B1222] text-[#D6B260] dark:bg-[#D6B260] dark:text-[#0B1222]">
                    <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-serif text-2xl font-semibold text-[#0B1222] dark:text-[#F5F1E8]">
                    {t.contact.form.successTitlePrefix} {values.name}.{' '}
                    {t.contact.form.successTitleSuffix}
                  </h3>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-[#475569] dark:text-[#CBD5E1] sm:text-base">
                    {t.contact.form.successBodyPrefix} &ldquo;{values.bookTitle}&rdquo; (
                    {values.genre}). {t.contact.form.successBodyMiddle} {values.email}.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setValues(initialValues);
                      setSubmitted(false);
                    }}
                    className="mt-7 inline-flex min-h-11 items-center justify-center rounded-xl border border-[#0B1222]/16 px-5 py-2.5 text-sm font-medium text-[#0B1222] transition-colors hover:bg-[#F5F1E8] dark:border-[#FBF9F5]/18 dark:text-[#F5F1E8] dark:hover:bg-[#15223B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9C7625]"
                  >
                    {t.contact.form.sendAnother}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-sm font-medium text-[#0B1222] dark:text-[#F5F1E8]"
                      >
                        {t.contact.form.nameLabel}
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        value={values.name}
                        onChange={(e) => handleChange('name', e.target.value)}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'error-name' : undefined}
                        placeholder={t.contact.form.namePlaceholder}
                        className="mt-1.5 block w-full rounded-xl border border-[#0B1222]/14 bg-[#FBF9F5] px-4 py-3 text-sm text-[#0B1222] placeholder:text-[#94A3B8] focus:border-[#9C7625] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C59B43]/25 dark:border-[#FBF9F5]/15 dark:bg-[#0B1424] dark:text-[#F5F1E8] dark:placeholder:text-[#64748B] dark:focus:border-[#D6B260] dark:focus:bg-[#0D1729]"
                      />
                      {errors.name && (
                        <p
                          id="error-name"
                          className="mt-1.5 text-xs font-medium text-red-700 dark:text-red-400"
                        >
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-sm font-medium text-[#0B1222] dark:text-[#F5F1E8]"
                      >
                        {t.contact.form.emailLabel}
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={values.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'error-email' : undefined}
                        placeholder={t.contact.form.emailPlaceholder}
                        className="mt-1.5 block w-full rounded-xl border border-[#0B1222]/14 bg-[#FBF9F5] px-4 py-3 text-sm text-[#0B1222] placeholder:text-[#94A3B8] focus:border-[#9C7625] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C59B43]/25 dark:border-[#FBF9F5]/15 dark:bg-[#0B1424] dark:text-[#F5F1E8] dark:placeholder:text-[#64748B] dark:focus:border-[#D6B260] dark:focus:bg-[#0D1729]"
                      />
                      {errors.email && (
                        <p
                          id="error-email"
                          className="mt-1.5 text-xs font-medium text-red-700 dark:text-red-400"
                        >
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-book-title"
                        className="block text-sm font-medium text-[#0B1222] dark:text-[#F5F1E8]"
                      >
                        {t.contact.form.bookTitleLabel}
                      </label>
                      <input
                        id="contact-book-title"
                        name="bookTitle"
                        type="text"
                        value={values.bookTitle}
                        onChange={(e) => handleChange('bookTitle', e.target.value)}
                        aria-invalid={Boolean(errors.bookTitle)}
                        aria-describedby={errors.bookTitle ? 'error-book-title' : undefined}
                        placeholder={t.contact.form.bookTitlePlaceholder}
                        className="mt-1.5 block w-full rounded-xl border border-[#0B1222]/14 bg-[#FBF9F5] px-4 py-3 text-sm text-[#0B1222] placeholder:text-[#94A3B8] focus:border-[#9C7625] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C59B43]/25 dark:border-[#FBF9F5]/15 dark:bg-[#0B1424] dark:text-[#F5F1E8] dark:placeholder:text-[#64748B] dark:focus:border-[#D6B260] dark:focus:bg-[#0D1729]"
                      />
                      {errors.bookTitle && (
                        <p
                          id="error-book-title"
                          className="mt-1.5 text-xs font-medium text-red-700 dark:text-red-400"
                        >
                          {errors.bookTitle}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-genre"
                        className="block text-sm font-medium text-[#0B1222] dark:text-[#F5F1E8]"
                      >
                        {t.contact.form.genreLabel}
                      </label>
                      <input
                        id="contact-genre"
                        name="genre"
                        type="text"
                        value={values.genre}
                        onChange={(e) => handleChange('genre', e.target.value)}
                        aria-invalid={Boolean(errors.genre)}
                        aria-describedby={errors.genre ? 'error-genre' : undefined}
                        placeholder={t.contact.form.genrePlaceholder}
                        className="mt-1.5 block w-full rounded-xl border border-[#0B1222]/14 bg-[#FBF9F5] px-4 py-3 text-sm text-[#0B1222] placeholder:text-[#94A3B8] focus:border-[#9C7625] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C59B43]/25 dark:border-[#FBF9F5]/15 dark:bg-[#0B1424] dark:text-[#F5F1E8] dark:placeholder:text-[#64748B] dark:focus:border-[#D6B260] dark:focus:bg-[#0D1729]"
                      />
                      {errors.genre && (
                        <p
                          id="error-genre"
                          className="mt-1.5 text-xs font-medium text-red-700 dark:text-red-400"
                        >
                          {errors.genre}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-medium text-[#0B1222] dark:text-[#F5F1E8]"
                    >
                      {t.contact.form.messageLabel}
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      value={values.message}
                      onChange={(e) => handleChange('message', e.target.value)}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'error-message' : undefined}
                      placeholder={t.contact.form.messagePlaceholder}
                      className="mt-1.5 block w-full rounded-xl border border-[#0B1222]/14 bg-[#FBF9F5] px-4 py-3 text-sm text-[#0B1222] placeholder:text-[#94A3B8] focus:border-[#9C7625] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C59B43]/25 dark:border-[#FBF9F5]/15 dark:bg-[#0B1424] dark:text-[#F5F1E8] dark:placeholder:text-[#64748B] dark:focus:border-[#D6B260] dark:focus:bg-[#0D1729]"
                    />
                    {errors.message && (
                      <p
                        id="error-message"
                        className="mt-1.5 text-xs font-medium text-red-700 dark:text-red-400"
                      >
                        {errors.message}
                      </p>
                    )}
                  </div>

                  {submitError && (
                    <div
                      role="alert"
                      className="rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-800 dark:border-red-500/40 dark:bg-red-950/40 dark:text-red-200"
                    >
                      {submitError}
                    </div>
                  )}

                  <div className="pt-1">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#0B1222] px-6 py-3.5 text-sm font-medium text-[#FBF9F5] shadow-sm transition-colors duration-200 hover:bg-[#142038] disabled:cursor-not-allowed disabled:opacity-70 dark:bg-[#D6B260] dark:text-[#0B1222] dark:hover:bg-[#e1c279] sm:w-auto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9C7625]"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                          <span>Sending...</span>
                        </>
                      ) : (
                        <>
                          <span>{t.contact.form.submitButton}</span>
                          <Send
                            className="h-4 w-4 text-[#D6B260] dark:text-[#0B1222]"
                            aria-hidden="true"
                          />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
