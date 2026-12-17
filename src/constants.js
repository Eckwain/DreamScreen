export const STORAGE_KEY = 'dreamscreen:v1';
export const STORAGE_VERSION = 1;

export const QUALITY_MIN = 1;
export const QUALITY_MAX = 5;
export const DEFAULT_QUALITY = 3;

export const MAX_SLEEP_OR_SCREEN_MINUTES = 24 * 60;

export const QUALITY_OPTIONS = [
  { value: 1, label: 'Ужасно' },
  { value: 2, label: 'Плохо' },
  { value: 3, label: 'Нормально' },
  { value: 4, label: 'Хорошо' },
  { value: 5, label: 'Отлично' },
];

export function getQualityLabel(value) {
  return QUALITY_OPTIONS.find((option) => option.value === value)?.label ?? '';
}
