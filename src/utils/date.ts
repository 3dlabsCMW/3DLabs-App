export const todayISO = () => new Date().toISOString().slice(0, 10);

export const formatDate = (date?: string) => (date ? new Date(date).toLocaleDateString() : '—');
