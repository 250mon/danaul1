"use client";

import Map from "@/app/ui/map";
import InternationalPatients from "@/app/ui/InternationalPatients";
import { CLINIC_INFO, CLINIC_INFO_EN } from "@/app/lib/clinic-info";
import { NAVER_BOOKING_URL } from "@/app/lib/data";
import { trackEvent } from "@/app/lib/analytics";

const card = "bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden p-6 md:p-8";
const cardTitle = "text-2xl font-bold text-slate-800 mb-6";

export default function ContactEn() {
  const { hours } = CLINIC_INFO;
  const row = "flex justify-between items-center py-2";
  return (
    <main id="main" className="min-h-screen bg-slate-50 pt-24 md:pt-32 pb-20">
      <div className="relative z-10 px-4 lg:px-8">
        <div className="text-center mb-12 md:mb-16 max-w-3xl mx-auto">
          <span className="inline-block py-1 px-3 rounded-full bg-blue-50 text-primary font-bold text-sm mb-4 tracking-wider uppercase border border-blue-100">
            Contact us
          </span>
          <h1 className="text-3xl md:text-5xl font-bold text-slate-800 mb-6 leading-tight">
            Hours <span className="text-slate-300">/</span> Directions
          </h1>
          <p className="text-slate-600 text-lg md:text-xl leading-relaxed">
            {CLINIC_INFO_EN.name} is always open to you.<br className="hidden md:block" />
            Please visit with peace of mind.
          </p>
        </div>

        <div className="w-full max-w-7xl mx-auto grid md:grid-cols-2 gap-8 items-start">
          <div className="space-y-6">
            <div className={card}>
              <h2 className={cardTitle}>Clinic information</h2>
              <div className="space-y-6">
                <div>
                  <h3 className="font-bold text-slate-800 mb-1">Address</h3>
                  <p className="text-slate-600 leading-relaxed">
                    {CLINIC_INFO_EN.address.full}
                    <span lang="ko" className="block text-sm text-slate-500 mt-1">
                      {CLINIC_INFO.address.full} ({CLINIC_INFO.name})
                    </span>
                    <span className="block text-sm text-slate-500 mt-1">Postal code: {CLINIC_INFO.address.postalCode}</span>
                  </p>
                </div>
                <div className="w-full h-px bg-slate-100" />
                <div>
                  <h3 className="font-bold text-slate-800 mb-2">Phone and booking</h3>
                  <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                    <a
                      href={`tel:${CLINIC_INFO_EN.phoneInternational}`}
                      onClick={() => trackEvent("tel_click", { location: "contact_en" })}
                      className="text-2xl font-bold text-primary hover:text-blue-700 transition-colors"
                    >
                      {CLINIC_INFO_EN.phoneInternational}
                    </a>
                    <a
                      href={NAVER_BOOKING_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackEvent("booking_click", { location: "contact_en" })}
                      className="inline-flex items-center justify-center px-4 py-2 bg-[#03C75A] text-white rounded-lg font-bold text-sm hover:bg-[#02b351] transition-all shadow-md"
                    >
                      <span>N</span>
                      <span className="ml-1">Naver Booking</span>
                    </a>
                  </div>
                  <p className="text-sm text-slate-500 mt-2">{CLINIC_INFO.phone} when calling within Korea.</p>
                </div>
              </div>
            </div>

            <div className={card}>
              <h2 className={cardTitle}>Opening hours</h2>
              <div className="text-sm md:text-base">
                <div className={row}>
                  <span className="font-bold text-slate-600">Weekdays</span>
                  <span className="font-medium text-slate-800 tracking-tight">{hours.weekday}</span>
                </div>
                <div className={row}>
                  <span className="font-bold text-slate-600">Saturday</span>
                  <span className="font-medium text-slate-800 tracking-tight">{hours.saturday}</span>
                </div>
                <div className={`${row} border-b border-slate-200`}>
                  <span className="font-bold text-slate-600">Lunch break</span>
                  <span className="font-medium text-slate-800 tracking-tight">{hours.lunch}</span>
                </div>
                <div className={`${row} border-b border-slate-200`}>
                  <span className="font-bold text-blue-500">Tuesday evening clinic</span>
                  <span className="font-medium text-blue-500 tracking-tight">{hours.tuesday_evening}</span>
                </div>
                <div className={row}>
                  <span className="font-bold text-red-500">Sunday / public holidays</span>
                  <span className="font-bold text-red-500">{CLINIC_INFO_EN.hours.closed}</span>
                </div>
              </div>
              <p className="text-xs text-slate-400 mt-4">All times are Korea Standard Time (24-hour clock).</p>
            </div>

            <div className={card}>
              <h2 className={cardTitle}>Getting here</h2>
              <div className="space-y-4">
                <div className="flex gap-4">
                  <span className="flex-shrink-0 w-16 font-bold text-slate-600">Subway</span>
                  <p className="text-slate-800">
                    <span className="font-bold text-[#697215]">{CLINIC_INFO_EN.transit.subwayLine}</span>{" "}
                    {CLINIC_INFO_EN.transit.subwayDetail}
                  </p>
                </div>
                <div className="flex gap-4">
                  <span className="flex-shrink-0 w-16 font-bold text-slate-600">Bus</span>
                  <div className="text-slate-800 text-sm md:text-base space-y-1">
                    {CLINIC_INFO.transit.buses.map((bus) => (
                      <p key={bus.stop}>
                        <span className="font-medium">
                          {bus.stopEn} (<span lang="ko">{bus.stop}</span>):
                        </span>{" "}
                        {bus.routes.join(", ")}
                      </p>
                    ))}
                  </div>
                </div>
                <div className="flex gap-4">
                  <span className="flex-shrink-0 w-16 font-bold text-slate-600">Parking</span>
                  <p className="text-slate-800">{CLINIC_INFO_EN.transit.parking}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden p-2 md:sticky md:top-32">
            <div className="relative h-[400px] md:h-[600px] rounded-2xl overflow-hidden bg-slate-100">
              <Map locale="en" className="w-full h-full" containerClassName="relative w-full h-full" />
            </div>
            <div className="p-4 flex gap-3 justify-center">
              <a
                href={CLINIC_INFO.maps.naver}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent("map_click", { provider: "naver" })}
                className="flex-1 py-3 px-4 bg-[#03C75A] text-white font-bold rounded-xl hover:bg-[#02b351] transition-colors text-center text-sm"
              >
                Open in Naver Map
              </a>
              <a
                href={CLINIC_INFO.maps.kakao}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent("map_click", { provider: "kakao" })}
                className="flex-1 py-3 px-4 bg-[#FEE500] text-slate-900 font-bold rounded-xl hover:bg-[#fdd800] transition-colors text-center text-sm"
              >
                Open in KakaoMap
              </a>
            </div>
          </div>
        </div>
      </div>
      <div className="mt-16">
        <InternationalPatients />
      </div>
    </main>
  );
}
