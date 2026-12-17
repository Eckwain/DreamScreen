import { getDaysInMonth, pad2 } from './date';
import { getSleepMinutes } from './sleep';

export function getMonthStats(entries, year, month) {
  const prefix = `${year}-${pad2(month + 1)}-`;
  const monthEntries = Object.values(entries).filter((entry) => entry.date.startsWith(prefix));
  const daysInMonth = getDaysInMonth(year, month);
  const count = monthEntries.length;

  if (count === 0) {
    return {
      count,
      daysInMonth,
      averageSleepMinutes: 0,
      averageScreenMinutes: 0,
      averageQuality: 0,
    };
  }

  const totals = monthEntries.reduce(
    (acc, entry) => {
      acc.sleep += getSleepMinutes(entry);
      acc.screen += entry.screenMinutes;
      acc.quality += entry.quality;
      return acc;
    },
    { sleep: 0, screen: 0, quality: 0 },
  );

  return {
    count,
    daysInMonth,
    averageSleepMinutes: totals.sleep / count,
    averageScreenMinutes: totals.screen / count,
    averageQuality: totals.quality / count,
  };
}

export function formatAverageQuality(value) {
  return value.toFixed(1).replace('.', ',');
}
