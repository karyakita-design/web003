import { FormEvent, useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { AlertCircle, Calendar, Check, Clock, Loader2, Users } from 'lucide-react';
import { GARDEN_EXPERIENCES, SeatingAreaId } from '../data/nomaData';

interface ReservationSectionProps {
  preferredArea: SeatingAreaId;
  onAreaChange: (area: SeatingAreaId) => void;
}

interface ReservationFormData {
  fullName: string;
  phone: string;
  date: string;
  time: string;
  guests: string;
  seatingArea: SeatingAreaId;
  specialRequests: string;
}

interface ConfirmedBooking extends ReservationFormData {
  confirmationCode: string;
}

const TIME_SLOTS = [
  '08:00',
  '09:30',
  '11:00',
  '12:30',
  '14:00',
  '16:00',
  '17:30',
  '19:00',
  '20:15',
];

const GUEST_OPTIONS = ['1 Guest', '2 Guests', '3 Guests', '4 Guests', '5 Guests', '6 Guests', '8+ Guests'];

function getDefaultDate(): string {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  return tomorrow.toISOString().split('T')[0];
}

function getTodayDate(): string {
  return new Date().toISOString().split('T')[0];
}

export function ReservationSection({
  preferredArea,
  onAreaChange,
}: ReservationSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const [formData, setFormData] = useState<ReservationFormData>({
    fullName: '',
    phone: '',
    date: getDefaultDate(),
    time: '17:30',
    guests: '2 Guests',
    seatingArea: preferredArea,
    specialRequests: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof ReservationFormData, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmed, setConfirmed] = useState<ConfirmedBooking | null>(null);

  useEffect(() => {
    setFormData((prev) => ({ ...prev, seatingArea: preferredArea }));
  }, [preferredArea]);

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof ReservationFormData, string>> = {};

    if (formData.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name for the guest list.';
    }

    const cleanedPhone = formData.phone.replace(/[\s\-()]/g, '');
    if (!/^\+?[0-9]{8,15}$/.test(cleanedPhone)) {
      nextErrors.phone = 'Enter a valid phone or WhatsApp number (e.g. +62 812 3456 7890).';
    }

    if (!formData.date || formData.date < getTodayDate()) {
      nextErrors.date = 'Please select today or an upcoming date.';
    }

    if (!formData.time) {
      nextErrors.time = 'Please choose a preferred arrival time.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    window.setTimeout(() => {
      const codeNum = Math.floor(1000 + Math.random() * 9000);
      setConfirmed({
        ...formData,
        confirmationCode: `NM-2026-${codeNum}`,
      });
      setIsSubmitting(false);
    }, 650);
  };

  const handleReset = () => {
    setConfirmed(null);
    setErrors({});
    setFormData((prev) => ({
      ...prev,
      fullName: '',
      phone: '',
      specialRequests: '',
    }));
  };

  const activeSpaceInfo =
    GARDEN_EXPERIENCES.find((exp) => exp.id === formData.seatingArea) ||
    GARDEN_EXPERIENCES[0];

  return (
    <section
      id="reservation"
      aria-labelledby="reservation-heading"
      className="border-t border-[#171C18]/8 bg-[#ECEFE9] py-24 md:py-36"
    >
      <div className="mx-auto max-w-[1360px] px-6 md:px-10">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Editorial Invitation & Seating Overview */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="text-xs font-medium tracking-[0.22em] text-[#6D776F]">
                RESERVATIONS
              </p>
              <h2
                id="reservation-heading"
                className="mt-4 font-editorial text-[clamp(2.35rem,4.2vw,3.85rem)] font-normal leading-[1.06] tracking-[-0.015em] text-[#171C18]"
              >
                Your Table in the
                <br />
                <span className="italic">Garden Awaits.</span>
              </h2>
              <p className="mt-6 max-w-md text-[15px] leading-[1.78] text-[#4C564E]">
                Make time for something beautiful. Reserve your place at NŌMA
                Garden and let us prepare your preferred corner beneath the canopy.
              </p>

              {/* Selected Seating Area Context */}
              <div className="mt-10 border-t border-[#171C18]/12 pt-7">
                <p className="text-xs font-medium tracking-[0.16em] text-[#6D776F]">
                  SELECTED ATMOSPHERE
                </p>
                <p className="mt-2 font-editorial text-2xl text-[#171C18]">
                  {activeSpaceInfo.title}
                </p>
                <p className="mt-2 text-sm leading-[1.7] text-[#4C564E]">
                  {activeSpaceInfo.description}
                </p>
                <p className="mt-3 text-xs tracking-[0.05em] text-[#6D776F]">
                  {activeSpaceInfo.seatingCapacity} · Recommended {activeSpaceInfo.bestTime}
                </p>
              </div>
            </div>

            <div className="mt-10 space-y-2 border-t border-[#171C18]/12 pt-6 text-xs leading-relaxed text-[#6D776F]">
              <p>
                We hold reserved tables for 15 minutes past your arrival time.
                For private gatherings of 9 or more guests, kindly include a note
                under special requests.
              </p>
              <p>
                In the event of tropical rain, all Open Garden and Terrace tables
                transition seamlessly beneath our covered timber pavilion.
              </p>
            </div>
          </div>

          {/* Right Column: Clean Architectural Reservation Form */}
          <div className="lg:col-span-7">
            <div className="border border-[#171C18]/10 bg-[#FCFDFB] p-6 sm:p-10 md:p-12">
              {confirmed ? (
                <motion.div
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  role="status"
                  aria-live="polite"
                  className="py-4"
                >
                  <div className="inline-flex h-11 w-11 items-center justify-center bg-[#243E2C] text-[#FCFDFB]">
                    <Check className="h-5 w-5" strokeWidth={1.75} />
                  </div>

                  <p className="mt-6 text-xs font-medium tracking-[0.2em] text-[#243E2C]">
                    RESERVATION CONFIRMED · {confirmed.confirmationCode}
                  </p>
                  <h3 className="mt-2 font-editorial text-3xl font-normal text-[#171C18] md:text-4xl">
                    We look forward to welcoming you, {confirmed.fullName}.
                  </h3>
                  <p className="mt-3 text-sm leading-[1.7] text-[#4C564E]">
                    Your table request has been recorded. Our host team will send a
                    courtesy confirmation message to {confirmed.phone} prior to
                    your arrival.
                  </p>

                  <dl className="mt-8 grid grid-cols-1 gap-5 border-y border-[#171C18]/10 py-6 sm:grid-cols-2">
                    <div>
                      <dt className="text-xs tracking-[0.08em] text-[#6D776F]">
                        Date &amp; Arrival Time
                      </dt>
                      <dd className="mt-1 text-sm font-medium text-[#171C18]">
                        {confirmed.date} at {confirmed.time} WITA
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs tracking-[0.08em] text-[#6D776F]">
                        Party &amp; Seating Area
                      </dt>
                      <dd className="mt-1 text-sm font-medium text-[#171C18]">
                        {confirmed.guests} · {confirmed.seatingArea}
                      </dd>
                    </div>
                    {confirmed.specialRequests.trim() && (
                      <div className="sm:col-span-2">
                        <dt className="text-xs tracking-[0.08em] text-[#6D776F]">
                          Special Requests
                        </dt>
                        <dd className="mt-1 text-sm text-[#4C564E]">
                          {confirmed.specialRequests}
                        </dd>
                      </div>
                    )}
                  </dl>

                  <div className="mt-8 flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={handleReset}
                      className="cursor-pointer bg-[#243E2C] px-6 py-3 text-[13px] font-medium tracking-[0.04em] text-[#FCFDFB] whitespace-nowrap transition-colors hover:bg-[#182C1E]"
                    >
                      Make Another Reservation
                    </button>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-7">
                  {/* Seating Area Segmented Selector */}
                  <div>
                    <label className="block text-xs font-medium tracking-[0.14em] text-[#4C564E]">
                      PREFERRED SEATING AREA
                    </label>
                    <div
                      role="radiogroup"
                      aria-label="Preferred seating area"
                      className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-3"
                    >
                      {GARDEN_EXPERIENCES.map((space) => {
                        const isSelected = formData.seatingArea === space.id;
                        return (
                          <button
                            key={space.id}
                            type="button"
                            role="radio"
                            aria-checked={isSelected}
                            onClick={() => {
                              setFormData((prev) => ({
                                ...prev,
                                seatingArea: space.id,
                              }));
                              onAreaChange(space.id);
                            }}
                            className={`cursor-pointer border px-4 py-3 text-left transition-colors duration-200 ${
                              isSelected
                                ? 'border-[#243E2C] bg-[#243E2C] text-[#FCFDFB]'
                                : 'border-[#171C18]/15 bg-[#F6F7F5] text-[#171C18] hover:border-[#243E2C]/50'
                            }`}
                          >
                            <span className="block text-[13px] font-medium whitespace-nowrap">
                              {space.id}
                            </span>
                            <span
                              className={`mt-0.5 block text-[11px] ${
                                isSelected ? 'text-white/75' : 'text-[#6D776F]'
                              }`}
                            >
                              {space.bestTime}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Guest Identity Fields */}
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="res-name"
                        className="block text-xs font-medium tracking-[0.12em] text-[#4C564E]"
                      >
                        FULL NAME
                      </label>
                      <input
                        id="res-name"
                        type="text"
                        autoComplete="name"
                        placeholder="Ayu Lestari"
                        value={formData.fullName}
                        onChange={(e) => {
                          setFormData((prev) => ({ ...prev, fullName: e.target.value }));
                          if (errors.fullName) {
                            setErrors((prev) => ({ ...prev, fullName: undefined }));
                          }
                        }}
                        aria-invalid={Boolean(errors.fullName)}
                        aria-describedby={errors.fullName ? 'res-name-error' : undefined}
                        className="mt-2 h-12 w-full border border-[#171C18]/18 bg-[#F6F7F5]/65 px-4 text-sm text-[#171C18] placeholder:text-[#6D776F]/60 transition-colors focus:border-[#243E2C] focus:bg-white focus:outline-none"
                      />
                      {errors.fullName && (
                        <p
                          id="res-name-error"
                          className="mt-2 flex items-center gap-1.5 text-xs text-[#8C2D2D]"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                          <span>{errors.fullName}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="res-phone"
                        className="block text-xs font-medium tracking-[0.12em] text-[#4C564E]"
                      >
                        PHONE / WHATSAPP NUMBER
                      </label>
                      <input
                        id="res-phone"
                        type="tel"
                        autoComplete="tel"
                        placeholder="+62 812 3456 7890"
                        value={formData.phone}
                        onChange={(e) => {
                          setFormData((prev) => ({ ...prev, phone: e.target.value }));
                          if (errors.phone) {
                            setErrors((prev) => ({ ...prev, phone: undefined }));
                          }
                        }}
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? 'res-phone-error' : undefined}
                        className="mt-2 h-12 w-full border border-[#171C18]/18 bg-[#F6F7F5]/65 px-4 text-sm text-[#171C18] placeholder:text-[#6D776F]/60 transition-colors focus:border-[#243E2C] focus:bg-white focus:outline-none"
                      />
                      {errors.phone && (
                        <p
                          id="res-phone-error"
                          className="mt-2 flex items-center gap-1.5 text-xs text-[#8C2D2D]"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                          <span>{errors.phone}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Date, Time & Guests */}
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
                    <div>
                      <label
                        htmlFor="res-date"
                        className="flex items-center gap-1.5 text-xs font-medium tracking-[0.12em] text-[#4C564E]"
                      >
                        <Calendar className="h-3.5 w-3.5" strokeWidth={1.6} />
                        <span>DATE</span>
                      </label>
                      <input
                        id="res-date"
                        type="date"
                        min={getTodayDate()}
                        value={formData.date}
                        onChange={(e) => {
                          setFormData((prev) => ({ ...prev, date: e.target.value }));
                          if (errors.date) {
                            setErrors((prev) => ({ ...prev, date: undefined }));
                          }
                        }}
                        aria-invalid={Boolean(errors.date)}
                        className="mt-2 h-12 w-full border border-[#171C18]/18 bg-[#F6F7F5]/65 px-3.5 text-sm text-[#171C18] transition-colors focus:border-[#243E2C] focus:bg-white focus:outline-none"
                      />
                      {errors.date && (
                        <p className="mt-2 flex items-center gap-1.5 text-xs text-[#8C2D2D]">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                          <span>{errors.date}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="res-time"
                        className="flex items-center gap-1.5 text-xs font-medium tracking-[0.12em] text-[#4C564E]"
                      >
                        <Clock className="h-3.5 w-3.5" strokeWidth={1.6} />
                        <span>TIME (WITA)</span>
                      </label>
                      <select
                        id="res-time"
                        value={formData.time}
                        onChange={(e) =>
                          setFormData((prev) => ({ ...prev, time: e.target.value }))
                        }
                        className="mt-2 h-12 w-full border border-[#171C18]/18 bg-[#F6F7F5]/65 px-3.5 text-sm text-[#171C18] transition-colors focus:border-[#243E2C] focus:bg-white focus:outline-none"
                      >
                        {TIME_SLOTS.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="res-guests"
                        className="flex items-center gap-1.5 text-xs font-medium tracking-[0.12em] text-[#4C564E]"
                      >
                        <Users className="h-3.5 w-3.5" strokeWidth={1.6} />
                        <span>GUESTS</span>
                      </label>
                      <select
                        id="res-guests"
                        value={formData.guests}
                        onChange={(e) =>
                          setFormData((prev) => ({ ...prev, guests: e.target.value }))
                        }
                        className="mt-2 h-12 w-full border border-[#171C18]/18 bg-[#F6F7F5]/65 px-3.5 text-sm text-[#171C18] transition-colors focus:border-[#243E2C] focus:bg-white focus:outline-none"
                      >
                        {GUEST_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Special Requests */}
                  <div>
                    <label
                      htmlFor="res-requests"
                      className="block text-xs font-medium tracking-[0.12em] text-[#4C564E]"
                    >
                      SPECIAL REQUESTS (OPTIONAL)
                    </label>
                    <textarea
                      id="res-requests"
                      rows={3}
                      placeholder="Dietary notes, celebration details, or preferred table shade..."
                      value={formData.specialRequests}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          specialRequests: e.target.value,
                        }))
                      }
                      className="mt-2 w-full resize-none border border-[#171C18]/18 bg-[#F6F7F5]/65 p-4 text-sm text-[#171C18] placeholder:text-[#6D776F]/60 transition-colors focus:border-[#243E2C] focus:bg-white focus:outline-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex h-13 w-full cursor-pointer items-center justify-center gap-2.5 bg-[#243E2C] px-8 text-[13px] font-medium tracking-[0.06em] text-[#FCFDFB] transition-colors duration-200 hover:bg-[#182C1E] disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          <span>Preparing Your Table...</span>
                        </>
                      ) : (
                        <span>Confirm Reservation</span>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
