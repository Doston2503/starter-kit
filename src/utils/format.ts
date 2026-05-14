import dayjs from 'dayjs';

export const formatDate = (date: string | Date | undefined, fmt = 'DD.MM.YYYY HH:mm') =>
  date ? dayjs(date).format(fmt) : '-';

export const formatPhone = (phone: string | undefined) => {
  if (!phone) return '-';
  return phone.replace(/[^\d+]/g, '');
};

export const truncate = (str: string | undefined, len = 60) => {
  if (!str) return '';
  return str.length > len ? `${str.slice(0, len)}…` : str;
};
