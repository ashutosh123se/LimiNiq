"use client";

import { useState, useMemo } from "react";
import {
  Calendar as CalendarIcon,
  Clock,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Globe2,
  Video,
  ArrowRight,
  Sparkles,
  ShieldCheck,
  User,
  Mail,
  FileText,
  RotateCcw,
} from "lucide-react";

interface TimeSlot {
  time: string;
  label: string;
}

const TIMEZONES = [
  { label: "US Eastern (EST / EDT)", value: "EST" },
  { label: "UK / London (GMT / BST)", value: "GMT" },
  { label: "Gulf / Dubai (GST)", value: "GST" },
  { label: "India (IST)", value: "IST" },
  { label: "Central Europe (CET)", value: "CET" },
  { label: "US Pacific (PST / PDT)", value: "PST" },
];

const BASE_SLOTS = [
  "10:00 AM",
  "11:30 AM",
  "02:00 PM",
  "03:30 PM",
  "05:00 PM",
  "06:30 PM",
  "08:00 PM",
];

export function InteractiveScheduler() {
  const today = useMemo(() => {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    return d;
  }, []);

  // Default to tomorrow or next Monday if today is weekend
  const defaultDate = useMemo(() => {
    const d = new Date(today);
    d.setDate(d.getDate() + 1);
    while (d.getDay() === 0 || d.getDay() === 6) {
      d.setDate(d.getDate() + 1);
    }
    return d;
  }, [today]);

  const [currentMonth, setCurrentMonth] = useState<Date>(() => new Date(today.getFullYear(), today.getMonth(), 1));
  const [selectedDate, setSelectedDate] = useState<Date>(defaultDate);
  const [selectedSlot, setSelectedSlot] = useState<string>("11:30 AM");
  const [timezone, setTimezone] = useState<string>("EST");

  // Step state: "picker" -> "details" -> "success"
  const [step, setStep] = useState<"picker" | "details" | "success">("picker");

  // Client Details Form State
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  // Month navigation
  const nextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1));
  };

  const prevMonth = () => {
    const prev = new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1);
    if (prev >= new Date(today.getFullYear(), today.getMonth(), 1)) {
      setCurrentMonth(prev);
    }
  };

  // Generate calendar days for the current month
  const calendarDays = useMemo(() => {
    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();

    const firstDayIndex = new Date(year, month, 1).getDay(); // 0 is Sunday
    const totalDays = new Date(year, month + 1, 0).getDate();

    const days: ({ day: number; date: Date; isCurrentMonth: boolean; isPast: boolean; isWeekend: boolean } | null)[] = [];

    // Empty padding cells before first day of month
    for (let i = 0; i < firstDayIndex; i++) {
      days.push(null);
    }

    for (let d = 1; d <= totalDays; d++) {
      const dateObj = new Date(year, month, d);
      dateObj.setHours(0, 0, 0, 0);
      const isPast = dateObj < today;
      const isWeekend = dateObj.getDay() === 0 || dateObj.getDay() === 6;

      days.push({
        day: d,
        date: dateObj,
        isCurrentMonth: true,
        isPast,
        isWeekend,
      });
    }

    return days;
  }, [currentMonth, today]);

  const isSameDate = (a: Date, b: Date) => {
    return (
      a.getFullYear() === b.getFullYear() &&
      a.getMonth() === b.getMonth() &&
      a.getDate() === b.getDate()
    );
  };

  const formattedSelectedDate = useMemo(() => {
    return selectedDate.toLocaleDateString("en-US", {
      weekday: "long",
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  }, [selectedDate]);

  const monthYearLabel = currentMonth.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });

  const handleSubmitBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) {
      setErrorMsg("Please provide your name and email address.");
      return;
    }

    setIsSubmitting(true);
    setErrorMsg("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          service: "30-Min Technical Discovery Session",
          budget: "Discovery Booking",
          message: `Scheduled 30-Minute Video Session:\nDate: ${formattedSelectedDate}\nTime: ${selectedSlot} (${timezone})\n\nProject Scope & Discussion Points:\n${notes.trim() || "No additional notes provided."}`,
          source: "interactive_calendar",
          page_url: typeof window !== "undefined" ? window.location.href : "",
        }),
      });

      if (res.ok) {
        setStep("success");
      } else {
        const errorData = await res.json().catch(() => ({}));
        setErrorMsg(errorData.error || "Failed to dispatch meeting request. Please try again or message via WhatsApp.");
      }
    } catch {
      setErrorMsg("Network error. Please try again or email us directly at hello@liminiq.com.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const googleCalendarUrl = useMemo(() => {
    const title = encodeURIComponent("LIMINIQ Technical Discovery Session");
    const details = encodeURIComponent(
      `30-minute technical architecture and project discovery session with LIMINIQ lead engineers.\n\nDate: ${formattedSelectedDate}\nTime: ${selectedSlot} (${timezone})\nClient: ${name} (${email})\nGoogle Meet link will be delivered via email.`
    );
    const location = encodeURIComponent("Google Meet (Video Conference)");
    return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&details=${details}&location=${location}`;
  }, [formattedSelectedDate, selectedSlot, timezone, name, email]);

  return (
    <div className="glass-card-premium rounded-2xl p-5 sm:p-7 text-left">
      {/* Header Info */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[var(--border-subtle)] pb-5 mb-6">
        <div>
          <span className="pill-badge mb-2 inline-flex !text-[11px]">
            <Video size={12} className="text-[var(--signal)]" /> Google Meet / Zoom Video
          </span>
          <h2 className="font-heading text-xl sm:text-2xl font-bold text-text-primary">
            Interactive Technical Discovery
          </h2>
          <p className="mt-1 text-xs text-text-muted">
            30 minutes · 1-on-1 with Lead Technical Architect · 100% Confidential
          </p>
        </div>

        {/* Timezone Switcher */}
        <div className="flex items-center gap-2 self-start sm:self-auto rounded-xl border border-[var(--border-subtle)] bg-bg-elevated px-3 py-1.5 shadow-2xs">
          <Globe2 size={13} className="text-[var(--signal)] shrink-0" />
          <select
            value={timezone}
            onChange={(e) => setTimezone(e.target.value)}
            className="bg-transparent text-xs font-semibold text-text-primary focus:outline-none cursor-pointer"
          >
            {TIMEZONES.map((tz) => (
              <option key={tz.value} value={tz.value} className="bg-slate-900 text-white">
                {tz.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {step === "picker" && (
        <div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Calendar Date Picker Column (7 cols) */}
            <div className="lg:col-span-7 rounded-xl border border-[var(--border-subtle)] bg-bg-elevated p-4 sm:p-5">
              {/* Month Navigation */}
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-heading text-sm font-bold text-text-primary flex items-center gap-2">
                  <CalendarIcon size={15} className="text-[var(--accent)]" /> {monthYearLabel}
                </h3>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={prevMonth}
                    disabled={currentMonth <= new Date(today.getFullYear(), today.getMonth(), 1)}
                    className="p-1 rounded-lg text-text-muted hover:text-text-primary hover:bg-bg-secondary disabled:opacity-30 disabled:pointer-events-none transition-colors"
                    aria-label="Previous Month"
                  >
                    <ChevronLeft size={16} />
                  </button>
                  <button
                    type="button"
                    onClick={nextMonth}
                    className="p-1 rounded-lg text-text-muted hover:text-text-primary hover:bg-bg-secondary transition-colors"
                    aria-label="Next Month"
                  >
                    <ChevronRight size={16} />
                  </button>
                </div>
              </div>

              {/* Day Names Header */}
              <div className="grid grid-cols-7 gap-1 text-center font-mono text-[11px] font-semibold text-text-muted mb-2">
                <span>Su</span>
                <span>Mo</span>
                <span>Tu</span>
                <span>We</span>
                <span>Th</span>
                <span>Fr</span>
                <span>Sa</span>
              </div>

              {/* Days Grid */}
              <div className="grid grid-cols-7 gap-1.5 text-center">
                {calendarDays.map((item, idx) => {
                  if (!item) {
                    return <div key={`empty-${idx}`} className="h-8 w-full" />;
                  }

                  const selected = isSameDate(item.date, selectedDate);
                  const disabled = item.isPast || item.isWeekend;

                  return (
                    <button
                      key={`day-${item.day}`}
                      type="button"
                      disabled={disabled}
                      onClick={() => setSelectedDate(item.date)}
                      className={`h-9 w-full rounded-xl text-xs font-semibold transition-all flex items-center justify-center ${
                        selected
                          ? "bg-[var(--accent)] text-white shadow-md shadow-[var(--accent)]/30 scale-105"
                          : disabled
                            ? "text-text-muted/30 cursor-not-allowed bg-transparent"
                            : "text-text-secondary hover:text-text-primary hover:bg-bg-secondary/90 hover:border-slate-300 border border-transparent"
                      }`}
                    >
                      {item.day}
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between text-[11px] text-text-muted">
                <span>Weekdays (Mon–Fri) available for live engineering sessions</span>
                <span className="font-mono text-emerald-400 flex items-center gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" /> Live Slots
                </span>
              </div>
            </div>

            {/* Time Slots Column (5 cols) */}
            <div className="lg:col-span-5 flex flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-bg-elevated p-4 sm:p-5">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-heading text-sm font-bold text-text-primary flex items-center gap-1.5">
                    <Clock size={15} className="text-[var(--signal)]" /> Available Times
                  </h3>
                  <span className="font-mono text-[11px] text-[var(--accent)] font-semibold">{timezone}</span>
                </div>
                <p className="text-xs text-text-muted mb-4">
                  Showing available 30-min architect slots for{" "}
                  <strong className="text-text-primary">{selectedDate.toLocaleDateString("en-US", { month: "short", day: "numeric" })}</strong>:
                </p>

                {/* Slots Grid */}
                <div className="grid grid-cols-2 gap-2">
                  {BASE_SLOTS.map((slot) => {
                    const active = selectedSlot === slot;
                    return (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setSelectedSlot(slot)}
                        className={`rounded-xl px-3 py-2.5 text-xs font-mono font-bold transition-all border text-center ${
                          active
                            ? "border-[var(--signal)] bg-[var(--signal)]/15 text-[var(--signal)] shadow-sm"
                            : "border-[var(--border-subtle)] bg-bg-secondary/40 text-text-secondary hover:text-text-primary hover:border-slate-300"
                        }`}
                      >
                        {slot}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Next Step CTA */}
              <div className="mt-6 pt-4 border-t border-[var(--border-subtle)]">
                <button
                  type="button"
                  onClick={() => setStep("details")}
                  className="btn-primary w-full justify-center !py-3 !text-sm"
                >
                  Confirm Time &amp; Add Details <ArrowRight size={15} />
                </button>
                <p className="mt-2 text-center text-[11px] text-text-muted">
                  Selected: {selectedDate.toLocaleDateString("en-US", { month: "short", day: "numeric" })} at {selectedSlot} ({timezone})
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {step === "details" && (
        <form onSubmit={handleSubmitBooking} className="space-y-5">
          <div className="rounded-xl border border-[var(--border-subtle)] bg-bg-secondary/60 p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div>
              <span className="text-[11px] font-mono uppercase tracking-wider text-text-muted block">Selected Slot</span>
              <span className="text-sm sm:text-base font-bold text-text-primary font-heading">
                {formattedSelectedDate} at {selectedSlot} ({timezone})
              </span>
            </div>
            <button
              type="button"
              onClick={() => setStep("picker")}
              className="text-xs text-[var(--accent)] hover:underline inline-flex items-center gap-1 font-semibold"
            >
              <RotateCcw size={12} /> Change date or time
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-text-secondary mb-1.5 flex items-center gap-1.5">
                <User size={13} className="text-text-muted" /> Your Name *
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Alex Morgan"
                className="w-full rounded-xl border border-[var(--border-subtle)] bg-bg-elevated px-3.5 py-2.5 text-sm text-text-primary placeholder:text-text-muted focus:border-[var(--accent)] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-text-secondary mb-1.5 flex items-center gap-1.5">
                <Mail size={13} className="text-text-muted" /> Work Email * (for Google Meet invite)
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="alex@company.com"
                className="w-full rounded-xl border border-[var(--border-subtle)] bg-bg-elevated px-3.5 py-2.5 text-sm text-text-primary placeholder:text-text-muted focus:border-[var(--accent)] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-text-secondary mb-1.5 flex items-center gap-1.5">
              <FileText size={13} className="text-text-muted" /> What are you looking to build? (Optional)
            </label>
            <textarea
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="E.g., Multi-tenant SaaS platform, AI agent workflow, Next.js frontend rebuild, timeline expectations..."
              className="w-full rounded-xl border border-[var(--border-subtle)] bg-bg-elevated p-3.5 text-sm text-text-primary placeholder:text-text-muted focus:border-[var(--accent)] focus:outline-none resize-none"
            />
          </div>

          {errorMsg && (
            <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 p-3 text-xs text-rose-300">
              {errorMsg}
            </div>
          )}

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
            <span className="text-xs text-text-muted flex items-center gap-1.5">
              <ShieldCheck size={14} className="text-[var(--signal)] shrink-0" /> Mutual NDA protected · Zero sales spam
            </span>
            <div className="flex items-center gap-3 w-full sm:w-auto">
              <button
                type="button"
                onClick={() => setStep("picker")}
                className="btn-secondary !text-xs !py-3 flex-1 sm:flex-none justify-center"
              >
                Back
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-primary !text-xs !py-3 flex-1 sm:flex-none justify-center disabled:opacity-50"
              >
                {isSubmitting ? "Locking In Time Slot..." : "Confirm 30-Min Discovery"}
                <Sparkles size={14} />
              </button>
            </div>
          </div>
        </form>
      )}

      {step === "success" && (
        <div className="text-center py-6">
          <span className="flex h-14 w-14 mx-auto items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-400 mb-4 ring-1 ring-emerald-500/30">
            <CheckCircle2 size={32} />
          </span>
          <h3 className="font-heading text-xl sm:text-2xl font-bold text-text-primary">
            Discovery Session Confirmed!
          </h3>
          <p className="mt-2 text-sm text-text-secondary max-w-md mx-auto">
            We have reserved your slot for <strong>{formattedSelectedDate}</strong> at{" "}
            <strong>{selectedSlot} ({timezone})</strong>.
          </p>

          <div className="my-6 max-w-md mx-auto rounded-2xl border border-[var(--border-subtle)] bg-bg-elevated p-4 text-left space-y-2 text-xs text-text-secondary">
            <div className="flex items-center justify-between">
              <span className="text-text-muted">Attendee:</span>
              <span className="font-semibold text-text-primary">{name} ({email})</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-text-muted">Platform:</span>
              <span className="font-semibold text-text-primary flex items-center gap-1">
                <Video size={13} className="text-[var(--signal)]" /> Google Meet Video
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-text-muted">Direct Host:</span>
              <span className="font-semibold text-text-primary">Lead Systems Architect, LIMINIQ</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href={googleCalendarUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary justify-center w-full sm:w-auto text-xs"
            >
              <CalendarIcon size={14} /> Add to Google Calendar
            </a>
            <button
              type="button"
              onClick={() => {
                setStep("picker");
                setName("");
                setEmail("");
                setNotes("");
              }}
              className="btn-secondary justify-center w-full sm:w-auto text-xs"
            >
              Schedule Another Call
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
