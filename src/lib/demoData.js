import { minutesToTime, pad2 } from './date';

const randomInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

function randomQuality() {
  const roll = randomInt(1, 100);
  if (roll <= 8) return 2;
  if (roll <= 32) return 3;
  if (roll <= 72) return 4;
  return 5;
}

export function createDemoEntries(today = new Date()) {
  const year = today.getFullYear();
  const month = today.getMonth();
  const lastDay = today.getDate();
  const now = today.toISOString();
  const entries = {};

  for (let day = 1; day <= lastDay; day += 1) {
    if (day !== lastDay && Math.random() > 0.65) continue;

    const date = `${year}-${pad2(month + 1)}-${pad2(day)}`;
    const sleepMinutes = randomInt(6 * 60, 9 * 60);
    const bedtimeMinutes = randomInt(22 * 60, 24 * 60 + 30);

    entries[date] = {
      date,
      bedtime: minutesToTime(bedtimeMinutes),
      wakeTime: minutesToTime(bedtimeMinutes + sleepMinutes),
      quality: randomQuality(),
      screenMinutes: randomInt(18, 72) * 5,
      createdAt: now,
      updatedAt: now,
    };
  }

  return entries;
}
