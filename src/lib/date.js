const monthFormatter = new Intl.DateTimeFormat('ru-RU', { month: 'long' });
const weekdayFormatter = new Intl.DateTimeFormat('ru-RU', { weekday: 'long' });
const dayMonthFormatter = new Intl.DateTimeFormat('ru-RU', { day: 'numeric', month: 'long' });

export const WEEKDAY_LABELS = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];

export function pad2(value) {
  return String(value).padStart(2, '0');
}

function capitalize(text) {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

export function toISODate(date) {
  return `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}`;
}

export function fromISODate(iso) {
  const [year, month, day] = iso.split('-').map(Number);
  return new Date(year, month - 1, day);
}

export function getCurrentMonth(date = new Date()) {
  return { year: date.getFullYear(), month: date.getMonth() };
}

export function getDaysInMonth(year, month) {
  return new Date(year, month + 1, 0).getDate();
}

export function shiftMonth({ year, month }, delta) {
  const total = year * 12 + month + delta;
  return { year: Math.floor(total / 12), month: ((total % 12) + 12) % 12 };
}

// Сетка из 6 недель (42 дня), неделя начинается с понедельника
export function buildMonthGrid(year, month) {
  const firstDay = new Date(year, month, 1);
  const offset = (firstDay.getDay() + 6) % 7;
  const start = new Date(year, month, 1 - offset);

  return Array.from({ length: 42 }, (_, index) => {
    const date = new Date(start.getFullYear(), start.getMonth(), start.getDate() + index);
    return {
      iso: toISODate(date),
      day: date.getDate(),
      inCurrentMonth: date.getMonth() === month,
    };
  });
}

export function formatMonthTitle(year, month) {
  return `${capitalize(monthFormatter.format(new Date(year, month, 1)))} ${year}`;
}

export function formatDayTitle(iso) {
  const date = fromISODate(iso);
  return `${dayMonthFormatter.format(date)}, ${weekdayFormatter.format(date)}`;
}

export function formatDateLong(iso) {
  return dayMonthFormatter.format(fromISODate(iso));
}

export function formatDuration(totalMinutes) {
  const total = Math.max(0, Math.round(totalMinutes));
  const hours = Math.floor(total / 60);
  const minutes = total % 60;

  if (hours === 0) return `${minutes} мин`;
  if (minutes === 0) return `${hours} ч`;
  return `${hours} ч ${minutes} мин`;
}

export function formatTimeSpan(totalMinutes) {
  const total = Math.max(0, Math.round(totalMinutes));
  return `${Math.floor(total / 60)}:${pad2(total % 60)}`;
}

const TIME_PATTERN = /^([01]\d|2[0-3]):[0-5]\d$/;

export function isValidTime(value) {
  return typeof value === 'string' && TIME_PATTERN.test(value);
}

export function timeToMinutes(time) {
  const [hours, minutes] = time.split(':').map(Number);
  return hours * 60 + minutes;
}

export function minutesToTime(totalMinutes) {
  const normalized = ((totalMinutes % 1440) + 1440) % 1440;
  return `${pad2(Math.floor(normalized / 60))}:${pad2(normalized % 60)}`;
}
