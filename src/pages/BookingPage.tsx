import {useEffect, useMemo, useState, type FormEvent} from 'react';
import {Calendar, CheckCircle2, Clock, Globe, Loader2} from 'lucide-react';
import {siteConfig} from '../config/siteConfig';
import {useRouter} from '../context/RouterContext';
import {useLanguage} from '../context/LanguageContext';
import {submitToWeb3Forms} from '../utils/web3forms';

interface BookingValues {
  topicIdx: number;
  date: string;
  time: string;
  timezone: string;
  name: string;
  email: string;
  bookTitle: string;
  genre: string;
  stageIdx: number;
  notes: string;
}

type BookingErrors = Partial<Record<'date' | 'time' | 'name' | 'email' | 'bookTitle' | 'genre', string>>;

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function getUpcomingWeekdays(bcp47: string, count = 6) {
  const days: {value: string; label: string; sublabel: string}[] = [];
  const cursor = new Date();
  cursor.setDate(cursor.getDate() + 1);

  while (days.length < count) {
    const dayOfWeek = cursor.getDay();
    if (dayOfWeek !== 0 && dayOfWeek !== 6) {
      const iso = cursor.toISOString().split('T')[0];
      const weekday = cursor.toLocaleDateString(bcp47, {weekday: 'short'});
      const monthDay = cursor.toLocaleDateString(bcp47, {month: 'short', day: 'numeric'});
      days.push({value: iso, label: weekday, sublabel: monthDay});
    }
    cursor.setDate(cursor.getDate() + 1);
  }
  return days;
}

function getVisitorTimezone(): string {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || siteConfig.booking.timezones[0];
  } catch {
    return siteConfig.booking.timezones[0];
  }
}

export function BookingPage() {
  const {navigate} = useRouter();
  const {t, localeOption} = useLanguage();

  const upcomingDays = useMemo(
    () => getUpcomingWeekdays(localeOption.bcp47, 6),
    [localeOption.bcp47],
  );

  const detectedTz = useMemo(() => getVisitorTimezone(), []);
  const timezoneChoices = useMemo(() => {
    const base = [...siteConfig.booking.timezones];
    if (detectedTz && !base.includes(detectedTz)) {
      return [detectedTz, ...base];
    }
    return base;
  }, [detectedTz]);

  const [values, setValues] = useState<BookingValues>(() => ({
    topicIdx: 0,
    date: upcomingDays[0]?.value ?? '',
    time: siteConfig.booking.timeSlots[1],
    timezone: detectedTz,
    name: '',
    email: '',
    bookTitle: '',
    genre: '',
    stageIdx: 0,
    notes: '',
  }));

  useEffect(() => {
    if (!values.date && upcomingDays[0]?.value) {
      setValues((prev) => ({...prev, date: upcomingDays[0].value}));
    }
  }, [upcomingDays, values.date]);

  const [errors, setErrors] = useState<BookingErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState(false);

  const updateField = <K extends keyof BookingValues>(field: K, value: BookingValues[K]) => {
    setValues((prev) => ({...prev, [field]: value}));
    if (field in errors) {
      setErrors((prev) => {
        const next = {...prev};
        delete next[field as keyof BookingErrors];
        return next;
      });
    }
    if (submitError) {
      setSubmitError(null);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    const nextErrors: BookingErrors = {};
    if (!values.date) nextErrors.date = t.booking.errors.date;
    if (!values.time) nextErrors.time = t.booking.errors.time;
    if (!values.name.trim()) nextErrors.name = t.booking.errors.name;
    if (!values.email.trim()) {
      nextErrors.email = t.booking.errors.emailRequired;
    } else if (!emailRegex.test(values.email.trim())) {
      nextErrors.email = t.booking.errors.emailInvalid;
    }
    if (!values.bookTitle.trim()) nextErrors.bookTitle = t.booking.errors.bookTitle;
    if (!values.genre.trim()) nextErrors.genre = t.booking.errors.genre;

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setSubmitError(null);
    setIsSubmitting(true);

    const dayLabel = selectedDayObj
      ? `${selectedDayObj.label}, ${selectedDayObj.sublabel} (${values.date})`
      : values.date;

    const result = await submitToWeb3Forms({
      subject: `New Strategy Call Booking: ${values.name.trim()} (${values.date} at ${values.time})`,
      replyto: values.email.trim(),
      fields: {
        'Form Type': 'Strategy Call Booking',
        'Call Focus': selectedTopic,
        'Preferred Date': dayLabel,
        'Preferred Time': values.time,
        Timezone: values.timezone,
        'Author Name': values.name.trim(),
        'Author Email': values.email.trim(),
        'Book Title': values.bookTitle.trim(),
        Genre: values.genre.trim(),
        'Publishing Stage': selectedStage,
        'Additional Notes': values.notes.trim() || 'None provided',
      },
    });

    setIsSubmitting(false);
    if (!result.ok) {
      setSubmitError(result.error ?? 'Could not submit your booking request. Please try again.');
      return;
    }

    setConfirmed(true);
  };

  const selectedDayObj = upcomingDays.find((d) => d.value === values.date);
  const selectedTopic = t.booking.topics[values.topicIdx] ?? t.booking.topics[0];
  const selectedStage = t.booking.stages[values.stageIdx] ?? t.booking.stages[0];

  return (
    <section className="py-16 sm:py-22">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium tracking-wide text-[#9C7625] dark:text-[#D6B260]">
            {t.booking.eyebrow}
          </p>
          <h1
            className="mt-3 font-serif font-semibold tracking-tight text-[#0B1222] dark:text-[#F5F1E8] [text-wrap:balance]"
            style={{fontSize: 'clamp(2.1rem, 4vw, 3.35rem)', lineHeight: 1.1}}
          >
            {t.booking.heading}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
            {t.booking.subheading}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <aside className="lg:col-span-4">
            <div className="figma-card-dark rounded-2xl p-7 text-[#FBF9F5] sm:p-8">
              <p className="text-xs font-semibold tracking-wider uppercase text-[#D6B260]">
                {t.booking.overviewLabel}
              </p>
              <h2 className="mt-2 font-serif text-2xl font-semibold text-[#FBF9F5]">
                {t.booking.sessionDuration}
              </h2>

              <ul className="mt-6 space-y-4 border-t border-[#FBF9F5]/12 pt-6 text-sm text-[#FBF9F5]/85">
                <li className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#D6B260]" aria-hidden="true" />
                  <span>{t.booking.bullets[0]}</span>
                </li>
                <li className="flex items-start gap-3">
                  <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-[#D6B260]" aria-hidden="true" />
                  <span>{t.booking.bullets[1]}</span>
                </li>
                <li className="flex items-start gap-3">
                  <Globe className="mt-0.5 h-4 w-4 shrink-0 text-[#D6B260]" aria-hidden="true" />
                  <span>{t.booking.bullets[2]}</span>
                </li>
              </ul>

              <div className="mt-8 border-t border-[#FBF9F5]/12 pt-6">
                <p className="text-xs text-[#FBF9F5]/70">{t.booking.preferMessage}</p>
                <a
                  href="/contact"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/contact');
                  }}
                  className="mt-2 inline-block text-sm font-medium text-[#D6B260] underline underline-offset-4 hover:text-[#FBF9F5]"
                >
                  {t.booking.goToContact}
                </a>
              </div>
            </div>
          </aside>

          <div className="lg:col-span-8">
            <div className="figma-card rounded-2xl p-7 sm:p-10">
              {confirmed ? (
                <div role="status" aria-live="polite" className="py-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#0B1222] text-[#D6B260] dark:bg-[#D6B260] dark:text-[#0B1222]">
                    <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h2 className="mt-5 font-serif text-2xl font-semibold text-[#0B1222] dark:text-[#F5F1E8] sm:text-3xl">
                    {t.booking.confirmedTitlePrefix} {values.name}.
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#475569] dark:text-[#CBD5E1] sm:text-base">
                    {t.booking.confirmedBodyPrefix}{' '}
                    <strong className="font-semibold text-[#0B1222] dark:text-[#F5F1E8]">
                      {selectedDayObj
                        ? `${selectedDayObj.label}, ${selectedDayObj.sublabel}`
                        : values.date}{' '}
                      · {values.time} ({values.timezone})
                    </strong>{' '}
                    {t.booking.confirmedBodyMiddle} &ldquo;{values.bookTitle}&rdquo;.{' '}
                    {t.booking.confirmedBodySuffix} {values.email}.
                  </p>

                  <div className="mt-6 rounded-xl border border-[#0B1222]/8 bg-[#FBF9F5] p-5 text-sm text-[#334155] dark:border-[#FBF9F5]/12 dark:bg-[#0B1424] dark:text-[#CBD5E1]">
                    <p>
                      <strong className="text-[#0B1222] dark:text-[#F5F1E8]">
                        {t.booking.focusLabel}
                      </strong>{' '}
                      {selectedTopic}
                    </p>
                    <p className="mt-1">
                      <strong className="text-[#0B1222] dark:text-[#F5F1E8]">
                        {t.booking.genreStageLabel}
                      </strong>{' '}
                      {values.genre} · {selectedStage}
                    </p>
                  </div>

                  <div className="mt-7 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => setConfirmed(false)}
                      className="inline-flex min-h-11 items-center justify-center rounded-xl border border-[#0B1222]/16 px-5 py-2.5 text-sm font-medium text-[#0B1222] hover:bg-[#F5F1E8] dark:border-[#FBF9F5]/18 dark:text-[#F5F1E8] dark:hover:bg-[#15223B]"
                    >
                      {t.booking.modifyButton}
                    </button>
                    <button
                      type="button"
                      onClick={() => navigate('/')}
                      className="inline-flex min-h-11 items-center justify-center rounded-xl bg-[#0B1222] px-5 py-2.5 text-sm font-medium text-[#FBF9F5] hover:bg-[#142038] dark:bg-[#D6B260] dark:text-[#0B1222] dark:hover:bg-[#e1c279]"
                    >
                      {t.booking.backHomeButton}
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-7">
                  <div>
                    <label className="block text-sm font-semibold text-[#0B1222] dark:text-[#F5F1E8]">
                      {t.booking.step1Label}
                    </label>
                    <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                      {t.booking.topics.map((topic, idx) => {
                        const active = values.topicIdx === idx;
                        return (
                          <button
                            key={topic}
                            type="button"
                            onClick={() => updateField('topicIdx', idx)}
                            className={`rounded-xl border px-3.5 py-3 text-start text-xs font-medium transition-colors sm:text-sm ${
                              active
                                ? 'border-[#0B1222] bg-[#0B1222] text-[#FBF9F5] dark:border-[#D6B260] dark:bg-[#D6B260] dark:text-[#0B1222]'
                                : 'border-[#0B1222]/12 bg-[#FBF9F5] text-[#0B1222] hover:border-[#0B1222]/30 dark:border-[#FBF9F5]/14 dark:bg-[#0B1424] dark:text-[#F5F1E8] dark:hover:border-[#D6B260]/50'
                            }`}
                          >
                            {topic}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-6 border-t border-[#0B1222]/8 dark:border-[#FBF9F5]/10 pt-6">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <span className="text-sm font-semibold text-[#0B1222] dark:text-[#F5F1E8]">
                          {t.booking.step2Label}
                        </span>
                        <select
                          aria-label="Select timezone"
                          value={values.timezone}
                          onChange={(e) => updateField('timezone', e.target.value)}
                          className="rounded-xl border border-[#0B1222]/14 bg-[#FBF9F5] px-3 py-1.5 text-xs font-medium text-[#0B1222] focus:border-[#9C7625] focus:outline-none dark:border-[#FBF9F5]/15 dark:bg-[#0B1424] dark:text-[#F5F1E8] dark:focus:border-[#D6B260]"
                        >
                          {timezoneChoices.map((tz) => (
                            <option key={tz} value={tz}>
                              {tz}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="mt-3 grid grid-cols-3 gap-2.5 sm:grid-cols-6">
                        {upcomingDays.map((day) => {
                          const active = values.date === day.value;
                          return (
                            <button
                              key={day.value}
                              type="button"
                              onClick={() => updateField('date', day.value)}
                              className={`flex flex-col items-center rounded-xl border px-2 py-2.5 text-center transition-colors ${
                                active
                                  ? 'border-[#0B1222] bg-[#0B1222] text-[#FBF9F5] dark:border-[#D6B260] dark:bg-[#D6B260] dark:text-[#0B1222]'
                                  : 'border-[#0B1222]/12 bg-[#FBF9F5] text-[#0B1222] hover:border-[#0B1222]/30 dark:border-[#FBF9F5]/14 dark:bg-[#0B1424] dark:text-[#F5F1E8] dark:hover:border-[#D6B260]/50'
                              }`}
                            >
                              <span className="text-[11px] uppercase tracking-wide opacity-80">
                                {day.label}
                              </span>
                              <span className="mt-0.5 text-xs font-semibold tabular-nums">
                                {day.sublabel}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                      {errors.date && (
                        <p className="mt-1.5 text-xs font-medium text-red-700 dark:text-red-400">
                          {errors.date}
                        </p>
                      )}
                    </div>

                    <div>
                      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-5">
                        {siteConfig.booking.timeSlots.map((slot) => {
                          const active = values.time === slot;
                          return (
                            <button
                              key={slot}
                              type="button"
                              onClick={() => updateField('time', slot)}
                              className={`rounded-xl border px-3 py-2.5 text-xs font-medium tabular-nums transition-colors ${
                                active
                                  ? 'border-[#9C7625] bg-[#9C7625] text-white dark:border-[#D6B260] dark:bg-[#D6B260] dark:text-[#0B1222]'
                                  : 'border-[#0B1222]/12 bg-white text-[#0B1222] hover:border-[#0B1222]/30 dark:border-[#FBF9F5]/14 dark:bg-[#0B1424] dark:text-[#F5F1E8] dark:hover:border-[#D6B260]/50'
                              }`}
                            >
                              {slot}
                            </button>
                          );
                        })}
                      </div>
                      {errors.time && (
                        <p className="mt-1.5 text-xs font-medium text-red-700 dark:text-red-400">
                          {errors.time}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="space-y-4 border-t border-[#0B1222]/8 dark:border-[#FBF9F5]/10 pt-6">
                    <p className="text-sm font-semibold text-[#0B1222] dark:text-[#F5F1E8]">
                      {t.booking.step3Label}
                    </p>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="booking-name"
                          className="block text-sm font-medium text-[#0B1222] dark:text-[#F5F1E8]"
                        >
                          {t.booking.nameLabel}
                        </label>
                        <input
                          id="booking-name"
                          type="text"
                          value={values.name}
                          onChange={(e) => updateField('name', e.target.value)}
                          placeholder={t.contact.form.namePlaceholder}
                          className="mt-1.5 block w-full rounded-xl border border-[#0B1222]/14 bg-[#FBF9F5] px-4 py-3 text-sm text-[#0B1222] placeholder:text-[#94A3B8] focus:border-[#9C7625] focus:bg-white focus:outline-none dark:border-[#FBF9F5]/15 dark:bg-[#0B1424] dark:text-[#F5F1E8] dark:placeholder:text-[#64748B] dark:focus:border-[#D6B260] dark:focus:bg-[#0D1729]"
                        />
                        {errors.name && (
                          <p className="mt-1 text-xs font-medium text-red-700 dark:text-red-400">
                            {errors.name}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="booking-email"
                          className="block text-sm font-medium text-[#0B1222] dark:text-[#F5F1E8]"
                        >
                          {t.booking.emailLabel}
                        </label>
                        <input
                          id="booking-email"
                          type="email"
                          value={values.email}
                          onChange={(e) => updateField('email', e.target.value)}
                          placeholder={t.contact.form.emailPlaceholder}
                          className="mt-1.5 block w-full rounded-xl border border-[#0B1222]/14 bg-[#FBF9F5] px-4 py-3 text-sm text-[#0B1222] placeholder:text-[#94A3B8] focus:border-[#9C7625] focus:bg-white focus:outline-none dark:border-[#FBF9F5]/15 dark:bg-[#0B1424] dark:text-[#F5F1E8] dark:placeholder:text-[#64748B] dark:focus:border-[#D6B260] dark:focus:bg-[#0D1729]"
                        />
                        {errors.email && (
                          <p className="mt-1 text-xs font-medium text-red-700 dark:text-red-400">
                            {errors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                      <div>
                        <label
                          htmlFor="booking-title"
                          className="block text-sm font-medium text-[#0B1222] dark:text-[#F5F1E8]"
                        >
                          {t.booking.bookTitleLabel}
                        </label>
                        <input
                          id="booking-title"
                          type="text"
                          value={values.bookTitle}
                          onChange={(e) => updateField('bookTitle', e.target.value)}
                          placeholder={t.contact.form.bookTitlePlaceholder}
                          className="mt-1.5 block w-full rounded-xl border border-[#0B1222]/14 bg-[#FBF9F5] px-4 py-3 text-sm text-[#0B1222] placeholder:text-[#94A3B8] focus:border-[#9C7625] focus:bg-white focus:outline-none dark:border-[#FBF9F5]/15 dark:bg-[#0B1424] dark:text-[#F5F1E8] dark:placeholder:text-[#64748B] dark:focus:border-[#D6B260] dark:focus:bg-[#0D1729]"
                        />
                        {errors.bookTitle && (
                          <p className="mt-1 text-xs font-medium text-red-700 dark:text-red-400">
                            {errors.bookTitle}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="booking-genre"
                          className="block text-sm font-medium text-[#0B1222] dark:text-[#F5F1E8]"
                        >
                          {t.booking.genreLabel}
                        </label>
                        <input
                          id="booking-genre"
                          type="text"
                          value={values.genre}
                          onChange={(e) => updateField('genre', e.target.value)}
                          placeholder={t.contact.form.genrePlaceholder}
                          className="mt-1.5 block w-full rounded-xl border border-[#0B1222]/14 bg-[#FBF9F5] px-4 py-3 text-sm text-[#0B1222] placeholder:text-[#94A3B8] focus:border-[#9C7625] focus:bg-white focus:outline-none dark:border-[#FBF9F5]/15 dark:bg-[#0B1424] dark:text-[#F5F1E8] dark:placeholder:text-[#64748B] dark:focus:border-[#D6B260] dark:focus:bg-[#0D1729]"
                        />
                        {errors.genre && (
                          <p className="mt-1 text-xs font-medium text-red-700 dark:text-red-400">
                            {errors.genre}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="booking-stage"
                          className="block text-sm font-medium text-[#0B1222] dark:text-[#F5F1E8]"
                        >
                          {t.booking.stageLabel}
                        </label>
                        <select
                          id="booking-stage"
                          value={values.stageIdx}
                          onChange={(e) => updateField('stageIdx', Number(e.target.value))}
                          className="mt-1.5 block w-full rounded-xl border border-[#0B1222]/14 bg-[#FBF9F5] px-3.5 py-3 text-sm text-[#0B1222] focus:border-[#9C7625] focus:bg-white focus:outline-none dark:border-[#FBF9F5]/15 dark:bg-[#0B1424] dark:text-[#F5F1E8] dark:focus:border-[#D6B260] dark:focus:bg-[#0D1729]"
                        >
                          {t.booking.stages.map((stageLabel, idx) => (
                            <option key={stageLabel} value={idx}>
                              {stageLabel}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="booking-notes"
                        className="block text-sm font-medium text-[#0B1222] dark:text-[#F5F1E8]"
                      >
                        {t.booking.notesLabel}
                      </label>
                      <textarea
                        id="booking-notes"
                        rows={3}
                        value={values.notes}
                        onChange={(e) => updateField('notes', e.target.value)}
                        placeholder={t.booking.notesPlaceholder}
                        className="mt-1.5 block w-full rounded-xl border border-[#0B1222]/14 bg-[#FBF9F5] px-4 py-3 text-sm text-[#0B1222] placeholder:text-[#94A3B8] focus:border-[#9C7625] focus:bg-white focus:outline-none dark:border-[#FBF9F5]/15 dark:bg-[#0B1424] dark:text-[#F5F1E8] dark:placeholder:text-[#64748B] dark:focus:border-[#D6B260] dark:focus:bg-[#0D1729]"
                      />
                    </div>
                  </div>

                  {submitError && (
                    <div
                      role="alert"
                      className="rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-800 dark:border-red-500/40 dark:bg-red-950/40 dark:text-red-200"
                    >
                      {submitError}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#0B1222] px-6 py-3.5 text-sm font-medium text-[#FBF9F5] shadow-sm transition-colors hover:bg-[#142038] disabled:cursor-not-allowed disabled:opacity-70 dark:bg-[#D6B260] dark:text-[#0B1222] dark:hover:bg-[#e1c279] sm:w-auto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9C7625]"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                        <span>Booking...</span>
                      </>
                    ) : (
                      <span>{t.booking.confirmButton}</span>
                    )}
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
