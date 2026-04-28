'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Eye, EyeOff, User, Lock, ArrowRight } from 'lucide-react';
import styles from './SignInPage.module.css';
import { signIn, useSession } from 'next-auth/react';

export function SignInPage() {
  const router = useRouter();
  const { data: session, status } = useSession();
  const [showPass, setShowPass] = useState(false);
  const [tab, setTab] = useState<'sign-in' | 'register'>('sign-in');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (status === 'authenticated' && session?.user) {
      router.replace(session.user.role === 'ADMIN' ? '/admin' : '/');
    }
  }, [router, session, status]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (tab !== 'sign-in') {
      return;
    }

    setSubmitting(true);
    setError('');

    const result = await signIn('credentials', {
      email,
      password,
      callbackUrl: '/admin',
      redirect: false,
    });

    if (result?.error) {
      setError('Invalid admin email or password.');
      setSubmitting(false);
      return;
    }

    router.push(result?.url || '/admin');
  };

  const handleGoogleSignIn = () => {
    signIn('google', { callbackUrl: '/' });
  };

  if (status === 'authenticated') {
    return (
      <div className={styles.page}>
        <div className={styles.card}>
          <div className={styles.logo}>
            <span className={styles.logoTop}>Purobi</span>
            <span className={styles.logoBottom}>Jewellers</span>
          </div>
          <p className={styles.tagline}>You are signed in. Redirecting...</p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        {/* Logo */}
        <div className={styles.logo}>
          <span className={styles.logoTop}>Purobi</span>
          <span className={styles.logoBottom}>Jewellers</span>
        </div>

        <p className={styles.tagline}>Sign in to access your wishlist, orders &amp; exclusive offers</p>

        {/* Tabs */}
        <div className={styles.tabs}>
          <button
            className={`${styles.tab} ${tab === 'sign-in' ? styles.tabActive : ''}`}
            onClick={() => setTab('sign-in')}
          >
            Sign In
          </button>
          <button
            className={`${styles.tab} ${tab === 'register' ? styles.tabActive : ''}`}
            onClick={() => setTab('register')}
          >
            Register
          </button>
        </div>

        {/* Form */}
        <form className={styles.form} onSubmit={handleSubmit} noValidate>
          {error ? <p style={{ color: '#c62828', margin: 0 }}>{error}</p> : null}
          {tab === 'register' && (
            <div className={styles.inputGroup}>
              <label className={styles.label} htmlFor="full-name">Full Name</label>
              <div className={styles.inputWrap}>
                <User size={16} className={styles.inputIcon} />
                <input
                  id="full-name"
                  type="text"
                  placeholder="Your full name"
                  className={`input-field ${styles.input}`}
                  autoComplete="name"
                />
              </div>
            </div>
          )}

          <div className={styles.inputGroup}>
            <label className={styles.label} htmlFor="email">Email Address</label>
            <div className={styles.inputWrap}>
              <User size={16} className={styles.inputIcon} />
              <input
                id="email"
                type="email"
                placeholder="you@example.com"
                className={`input-field ${styles.input}`}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                required
              />
            </div>
          </div>

          <div className={styles.inputGroup}>
            <label className={styles.label} htmlFor="password">Password</label>
            <div className={styles.inputWrap}>
              <Lock size={16} className={styles.inputIcon} />
              <input
                id="password"
                type={showPass ? 'text' : 'password'}
                placeholder="••••••••"
                className={`input-field ${styles.input}`}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete={tab === 'sign-in' ? 'current-password' : 'new-password'}
                required
              />
              <button
                type="button"
                className={styles.eyeBtn}
                onClick={() => setShowPass(!showPass)}
                aria-label={showPass ? 'Hide password' : 'Show password'}
              >
                {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
              </button>
            </div>
          </div>

          {tab === 'sign-in' && (
            <div className={styles.forgotRow}>
              <Link href="/forgot-password" className={styles.forgot}>Forgot password?</Link>
            </div>
          )}

          <button type="submit" className={`btn btn-primary ${styles.submitBtn}`} disabled={submitting}>
            {tab === 'sign-in' ? 'Sign In' : 'Create Account'}
            <ArrowRight size={16} />
          </button>
        </form>

        <div className={styles.divider}>
          <span>or connect with</span>
        </div>

        <button 
          onClick={handleGoogleSignIn} 
          className={`btn btn-outline ${styles.guestBtn}`}
          style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
          </svg>
          Sign in with Google
        </button>

        {/* Divider */}
        <div className={styles.divider}>
          <span>or continue as guest</span>
        </div>

        <Link href="/" className={`btn btn-outline ${styles.guestBtn}`}>
          Browse without account
        </Link>

        <p className={styles.terms}>
          By continuing you agree to our{' '}
          <Link href="/terms" className={styles.link}>Terms of Service</Link>
          {' '}and{' '}
          <Link href="/privacy" className={styles.link}>Privacy Policy</Link>.
        </p>
        <p className={styles.terms}>
          Test admin login: <strong>admin@purobi.local</strong> / <strong>Admin12345!</strong>
        </p>
      </div>
    </div>
  );
}
