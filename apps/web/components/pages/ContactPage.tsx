'use client';

import { useState } from 'react';
import Link from 'next/link';
import { MapPin, Mail, MessageCircle, Send, Clock, CheckCircle } from 'lucide-react';
import { apiUrl } from '@/lib/api';
import styles from './ContactPage.module.css';

export function ContactPage() {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError('');

    const formData = new FormData(e.currentTarget);

    try {
      const res = await fetch(apiUrl('/api/contact'), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.get('name'),
          email: formData.get('email'),
          phone: formData.get('phone'),
          subject: formData.get('subject'),
          message: formData.get('message'),
        }),
      });

      if (!res.ok) {
        throw new Error('Failed to send message');
      }

      setSent(true);
      e.currentTarget.reset();
    } catch (submitError) {
      console.error(submitError);
      setError('Unable to send your message right now. Please try again shortly.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className={styles.page}>
      {/* Header */}
      <div className={styles.header}>
        <div className="container">
          <span className="section-label">✦ Get In Touch</span>
          <h1 className={styles.title}>Contact <em className="gradient-gold">Purobi Jewellers</em></h1>
          <p className={styles.subtitle}>
            We&apos;d love to hear from you. Reach out for inquiries, custom orders, or just to say hello.
          </p>
        </div>
      </div>

      <div className="container">
        <div className={styles.grid}>
          {/* Info */}
          <div className={styles.info}>
            <div className={styles.infoCard}>
              <h2 className={styles.infoTitle}>Let&apos;s Connect</h2>
              <p className={styles.infoText}>
                Whether you&apos;re looking for a specific piece, need help with sizing, 
                or want to discuss a custom order — our team is here for you.
              </p>

              <div className={styles.contacts}>
                <a href="https://wa.me/8801970787624" target="_blank" rel="noopener noreferrer" className={styles.contactItem}>
                  <div className={styles.contactIcon} style={{ background: 'rgba(37,211,102,0.1)', color: '#25D366' }}>
                    <MessageCircle size={20} />
                  </div>
                  <div>
                    <p className={styles.contactLabel}>WhatsApp (Primary)</p>
                    <p className={styles.contactValue}>+880 1970 787624</p>
                  </div>
                </a>
                <a href="mailto:info@purobijewellers.com" className={styles.contactItem}>
                  <div className={styles.contactIcon} style={{ background: 'rgba(201,168,76,0.1)', color: 'var(--gold-primary)' }}>
                    <Mail size={20} />
                  </div>
                  <div>
                    <p className={styles.contactLabel}>Email</p>
                    <p className={styles.contactValue}>info@purobijewellers.com</p>
                  </div>
                </a>
                <div className={styles.contactItem}>
                  <div className={styles.contactIcon} style={{ background: 'rgba(26,74,58,0.2)', color: 'var(--emerald-light)' }}>
                    <MapPin size={20} />
                  </div>
                  <div>
                    <p className={styles.contactLabel}>Headquarters</p>
                    <p className={styles.contactValue}>Banani Branch, Dhaka-1213</p>
                  </div>
                </div>
              </div>

              <div className={styles.hours}>
                <h3 className={styles.hoursTitle}><Clock size={14} /> Store Hours (BD)</h3>
                <div className={styles.hoursList}>
                  <div className={styles.hoursRow}>
                    <span>Monday – Saturday</span>
                    <span>10:30 AM – 8:30 PM</span>
                  </div>
                  <div className={styles.hoursRow}>
                    <span>Sunday (Banani only)</span>
                    <span className={styles.closed}>Closed</span>
                  </div>
                </div>
              </div>

              <Link href="/appointment" className="btn btn-primary" style={{ marginTop: '8px' }}>
                Book an Appointment
              </Link>
            </div>
          </div>

          {/* Form */}
          <div className={styles.formWrap}>
            {sent ? (
              <div className={styles.successWrap}>
                <CheckCircle size={52} className={styles.successIcon} />
                <h3 className={styles.successTitle}>Message Sent!</h3>
                <p className={styles.successText}>
                  Thank you for reaching out. We&apos;ll get back to you within 24 hours.
                </p>
                <button className="btn btn-outline" onClick={() => setSent(false)}>
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className={styles.form} id="contact-form">
                <h2 className={styles.formTitle}>Send Us a Message</h2>
                {error ? <p style={{ color: '#c62828', marginBottom: '1rem' }}>{error}</p> : null}

                <div className={styles.row}>
                  <div className={styles.field}>
                    <label htmlFor="name" className={styles.label}>Full Name *</label>
                    <input id="name" name="name" type="text" required placeholder="Your name" className="input-field" />
                  </div>
                  <div className={styles.field}>
                    <label htmlFor="email" className={styles.label}>Email Address *</label>
                    <input id="email" name="email" type="email" required placeholder="you@email.com" className="input-field" />
                  </div>
                </div>

                <div className={styles.row}>
                  <div className={styles.field}>
                    <label htmlFor="phone" className={styles.label}>Phone Number</label>
                    <input id="phone" name="phone" type="tel" placeholder="+880 or +1..." className="input-field" />
                  </div>
                  <div className={styles.field}>
                    <label htmlFor="subject" className={styles.label}>Subject *</label>
                    <select id="subject" name="subject" required className="input-field">
                      <option value="">Select a topic</option>
                      <option>Product Inquiry</option>
                      <option>Custom Order</option>
                      <option>Appointment Request</option>
                      <option>Order Status</option>
                      <option>Other</option>
                    </select>
                  </div>
                </div>

                <div className={styles.field}>
                  <label htmlFor="message" className={styles.label}>Message *</label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={6}
                    placeholder="Tell us how we can help you..."
                    className="input-field"
                    style={{ resize: 'vertical' }}
                  />
                </div>

                <button type="submit" className="btn btn-primary" disabled={loading} id="contact-submit">
                  {loading ? (
                    <span className={styles.loadingSpinner} />
                  ) : (
                    <><Send size={16} /> Send Message</>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
