'use client';

import { useEffect, useMemo, useState } from 'react';
import styles from './CountdownTimer.module.css';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function calcTimeLeft(target: Date): TimeLeft {
  const diff = Math.max(0, target.getTime() - Date.now());
  return {
    days:    Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours:   Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

interface CountdownTimerProps {
  targetDate: Date | string;
  onExpire?: () => void;
}

export function CountdownTimer({ targetDate, onExpire }: CountdownTimerProps) {
  const target = useMemo(
    () => (typeof targetDate === 'string' ? new Date(targetDate) : targetDate),
    [targetDate],
  );
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(calcTimeLeft(target));
  const [expired, setExpired] = useState(false);

  useEffect(() => {
    const tick = () => {
      const tl = calcTimeLeft(target);
      setTimeLeft(tl);
      if (tl.days === 0 && tl.hours === 0 && tl.minutes === 0 && tl.seconds === 0) {
        setExpired(true);
        onExpire?.();
      }
    };
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [target, onExpire]);

  if (expired) return <span className={styles.live}>Live Now 🔴</span>;

  const segments = [
    { label: 'Days',  value: timeLeft.days },
    { label: 'Hrs',   value: timeLeft.hours },
    { label: 'Mins',  value: timeLeft.minutes },
    { label: 'Secs',  value: timeLeft.seconds },
  ];

  return (
    <div className={styles.timer} role="timer" aria-label="Time until launch">
      {segments.map((seg, i) => (
        <div key={seg.label} className={styles.segmentWrap}>
          <div className="countdown-segment">
            <span className={`countdown-value ${styles.value}`}>
              {String(seg.value).padStart(2, '0')}
            </span>
            <span className="countdown-label">{seg.label}</span>
          </div>
          {i < segments.length - 1 && <span className="countdown-colon">:</span>}
        </div>
      ))}
    </div>
  );
}
