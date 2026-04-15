import { JobStatus, Priority, ScheduleCategory, ScheduleStatus, TaskStatus } from '@/types/models';

export const jobStatuses: JobStatus[] = ['not_started', 'in_progress', 'waiting_on_customer', 'completed', 'cancelled'];
export const taskStatuses: TaskStatus[] = ['todo', 'in_progress', 'done'];
export const scheduleStatuses: ScheduleStatus[] = ['scheduled', 'completed', 'cancelled'];
export const scheduleCategories: ScheduleCategory[] = ['meeting', 'job', 'reminder', 'deadline'];
export const priorities: Priority[] = ['low', 'medium', 'high'];
