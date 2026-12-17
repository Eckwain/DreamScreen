import { isValidTime, timeToMinutes } from './date';
import { MAX_SLEEP_OR_SCREEN_MINUTES, QUALITY_MAX, QUALITY_MIN } from '../constants';

export function sleepDurationMinutes(bedtime, wakeTime) {
  const bed = timeToMinutes(bedtime);
  const wake = timeToMinutes(wakeTime);
  // если подъём раньше отбоя, значит сон перешёл через полночь
  return (wake - bed + 1440) % 1440;
}

export function getSleepMinutes(entry) {
  return sleepDurationMinutes(entry.bedtime, entry.wakeTime);
}

export function validateEntry({ bedtime, wakeTime, quality, screenMinutes }) {
  const errors = {};

  const bedValid = isValidTime(bedtime);
  const wakeValid = isValidTime(wakeTime);

  if (!bedValid) errors.bedtime = 'Укажите время отбоя';
  if (!wakeValid) errors.wakeTime = 'Укажите время подъёма';
  else if (bedValid && bedtime === wakeTime) {
    errors.wakeTime = 'Подъём должен быть в другое время, чем отбой';
  }

  if (!Number.isInteger(quality) || quality < QUALITY_MIN || quality > QUALITY_MAX) {
    errors.quality = 'Оценка должна быть от 1 до 5';
  }

  if (
    !Number.isInteger(screenMinutes) ||
    screenMinutes < 0 ||
    screenMinutes > MAX_SLEEP_OR_SCREEN_MINUTES
  ) {
    errors.screenMinutes = 'Экранное время — от 0 до 24 часов';
  }

  return errors;
}
