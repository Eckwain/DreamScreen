function timeToMinutes(time) {
  const [hours, minutes] = time.split(':').map(Number);
  return hours * 60 + minutes;
}

export function sleepDurationMinutes(bedtime, wakeTime) {
  const bed = timeToMinutes(bedtime);
  const wake = timeToMinutes(wakeTime);
  // сон через полночь
  return (wake - bed + 1440) % 1440;
}

export function getSleepMinutes(entry) {
  return sleepDurationMinutes(entry.bedtime, entry.wakeTime);
}

function parseDigits(raw) {
  const trimmed = raw.trim();
  if (trimmed === '') return 0;
  return /^\d+$/.test(trimmed) ? Number(trimmed) : NaN;
}

export function parseScreenTime(hoursRaw, minutesRaw) {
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
