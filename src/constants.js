export const STORAGE_KEY = 'dreamscreen:entries';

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
