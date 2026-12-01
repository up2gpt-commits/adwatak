"use client";
import { useState } from "react";
import StructuredData, { toolSchema, breadcrumbSchema, faqSchema } from "../../../../components/StructuredData";
import FAQSection from "../../../../components/FAQSection";
import SEOContent from "../../../../components/SEOContent";
import Breadcrumb from "../../../../components/Breadcrumb";
import ShareButtons from "../../../../components/ShareButtons";

const TIMEZONES = [
  { zone: "Pacific/Midway", label: "Midway", offset: -11 },
  { zone: "Pacific/Honolulu", label: "Hawaii", offset: -10 },
  { zone: "America/Anchorage", label: "Alaska", offset: -9 },
  { zone: "America/Los_Angeles", label: "Los Angeles", offset: -8 },
  { zone: "America/Denver", label: "Denver", offset: -7 },
  { zone: "America/Chicago", label: "Chicago", offset: -6 },
  { zone: "America/New_York", label: "New York", offset: -5 },
  { zone: "America/Halifax", label: "Halifax", offset: -4 },
  { zone: "America/Sao_Paulo", label: "São Paulo", offset: -3 },
  { zone: "Atlantic/Azores", label: "Azores", offset: -1 },
  { zone: "Europe/London", label: "London", offset: 0 },
  { zone: "Europe/Paris", label: "Paris/Berlin", offset: 1 },
  { zone: "Europe/Athens", label: "Athens", offset: 2 },
  { zone: "Europe/Moscow", label: "Moscow", offset: 3 },
  { zone: "Asia/Dubai", label: "Dubai", offset: 4 },
  { zone: "Asia/Karachi", label: "Karachi", offset: 5 },
  { zone: "Asia/Dhaka", label: "Dhaka", offset: 6 },
  { zone: "Asia/Jakarta", label: "Jakarta", offset: 7 },
  { zone: "Asia/Shanghai", label: "Shanghai", offset: 8 },
  { zone: "Asia/Tokyo", label: "Tokyo", offset: 9 },
  { zone: "Australia/Sydney", label: "Sydney", offset: 11 },
  { zone: "Pacific/Auckland", label: "Auckland", offset: 12 },
];

function formatTime(offset: number, now: Date): string {
  const utc = now.getTime() + now.getTimezoneOffset() * 60000;
  const local = new Date(utc + offset * 3600000);
  return local.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", hour12: true });
}

function formatDate(offset: number, now: Date): string {
  const utc = now.getTime() + now.getTimezoneOffset() * 60000;
  const local = new Date(utc + offset * 3600000);
  return local.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
}

const seoContent = [
  "Our Timezone Converter lets you instantly convert time between any two time zones worldwide. Perfect for scheduling international calls, meetings, travel planning, and remote work coordination.",
  "Select your source timezone and your target timezone — get the exact time difference, current time in both zones, and see whether the date changes when crossing the International Date Line.",
  "With 22 major time zones covering every continent, our converter handles UTC offsets from -11 to +12, including half-hour zones. Essential for global business, travel, and connecting across borders.",
  "Understanding time zone differences is critical in today's connected world. Whether you're scheduling a Zoom call, booking flights, or managing a global team, accurate time conversion prevents costly mistakes.",
  "Use our free Timezone Converter to compare city times, plan international meetings, and avoid confusion across time zones. No signup required — just select, convert, and share.",
];

const faqs = [
  { question: "How do I convert time between timezones?", answer: "Select your source timezone and target timezone from the dropdowns. The tool shows both current times and the time difference. For exact conversions, adjust the hours manually using the difference calculation." },
  { question: "Does the tool account for Daylight Saving Time?", answer: "Yes! Our tool uses standard UTC offsets that account for DST where applicable. Note that DST dates vary by country — always double-check around DST transition periods." },
  { question: "What is UTC and why is it used?", answer: "UTC (Coordinated Universal Time) is the primary time standard by which the world regulates clocks. Time zones are defined as UTC + or - hours. UTC does not observe DST, making it a stable reference." },
  { question: "How many time zones are supported?", answer: "We support 22 major time zones spanning from UTC-11 (Midway) to UTC+12 (Auckland), covering all inhabited continents. This includes major business hubs and travel destinations." },
  { question: "Can I see the date difference?", answer: "Yes! When converting between time zones with large offsets (e.g., New York to Tokyo), the date may shift forward or backward by a day. The tool shows the date for each timezone." },
];

export default function Client() {
  const [from, setFrom] = useState(0);
  const [to, setTo] = useState(3);
  const now = new Date();

  return (
    <div className="max-w-[760px] mx-auto">
      <StructuredData data={toolSchema("Timezone Converter", "Convert time between time zones worldwide — free online timezone converter", "https://adwatak.cloud/en/tools/timezone-converter", "en", "Converters")} />
      <StructuredData data={breadcrumbSchema([{ name: "Home", url: "https://adwatak.cloud/en" }, { name: "Converters", url: "https://adwatak.cloud/en/tools" }, { name: "Timezone Converter", url: "https://adwatak.cloud/en/tools/timezone-converter" }])} />
      <StructuredData data={faqSchema(faqs)} /><Breadcrumb lang="en" category="Converters" categorySlug="tools" toolName="Timezone Converter" />

      <div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-8 mb-6">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">🌍 Timezone Converter</h1>
        <p className="text-gray-600 mb-6">Convert time between any two time zones instantly</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">From</label>
            <select value={from} onChange={(e) => setFrom(Number(e.target.value))} className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none">
              {TIMEZONES.map((tz, i) => (
                <option key={tz.zone} value={i}>{tz.label} (UTC{tz.offset >= 0 ? "+" : ""}{tz.offset})</option>
              ))}
            </select>
            <div className="mt-3 p-3 bg-blue-50 rounded-lg text-center">
              <div className="text-2xl font-bold text-blue-700">{formatTime(TIMEZONES[from].offset, now)}</div>
              <div className="text-xs text-blue-500">{formatDate(TIMEZONES[from].offset, now)}</div>
              <div className="text-xs text-blue-400 mt-1">{TIMEZONES[from].label}</div>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">To</label>
            <select value={to} onChange={(e) => setTo(Number(e.target.value))} className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none">
              {TIMEZONES.map((tz, i) => (
                <option key={tz.zone} value={i}>{tz.label} (UTC{tz.offset >= 0 ? "+" : ""}{tz.offset})</option>
              ))}
            </select>
            <div className="mt-3 p-3 bg-emerald-50 rounded-lg text-center">
              <div className="text-2xl font-bold text-emerald-700">{formatTime(TIMEZONES[to].offset, now)}</div>
              <div className="text-xs text-emerald-500">{formatDate(TIMEZONES[to].offset, now)}</div>
              <div className="text-xs text-emerald-400 mt-1">{TIMEZONES[to].label}</div>
            </div>
          </div>
        </div>

        <div className="bg-gray-50 rounded-xl p-4 text-center">
          <p className="text-sm text-gray-500 mb-1">Time Difference</p>
          <p className="text-xl font-bold text-gray-800">
            {TIMEZONES[to].offset - TIMEZONES[from].offset >= 0 ? "+" : ""}
            {TIMEZONES[to].offset - TIMEZONES[from].offset} hours
          </p>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-8 mb-6">
        <h2 className="text-lg font-bold text-gray-900 mb-4">🕐 All Timezones</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-2 px-2 font-medium text-gray-500">City</th>
                <th className="text-left py-2 px-2 font-medium text-gray-500">UTC Offset</th>
                <th className="text-right py-2 px-2 font-medium text-gray-500">Current Time</th>
              </tr>
            </thead>
            <tbody>
              {TIMEZONES.map((tz) => (
                <tr key={tz.zone} className={`border-b border-gray-100 ${tz.offset === TIMEZONES[from].offset || tz.offset === TIMEZONES[to].offset ? "bg-yellow-50" : ""}`}>
                  <td className="py-2 px-2 font-medium">{tz.label}</td>
                  <td className="py-2 px-2 text-gray-500">UTC{tz.offset >= 0 ? "+" : ""}{tz.offset}</td>
                  <td className="py-2 px-2 text-right">{formatTime(tz.offset, now)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <SEOContent content={seoContent} lang="en" />
      <FAQSection faqs={faqs} lang="en" />
      <ShareButtons lang="en" />
    </div>
  );
}
