"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { MouseEvent } from "react";
import Link from "next/link";
import { Calendar, Clock, Video, Users, ArrowUpRight } from "lucide-react";
import { getWhatsAppUrl } from "@/data/properties";

interface ViewingSlotPickerProps {
  propertyTitle: string;
  postcodeArea: string;
  street: string;
}

const SLOTS = [
  "Morning (9:30 AM – 12:00 PM)",
  "Afternoon (1:00 PM – 5:00 PM)",
];

const viewingDateFormatter = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Europe/London",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

function currentViewingDate() {
  const parts = Object.fromEntries(
    viewingDateFormatter.formatToParts(new Date()).map(({ type, value }) => [type, value])
  );
  return `${parts.year}-${parts.month}-${parts.day}`;
}

function isPastDate(date: string, minimum: string) {
  return Boolean(date && minimum) && Number(date.replaceAll("-", "")) < Number(minimum.replaceAll("-", ""));
}

export function ViewingSlotPicker({
  propertyTitle,
  postcodeArea,
  street,
}: ViewingSlotPickerProps) {
  const [viewingMode, setViewingMode] = useState<"in-person" | "video">(
    "in-person"
  );
  const errorId = useId();
  const dateInput = useRef<HTMLInputElement>(null);
  const [preferredDate, setPreferredDate] = useState("");
  const [minimumDate, setMinimumDate] = useState("");
  const [incompleteDate, setIncompleteDate] = useState(false);
  const [slot, setSlot] = useState(SLOTS[0]);

  useEffect(() => {
    const refreshDate = () => setMinimumDate(currentViewingDate());
    refreshDate();
    const interval = window.setInterval(refreshDate, 60_000);
    window.addEventListener("focus", refreshDate);
    return () => {
      window.clearInterval(interval);
      window.removeEventListener("focus", refreshDate);
    };
  }, []);

  const weekday = new Date(preferredDate).getUTCDay();
  const dateError = incompleteDate
    ? "Enter a complete date."
    : isPastDate(preferredDate, minimumDate) ? "Choose today or a later date."
    : weekday === 0 || weekday === 6 ? "Choose a weekday. We are closed on weekends." : "";

  const checkRequestDate = (event: MouseEvent<HTMLAnchorElement>) => {
    const today = currentViewingDate();
    const hasIncompleteDate = dateInput.current?.validity.badInput ?? false;
    setMinimumDate(today);
    setIncompleteDate(hasIncompleteDate);
    if (dateError || hasIncompleteDate || isPastDate(preferredDate, today)) {
      event.preventDefault();
      dateInput.current?.focus();
    }
  };

  const slotMessage = `Hello Nest Lettings, I would like to book a ${
    viewingMode === "in-person" ? "In-Person Viewing" : "Live Video Tour"
  } for ${propertyTitle} (${postcodeArea} · ${street}). Preferred date: ${
    preferredDate || "Next available"
  }, Time: ${slot}.`;

  return (
    <div className="bg-[#FFF8EE] rounded-2xl border border-navy/[0.07] p-4 space-y-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#0C2338]">
          Book a Viewing Slot
        </p>
        <div className="inline-flex rounded-lg bg-white border border-navy/[0.07] p-0.5 text-[11px] font-semibold">
          <button
            type="button"
            onClick={() => setViewingMode("in-person")}
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md transition-colors ${
              viewingMode === "in-person"
                ? "bg-[#0C2338] text-white"
                : "text-[#0C2338]/70"
            }`}
          >
            <Users className="w-3 h-3" />
            <span>In-Person</span>
          </button>
          <button
            type="button"
            onClick={() => setViewingMode("video")}
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md transition-colors ${
              viewingMode === "video"
                ? "bg-[#0C2338] text-white"
                : "text-[#0C2338]/70"
            }`}
          >
            <Video className="w-3 h-3" />
            <span>Video Tour</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-2.5">
        <div>
          <label className="block">
            <span className="text-[11px] text-[#0C2338]/70 font-medium flex items-center gap-1 mb-1">
              <Calendar className="w-3 h-3 text-[#C49354]" />
              Preferred Date
            </span>
            <input
              ref={dateInput}
              type="date"
              min={minimumDate || undefined}
              value={preferredDate}
              aria-invalid={Boolean(dateError) || undefined}
              aria-describedby={dateError ? errorId : undefined}
              onChange={(event) => {
                setMinimumDate(currentViewingDate());
                setPreferredDate(event.currentTarget.value);
                setIncompleteDate(event.currentTarget.validity.badInput);
              }}
              className="block w-full min-w-0 rounded-xl border border-navy/[0.07] bg-white px-3 py-2 text-xs font-medium text-navy focus:border-gold focus:outline-none aria-[invalid=true]:border-[#9B2C2C]"
            />
          </label>
          <span id={errorId} aria-live="polite" className="mt-1 block min-h-4 text-xs text-[#9B2C2C]">
            {dateError}
          </span>
        </div>

        <label className="block">
          <span className="text-[11px] text-[#0C2338]/70 font-medium flex items-center gap-1 mb-1">
            <Clock className="w-3 h-3 text-[#C49354]" />
            Preferred Window
          </span>
          <select
            value={slot}
            onChange={(e) => setSlot(e.target.value)}
            className="w-full rounded-xl border border-navy/[0.07] bg-white px-3 py-2 text-xs font-medium text-[#0C2338] focus:outline-none focus:border-[#C49354]"
          >
            {SLOTS.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="space-y-2 pt-1">
        <a
          href={dateError ? undefined : getWhatsAppUrl(slotMessage)}
          aria-disabled={Boolean(dateError) || undefined}
          onClick={checkRequestDate}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#C49354] text-white text-xs font-semibold hover:bg-[#C49354] transition-colors aria-disabled:cursor-not-allowed aria-disabled:opacity-55"
        >
          <span>Request This Slot on WhatsApp</span>
          <ArrowUpRight className="w-4 h-4" />
        </a>

        <Link
          href={dateError ? "#" : `/contact-us?type=viewing&property=${encodeURIComponent(
            `${propertyTitle} (${postcodeArea} · ${street}) — ${
              viewingMode === "in-person" ? "In-Person" : "Video Tour"
            }, ${preferredDate || "Flexible date"}, ${slot}`
          )}`}
          aria-disabled={Boolean(dateError) || undefined}
          onClick={checkRequestDate}
          className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#0C2338] text-white text-xs font-semibold hover:bg-[#173652] transition-colors aria-disabled:cursor-not-allowed aria-disabled:opacity-55"
        >
          <span>Or Send Slot via Enquiry Form</span>
          <ArrowUpRight className="w-4 h-4 text-[#C49354]" />
        </Link>
      </div>
    </div>
  );
}
