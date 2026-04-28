'use client';

import { useEffect, useMemo, useState } from 'react';
import { Clock, CheckCircle, ArrowLeft, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { apiUrl } from '@/lib/api';
import type { Store } from '@/lib/types';
import styles from './AppointmentPage.module.css';

const SERVICES = [
  { id: 'personal-shopping', label: 'Personal Shopping', desc: 'Browse our full collection with a dedicated consultant.', icon: '🛍️', duration: '1–2 hours' },
  { id: 'consultation', label: 'Jewelry Consultation', desc: 'Expert advice on materials, styles, and occasion fit.', icon: '💎', duration: '45 min' },
  { id: 'custom-order', label: 'Custom Order', desc: 'Design your dream piece from scratch with our artisans.', icon: '✏️', duration: '1–1.5 hours' },
  { id: 'ring-sizing', label: 'Ring Sizing', desc: 'Get precise measurements for the perfect ring fit.', icon: '💍', duration: '15 min' },
];

const TIME_SLOTS = ['10:30 AM', '11:30 AM', '12:30 PM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM', '6:00 PM'];

function getDaysInMonth(): Date[] {
  const today = new Date();
  const days: Date[] = [];
  for (let i = 0; i < 14; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i + 1);
    days.push(d);
  }
  return days;
}

const DAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export function AppointmentPage() {
  const [step, setStep] = useState(1);
  const [selectedService, setSelectedService] = useState('');
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState('');
  const [selectedStore, setSelectedStore] = useState('');
  const [booked, setBooked] = useState(false);
  const [loading, setLoading] = useState(false);
  const [stores, setStores] = useState<string[]>([]);
  const [availableSlots, setAvailableSlots] = useState<string[]>(TIME_SLOTS);
  const [error, setError] = useState('');

  const days = getDaysInMonth();

  const selectedDateString = useMemo(() => {
    if (!selectedDate) return '';
    return selectedDate.toISOString().split('T')[0] ?? '';
  }, [selectedDate]);

  useEffect(() => {
    async function loadStores() {
      try {
        const res = await fetch(apiUrl('/api/stores'));
        if (!res.ok) return;
        const data = (await res.json()) as Store[];
        if (Array.isArray(data)) {
          setStores(data.map((store) => `${store.name}, ${store.city}`));
        }
      } catch (loadError) {
        console.error('Failed to fetch stores', loadError);
      }
    }

    loadStores();
  }, []);

  useEffect(() => {
    async function loadSlots() {
      if (!selectedDateString) {
        setAvailableSlots(TIME_SLOTS);
        return;
      }

      try {
        const res = await fetch(apiUrl(`/api/appointments/slots?date=${selectedDateString}`));
        if (!res.ok) return;
        const data = await res.json();
        if (Array.isArray(data) && data.length > 0) {
          setAvailableSlots(data);
          if (!data.includes(selectedTime)) {
            setSelectedTime('');
          }
        } else {
          setAvailableSlots(TIME_SLOTS);
        }
      } catch (loadError) {
        console.error('Failed to fetch appointment slots', loadError);
        setAvailableSlots(TIME_SLOTS);
      }
    }

    loadSlots();
  }, [selectedDateString, selectedTime]);

  async function handleConfirm(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError('');

    const formData = new FormData(e.currentTarget as HTMLFormElement);

    try {
      const res = await fetch(apiUrl('/api/appointments'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.get('name'),
          email: formData.get('email'),
          phone: formData.get('phone'),
          store: selectedStore,
          service: selectedService,
          date: selectedDateString,
          time: selectedTime,
          notes: formData.get('notes'),
        }),
      });

      if (!res.ok) {
        throw new Error('Failed to book appointment');
      }

      setBooked(true);
    } catch (submitError) {
      console.error(submitError);
      setError('Unable to confirm your appointment right now. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  if (booked) {
    return (
      <div className={styles.successPage}>
        <div className={styles.successCard}>
          <div className={styles.successIconWrap}>
            <CheckCircle size={56} />
          </div>
          <h2 className={styles.successTitle}>Appointment Confirmed!</h2>
          <p className={styles.successText}>
            Your appointment has been booked. You&apos;ll receive a confirmation email and SMS shortly.
          </p>
          <div className={styles.bookingSummary}>
            <div className={styles.summaryRow}>
              <span>Service</span>
              <strong>{SERVICES.find(s => s.id === selectedService)?.label}</strong>
            </div>
            <div className={styles.summaryRow}>
              <span>Date</span>
              <strong>{selectedDate?.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</strong>
            </div>
            <div className={styles.summaryRow}>
              <span>Time</span>
              <strong>{selectedTime}</strong>
            </div>
            <div className={styles.summaryRow}>
              <span>Location</span>
              <strong>{selectedStore}</strong>
            </div>
          </div>
          <Link href="/" className="btn btn-primary">
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div className="container">
          <span className="section-label">✦ Personal Experience</span>
          <h1 className={styles.title}>Book an <em className="gradient-gold">Appointment</em></h1>
          <p className={styles.subtitle}>Reserve your exclusive consultation with our jewelry experts.</p>

          {/* Step indicator */}
          <div className={styles.steps}>
            {['Service', 'Date & Time', 'Details'].map((s, i) => (
              <div key={s} className={`${styles.step} ${step > i ? styles.stepDone : ''} ${step === i + 1 ? styles.stepActive : ''}`}>
                <div className={styles.stepNum}>{step > i + 1 ? '✓' : i + 1}</div>
                <span>{s}</span>
                {i < 2 && <div className={styles.stepLine} />}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="container">
        <div className={styles.content}>
          {/* Step 1: Service */}
          {step === 1 && (
            <div className={styles.stepContent}>
              <h2 className={styles.stepTitle}>Select a Service</h2>
              <div className={styles.serviceGrid}>
                {SERVICES.map((svc) => (
                  <button
                    key={svc.id}
                    className={`${styles.serviceCard} ${selectedService === svc.id ? styles.selectedCard : ''}`}
                    onClick={() => setSelectedService(svc.id)}
                    id={`service-${svc.id}`}
                  >
                    <span className={styles.serviceEmoji}>{svc.icon}</span>
                    <h3 className={styles.serviceName}>{svc.label}</h3>
                    <p className={styles.serviceDesc}>{svc.desc}</p>
                    <span className={styles.serviceDuration}><Clock size={12} /> {svc.duration}</span>
                  </button>
                ))}
              </div>
              <div className={styles.nav}>
                <div />
                <button
                  className="btn btn-primary"
                  onClick={() => setStep(2)}
                  disabled={!selectedService}
                  id="step1-next"
                >
                  Next: Choose Date <ArrowRight size={16} />
                </button>
              </div>
            </div>
          )}

          {/* Step 2: Date & Time */}
          {step === 2 && (
            <div className={styles.stepContent}>
              <h2 className={styles.stepTitle}>Choose Date & Time</h2>

              <h3 className={styles.subLabel}>Select a Date</h3>
              <div className={styles.dateGrid}>
                {days.map((day) => (
                  <button
                    key={day.toISOString()}
                    className={`${styles.dayBtn} ${selectedDate?.toDateString() === day.toDateString() ? styles.selectedDay : ''}`}
                    onClick={() => setSelectedDate(day)}
                  >
                    <span className={styles.dayName}>{DAY_NAMES[day.getDay()]}</span>
                    <span className={styles.dayNum}>{day.getDate()}</span>
                    <span className={styles.dayMonth}>{MONTH_NAMES[day.getMonth()]}</span>
                  </button>
                ))}
              </div>

              {selectedDate && (
                <>
                  <h3 className={styles.subLabel}>Select a Time</h3>
                  <div className={styles.timeGrid}>
                    {availableSlots.map((t) => (
                      <button
                        key={t}
                        className={`${styles.timeBtn} ${selectedTime === t ? styles.selectedTime : ''}`}
                        onClick={() => setSelectedTime(t)}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </>
              )}

              <div className={styles.nav}>
                <button className="btn btn-ghost" onClick={() => setStep(1)}>
                  <ArrowLeft size={16} /> Back
                </button>
                <button
                  className="btn btn-primary"
                  onClick={() => setStep(3)}
                  disabled={!selectedDate || !selectedTime}
                  id="step2-next"
                >
                  Next: Your Details <ArrowRight size={16} />
                </button>
              </div>
            </div>
          )}

          {/* Step 3: Details */}
          {step === 3 && (
            <div className={styles.stepContent}>
              <h2 className={styles.stepTitle}>Your Details</h2>
              <form onSubmit={handleConfirm} className={styles.form} id="appointment-form">
                {error ? <p style={{ color: '#c62828', marginBottom: '1rem' }}>{error}</p> : null}
                <div className={styles.row}>
                  <div className={styles.field}>
                    <label htmlFor="apt-name" className={styles.label}>Full Name *</label>
                    <input id="apt-name" name="name" type="text" required placeholder="Your full name" className="input-field" />
                  </div>
                  <div className={styles.field}>
                    <label htmlFor="apt-phone" className={styles.label}>Phone Number *</label>
                    <input id="apt-phone" name="phone" type="tel" required placeholder="+880 or +1..." className="input-field" />
                  </div>
                </div>
                <div className={styles.field}>
                  <label htmlFor="apt-email" className={styles.label}>Email Address *</label>
                  <input id="apt-email" name="email" type="email" required placeholder="you@email.com" className="input-field" />
                </div>
                <div className={styles.field}>
                  <label htmlFor="apt-store" className={styles.label}>Preferred Store *</label>
                  <select
                    id="apt-store"
                    name="store"
                    required
                    className="input-field"
                    value={selectedStore}
                    onChange={(e) => setSelectedStore(e.target.value)}
                  >
                    <option value="">Choose a location</option>
                    {stores.map((s) => <option key={s}>{s}</option>)}
                  </select>
                </div>
                <div className={styles.field}>
                  <label htmlFor="apt-notes" className={styles.label}>Additional Notes</label>
                  <textarea id="apt-notes" name="notes" rows={3} placeholder="Any specific requests or questions..." className="input-field" style={{ resize: 'vertical' }} />
                </div>

                {/* Summary */}
                <div className={styles.bookingSummary}>
                  <h4 className={styles.summaryTitle}>Booking Summary</h4>
                  <div className={styles.summaryRow}><span>Service</span><strong>{SERVICES.find(s => s.id === selectedService)?.label}</strong></div>
                  <div className={styles.summaryRow}><span>Date</span><strong>{selectedDate?.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}</strong></div>
                  <div className={styles.summaryRow}><span>Time</span><strong>{selectedTime}</strong></div>
                </div>

                <div className={styles.nav}>
                  <button type="button" className="btn btn-ghost" onClick={() => setStep(2)}>
                    <ArrowLeft size={16} /> Back
                  </button>
                  <button type="submit" className="btn btn-primary" disabled={loading} id="confirm-appointment">
                    {loading ? <span className={styles.loader} /> : '✓ Confirm Appointment'}
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
