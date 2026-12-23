"use client";

import Image from "next/image";
import { useState } from "react";
import { assets } from "@/config/assets";
import { ContactIcon } from "./contact-icon";
import styles from "./contact-page.module.css";

const weekdays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const timeZones = ["Asia/Kolkata", "UTC", "Europe/London", "America/New_York", "Asia/Singapore"];
const times = Array.from({ length: 16 }, (_, index) => 10 * 60 + index * 30);

function dateKey(date: Date) {
  return date.toISOString().slice(0, 10);
}

function ordinal(day: number) {
  if (day >= 11 && day <= 13) return `${day}th`;
  return `${day}${({ 1: "st", 2: "nd", 3: "rd" } as Record<number, string>)[day % 10] ?? "th"}`;
}

function formatTime(minutes: number, use24Hours: boolean) {
  const hours = Math.floor(minutes / 60);
  const suffix = hours >= 12 ? "pm" : "am";
  return use24Hours
    ? `${String(hours).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`
    : `${hours % 12 || 12}:${String(minutes % 60).padStart(2, "0")}${suffix}`;
}

export function MeetingScheduler({ initialDate }: { initialDate: string }) {
  const today = new Date(`${initialDate}T00:00:00.000Z`);
  const [month, setMonth] = useState(
    () => new Date(Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), 1)),
  );
  const [selectedDate, setSelectedDate] = useState(initialDate);
  const [selectedTime, setSelectedTime] = useState<number | null>(null);
  const [use24Hours, setUse24Hours] = useState(false);
  const [timeZone, setTimeZone] = useState("Asia/Kolkata");

  const monthLabel = month.toLocaleDateString("en-GB", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
  const chosenDate = new Date(`${selectedDate}T00:00:00.000Z`);
  const firstWeekday = (month.getUTCDay() + 6) % 7;
  const numberOfDays = new Date(
    Date.UTC(month.getUTCFullYear(), month.getUTCMonth() + 1, 0),
  ).getUTCDate();
  const isFirstMonth =
    month.getUTCFullYear() === today.getUTCFullYear() &&
    month.getUTCMonth() === today.getUTCMonth();

  function moveMonth(direction: number) {
    setMonth(new Date(Date.UTC(month.getUTCFullYear(), month.getUTCMonth() + direction, 1)));
    setSelectedTime(null);
  }

  return (
    <div className={styles.scheduler} role="group" aria-label="Choose a 30-minute meeting time">
      <div className={styles.meetingDetails}>
        <div className={styles.schedulerLogo}>
          <Image src={assets.logo} alt="Decofice" width={32} height={32} />
        </div>
        <p className={styles.teamLabel}>Team decofice</p>
        <h2>30 Min Meeting</h2>
        <p className={styles.meetingDescription}>
          Connect with the team of architects to explore the possibilities of working together for
          your architecture and construction project
        </p>
        <div className={styles.meetingMetadata}>
          <p>
            <ContactIcon name="clock" />
            30m
          </p>
          <p>
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
              <path fill="#00832d" d="m16 9 6-4v14l-6-4Z" />
              <path fill="#0066da" d="M2 7h8v12H4a2 2 0 0 1-2-2Z" />
              <path fill="#00ac47" d="M10 7h7v12h-7Z" />
              <path fill="#ffba00" d="m2 7 5-5h8a2 2 0 0 1 2 2v3Z" />
            </svg>
            Google Meet
          </p>
          <label className={styles.timeZoneLabel}>
            <ContactIcon name="globe" />
            <span className="sr-only">Meeting timezone</span>
            <select value={timeZone} onChange={(event) => setTimeZone(event.target.value)}>
              {timeZones.map((zone) => (
                <option key={zone} value={zone}>
                  {zone}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      <div className={styles.calendar}>
        <div className={styles.monthNavigation}>
          <h3 aria-live="polite">{monthLabel}</h3>
          <div>
            <button
              type="button"
              onClick={() => moveMonth(-1)}
              disabled={isFirstMonth}
              aria-label="Previous month"
            >
              <ContactIcon name="previous" />
            </button>
            <button type="button" onClick={() => moveMonth(1)} aria-label="Next month">
              <ContactIcon name="next" />
            </button>
          </div>
        </div>
        <div className={styles.weekdays} aria-hidden="true">
          {weekdays.map((day) => (
            <span key={day}>{day}</span>
          ))}
        </div>
        <div
          className={styles.calendarDays}
          role="group"
          aria-label={`Choose a date in ${monthLabel}`}
        >
          {Array.from({ length: firstWeekday }, (_, index) => (
            <span key={`empty-${index}`} />
          ))}
          {Array.from({ length: numberOfDays }, (_, index) => {
            const day = index + 1;
            const date = new Date(Date.UTC(month.getUTCFullYear(), month.getUTCMonth(), day));
            const key = dateKey(date);
            return (
              <button
                key={key}
                type="button"
                disabled={key < initialDate}
                aria-pressed={key === selectedDate}
                aria-label={date.toLocaleDateString("en-GB", {
                  weekday: "long",
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                  timeZone: "UTC",
                })}
                aria-current={key === initialDate ? "date" : undefined}
                onClick={() => {
                  setSelectedDate(key);
                  setSelectedTime(null);
                }}
              >
                {day}
                {key === initialDate && <span className={styles.todayDot} aria-hidden="true" />}
              </button>
            );
          })}
        </div>
      </div>

      <div className={styles.timePanel}>
        <div className={styles.timeHeading}>
          <h3>
            {chosenDate.toLocaleDateString("en-GB", { weekday: "short", timeZone: "UTC" })}{" "}
            <span>{ordinal(chosenDate.getUTCDate())}</span>
          </h3>
          <div className={styles.timeFormat} role="group" aria-label="Time format">
            <button type="button" aria-pressed={!use24Hours} onClick={() => setUse24Hours(false)}>
              12h
            </button>
            <button type="button" aria-pressed={use24Hours} onClick={() => setUse24Hours(true)}>
              24h
            </button>
          </div>
        </div>
        <div className={styles.timeSlots} role="group" aria-label="Choose a meeting time">
          {times.map((time) => (
            <button
              key={time}
              type="button"
              aria-pressed={selectedTime === time}
              onClick={() => setSelectedTime(time)}
            >
              {formatTime(time, use24Hours)}
            </button>
          ))}
        </div>
        {selectedTime !== null && (
          <p className={styles.selectedTime} role="status">
            Selected:{" "}
            {chosenDate.toLocaleDateString("en-GB", {
              day: "numeric",
              month: "short",
              timeZone: "UTC",
            })}
            , {formatTime(selectedTime, use24Hours)} · {timeZone}
          </p>
        )}
      </div>
    </div>
  );
}
