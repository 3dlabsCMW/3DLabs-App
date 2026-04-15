import { Timestamp } from 'firebase/firestore';

export type Role = 'admin' | 'team';
export type JobStatus = 'not_started' | 'in_progress' | 'waiting_on_customer' | 'completed' | 'cancelled';
export type Priority = 'low' | 'medium' | 'high';
export type TaskStatus = 'todo' | 'in_progress' | 'done';
export type ScheduleStatus = 'scheduled' | 'completed' | 'cancelled';
export type ScheduleCategory = 'meeting' | 'job' | 'reminder' | 'deadline';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  phone?: string;
  role: Role;
  active: boolean;
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

export interface ScheduleItem {
  id: string;
  title: string;
  date: string;
  startTime: string;
  endTime?: string;
  details?: string;
  assignedUserIds: string[];
  location?: string;
  category: ScheduleCategory;
  status: ScheduleStatus;
  createdBy: string;
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

export interface JobImage {
  downloadURL: string;
  storagePath: string;
  uploadedBy: string;
  uploadedAt?: Timestamp;
}

export interface JobNote {
  text: string;
  createdBy: string;
  createdAt?: Timestamp;
}

export interface Job {
  id: string;
  referenceId: string;
  title: string;
  description: string;
  contactId: string;
  dueDate: string;
  estimatedCompletionDate?: string;
  status: JobStatus;
  priority: Priority;
  assignedUserIds: string[];
  notes: JobNote[];
  images: JobImage[];
  createdBy: string;
  lastUpdatedBy: string;
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

export interface Contact {
  id: string;
  firstName: string;
  lastName: string;
  companyName?: string;
  email: string;
  phone: string;
  preferredContactMethod?: 'phone' | 'email' | 'sms';
  type?: 'company' | 'individual';
  tags?: string[];
  notes?: string;
  address?: string;
  createdBy: string;
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

export interface Task {
  id: string;
  title: string;
  description?: string;
  dueDate?: string;
  priority: Priority;
  assignedUserIds: string[];
  status: TaskStatus;
  createdBy: string;
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

export interface Announcement {
  id: string;
  title: string;
  message: string;
  createdBy: string;
  createdAt?: Timestamp;
}
