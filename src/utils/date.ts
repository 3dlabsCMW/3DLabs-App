export function formatDate(dateText?: string) {
  if (!dateText) return 'No date';
  const date = new Date(dateText);
  return date.toLocaleDateString();
}

export function isToday(dateText: string) {
  const now = new Date();
  const date = new Date(dateText);
  return now.toDateString() === date.toDateString();
}
