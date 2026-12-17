import { useState } from 'react';
import { DEFAULT_QUALITY } from '../constants';
import { validateEntry } from '../lib/sleep';

function getInitialValues(entry) {
  return {
    bedtime: entry?.bedtime ?? '',
    wakeTime: entry?.wakeTime ?? '',
    quality: entry?.quality ?? DEFAULT_QUALITY,
    screenHours: String(Math.floor((entry?.screenMinutes ?? 0) / 60)),
    screenMinutes: String((entry?.screenMinutes ?? 0) % 60),
  };
}

function parseDigits(raw) {
  const trimmed = raw.trim();
  if (trimmed === '') return 0;
  return /^\d+$/.test(trimmed) ? Number(trimmed) : NaN;
}

function parseScreenTime(hoursRaw, minutesRaw) {
  const hours = parseDigits(hoursRaw);
  const minutes = parseDigits(minutesRaw);

  if (!Number.isInteger(hours) || hours < 0 || hours > 24) {
    return { error: 'Часы — целое число от 0 до 24' };
  }
  if (!Number.isInteger(minutes) || minutes < 0 || minutes > 59) {
    return { error: 'Минуты — целое число от 0 до 59' };
  }
  if (hours * 60 + minutes > 1440) {
    return { error: 'Экранное время не может быть больше 24 часов' };
  }
  return { value: hours * 60 + minutes };
}

export function useEntryForm({ date, entry, onSubmit }) {
  const [values, setValues] = useState(() => getInitialValues(entry));
  const [errors, setErrors] = useState({});

  const setField = (name, value) => {
    setValues((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => {
      const next = { ...prev };
      delete next[name];
      if (name === 'bedtime' || name === 'wakeTime') {
        delete next.bedtime;
        delete next.wakeTime;
      }
      if (name === 'screenHours' || name === 'screenMinutes') {
        delete next.screenTime;
      }
      return next;
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const screen = parseScreenTime(values.screenHours, values.screenMinutes);
    const baseErrors = validateEntry({
      bedtime: values.bedtime,
      wakeTime: values.wakeTime,
      quality: values.quality,
      screenMinutes: screen.error ? 0 : screen.value,
    });

    const nextErrors = {
      bedtime: baseErrors.bedtime,
      wakeTime: baseErrors.wakeTime,
      quality: baseErrors.quality,
      screenTime: screen.error,
    };

    if (Object.values(nextErrors).some(Boolean)) {
      setErrors(nextErrors);
      return;
    }

    onSubmit({
      date,
      bedtime: values.bedtime,
      wakeTime: values.wakeTime,
      quality: values.quality,
      screenMinutes: screen.value,
    });
  };

  return { values, errors, setField, handleSubmit };
}
